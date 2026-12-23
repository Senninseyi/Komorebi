import React from "react";
import { Pressable, ScrollView, View } from "react-native";
import { artwork, books } from "../catalog";
import { C, row } from "../theme";
import { Btn, Cover, Label } from "./AppPrimitives";

type Props = {
  compact: boolean;
  tab: string;
  query: string;
  filter: string;
  genre: string;
  progress: any;
  filtered: any[];
  onFilterChange: (value: string) => void;
  onGenreChange: (value: string) => void;
  onTabChange: (tab: string) => void;
  onRead: (id: number, chapter?: number, page?: number) => void;
  onSelect: (id: number) => void;
  onResetFilters: () => void;
};

export default function LibraryScreen({
  compact, tab, query, filter, genre, progress, filtered,
  onFilterChange, onGenreChange, onTabChange, onRead, onSelect, onResetFilters,
}: Props) {
  return (
    <ScrollView contentContainerStyle={{ padding: compact ? 26 : 42, paddingTop: 30 }}>
      {tab === "Discover" && !query && (
        <>
          <View style={{ ...row, justifyContent: "space-between", marginBottom: 24 }}>
            <View>
              <Label style={{ fontFamily: "Georgia,serif", fontSize: 32 }}>Find your next chapter.</Label>
              <Label style={{ color: C.muted, marginTop: 9, fontSize: 13 }}>Familiar favorites. Unexpected worlds. All in one place.</Label>
            </View>
            <Label style={{ fontSize: 11, color: "#7e8b75" }}>✦ A GOOD DAY TO GET LOST</Label>
          </View>

          <View style={{ height: 300, borderRadius: 12, overflow: "hidden", backgroundColor: "#26332b", marginBottom: 32, borderWidth: 1, borderColor: "#3d4938" }}>
            <View style={{ position: "absolute", right: 0, top: -120, width: "62%", height: 650, opacity: 0.75 }}>
              <Cover id={0} wide width="100%" height={650} />
            </View>
            <View style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: "85%", backgroundImage: "linear-gradient(90deg,#26332b 32%,#26332bf0 48%,#26332b00 100%)" } as any} />
            <View style={{ padding: 30, maxWidth: 540 }}>
              <Label style={{ fontSize: 10, letterSpacing: 2, color: C.green, marginBottom: 16 }}>✦ THE EDITOR’S SHELF</Label>
              <Label style={{ fontFamily: "Georgia,serif", fontSize: 38, lineHeight: 43 }}>The Last{"\n"}Lightkeeper</Label>
              <Label style={{ fontSize: 12, lineHeight: 20, color: "#b9c2b0", marginTop: 12, maxWidth: 320 }}>
                Some lights are worth protecting.{"\n"}A quiet fantasy about finding your way home.
              </Label>
              <View style={{ ...row, gap: 12, marginTop: 22 }}>
                <Btn primary onPress={() => onRead(0, 1, 0)}>Start reading →</Btn>
                <Btn onPress={() => onSelect(0)} style={{ backgroundColor: "#ffffff12" }}>View story</Btn>
                <Label style={{ fontSize: 11, color: "#b5c4a7", marginLeft: 6 }}>★ 4.9 · Fantasy</Label>
              </View>
            </View>
            <Label style={{ position: "absolute", right: 22, bottom: 20, color: "#ccd4c7", letterSpacing: 5 }}>━ ─ ─</Label>
          </View>

          <View style={{ ...row, justifyContent: "space-between", marginBottom: 18 }}>
            <Label style={{ fontFamily: "Georgia,serif", fontSize: 25 }}>Pick up where you left off</Label>
            <Pressable accessibilityRole="button" onPress={() => onTabChange("History")}>
              <Label style={{ color: C.muted, fontSize: 12 }}>View history ↗</Label>
            </Pressable>
          </View>
          <View style={{ ...row, gap: 16, marginBottom: 34 }}>
            {[0, 2].map((id) => (
              <Pressable
                key={id}
                accessibilityRole="button"
                onPress={() => onRead(id)}
                style={({ hovered }: any) => ({
                  ...row, flex: 1, padding: 12, gap: 16, borderRadius: 9, borderWidth: 1,
                  borderColor: hovered ? "#71825f" : C.line, backgroundColor: "#191d18",
                })}
              >
                <Cover id={id} width={65} height={86} />
                <View style={{ flex: 1 }}>
                  <Label style={{ fontFamily: "Georgia,serif", fontSize: 17 }}>{books[id].title}</Label>
                  <Label style={{ color: C.muted, fontSize: 11, marginTop: 8 }}>
                    Chapter {progress[id]?.chapter || 1} · Page {(progress[id]?.page || 0) + 1} of 12
                  </Label>
                  <View style={{ height: 3, backgroundColor: "#394032", marginTop: 15, borderRadius: 3 }}>
                    <View style={{ height: 3, width: `${(((progress[id]?.page || 0) + 1) / 12) * 100}%`, backgroundColor: C.green, borderRadius: 3 }} />
                  </View>
                </View>
                <Label style={{ color: C.green, fontSize: 20 }}>↗</Label>
              </Pressable>
            ))}
          </View>
        </>
      )}

      <View style={{ ...row, justifyContent: "space-between", marginBottom: 20 }}>
        <View>
          <Label style={{ fontFamily: "Georgia,serif", fontSize: 27 }}>
            {query ? `Results for “${query}”` : tab === "Discover" ? "A world for every mood" : tab === "My library" ? "Your personal bookshelf" : "Your reading journey"}
          </Label>
          <Label style={{ color: C.muted, fontSize: 12, marginTop: 7 }}>
            {tab === "Discover" ? "Handpicked stories to get wonderfully lost in." : `${filtered.length} stories · Your next chapter is waiting`}
          </Label>
        </View>
        <select
          aria-label="Filter by genre"
          value={genre}
          onChange={(event) => onGenreChange(event.target.value)}
          style={{ background: "#191d18", color: "#a8b09f", border: "1px solid #30362c", borderRadius: 6, padding: "10px 12px", fontSize: 12 }}
        >
          {["All genres", ...books.map((book) => book.genre)].map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
      </View>

      <View style={{ ...row, gap: 8, marginBottom: 24 }}>
        {["All stories", "Manga", "Manhwa", "Webtoon"].map((option) => (
          <Pressable
            key={option}
            accessibilityRole="button"
            onPress={() => onFilterChange(option)}
            style={{
              paddingHorizontal: 17, paddingVertical: 9, borderRadius: 20,
              backgroundColor: filter === option ? C.green : "#1b201a",
              borderWidth: 1, borderColor: filter === option ? C.green : C.line,
            }}
          >
            <Label style={{ fontSize: 12, color: filter === option ? "#23301d" : C.muted }}>{option}</Label>
          </Pressable>
        ))}
        <Label style={{ marginLeft: "auto", color: "#6f7b65", fontSize: 11 }}>ORIGINAL SAMPLE COLLECTION</Label>
      </View>

      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 20 }}>
        {filtered.map((book) => (
          <View key={book.id} style={{ width: compact ? "30%" : "15.1%", minWidth: 120, flexGrow: 1, maxWidth: compact ? "32%" : "17%" }}>
            <Pressable accessibilityRole="button" accessibilityLabel={`Open ${book.title}`} onPress={() => onSelect(book.id)} style={({ hovered }: any) => ({ opacity: hovered ? 0.8 : 1 })}>
              <View style={{ height: 235, overflow: "hidden", borderRadius: 7 }}>
                <Cover id={book.id} width="100%" height={235} />
                <View style={{ position: "absolute", bottom: 20, left: 12, right: 10 }}>
                  <Label style={{ fontFamily: "Georgia,serif", fontSize: 22, lineHeight: 24, textShadowColor: "#000", textShadowRadius: 5 }}>{book.title}</Label>
                </View>
                <View style={{ position: "absolute", top: 9, left: 8, backgroundColor: "#122019c9", padding: 5, borderRadius: 3 }}>
                  <Label style={{ fontSize: 8, letterSpacing: 0.6, color: C.green }}>{book.tag}</Label>
                </View>
                <View style={{ position: "absolute", right: 8, top: 8, backgroundColor: "#111a13c9", padding: 5, borderRadius: 4 }}>
                  <Label style={{ fontSize: 10, color: "#e3e9d9" }}>★ {book.rating}</Label>
                </View>
              </View>
              <Label style={{ fontSize: 13, fontWeight: "600", marginTop: 12 }}>{book.title}</Label>
              <Label style={{ fontSize: 11, color: C.muted, marginTop: 7 }}>{book.type} · {book.genre}</Label>
              <Label style={{ fontSize: 10, color: "#67765e", marginTop: 7 }}>{book.chapters} chapters</Label>
            </Pressable>
          </View>
        ))}
      </View>

      {!filtered.length && (
        <View style={{ alignItems: "center", padding: 60, borderWidth: 1, borderColor: C.line, borderRadius: 8 }}>
          <Label style={{ fontSize: 22, fontFamily: "Georgia" }}>No stories here yet.</Label>
          <Label style={{ color: C.muted, marginTop: 12 }}>Try another search or add a story to your library.</Label>
          <Btn onPress={onResetFilters} style={{ marginTop: 20 }}>Explore stories</Btn>
        </View>
      )}

      <View style={{ ...row, borderTopWidth: 1, borderColor: C.line, marginTop: 36, paddingTop: 20, justifyContent: "space-between" }}>
        <Label style={{ color: "#63705a", fontSize: 11 }}>木 KOMOREBI · STORIES TO SLOW DOWN WITH</Label>
        <Label style={{ color: "#63705a", fontSize: 11 }}>Made for the love of reading.</Label>
      </View>
    </ScrollView>
  );
}
