import React from "react";
import { Pressable, ScrollView, View } from "react-native";
import { C, row } from "../theme";
import { Btn, Cover, Label } from "./AppPrimitives";

type Props = {
  width: number;
  book: any;
  selected: number;
  progress: any;
  saved: number[];
  onClose: () => void;
  onRead: (id: number, chapter?: number, page?: number) => void;
  onSave: (id: number) => void;
};

export default function StoryModal({ width, book, selected, progress, saved, onClose, onRead, onSave }: Props) {
  return (
    <View style={{ position: "absolute", inset: 0, backgroundColor: "#000b", justifyContent: "center", alignItems: "center", padding: 30 } as any}>
      <View style={{ width: Math.min(800, width - 60), maxHeight: "90%", backgroundColor: "#191e18", borderWidth: 1, borderColor: "#444e3a", borderRadius: 14, padding: 28 }}>
        <View style={{ ...row, justifyContent: "space-between", marginBottom: 20 }}>
          <Label style={{ color: C.green, fontSize: 10, letterSpacing: 2 }}>STORY DETAILS</Label>
          <Btn onPress={onClose}>Close ×</Btn>
        </View>
        <ScrollView>
          <View style={{ flexDirection: "row", gap: 28 }}>
            <Cover id={selected} width={180} height={250} />
            <View style={{ flex: 1 }}>
              <Label style={{ fontSize: 30, fontFamily: "Georgia", lineHeight: 36 }}>{book.title}</Label>
              <Label style={{ color: C.muted, marginTop: 10 }}>by {book.author}</Label>
              <Label style={{ color: C.green, marginTop: 16, fontSize: 12 }}>★ {book.rating} · {book.type} · {book.genre}</Label>
              <Label style={{ color: "#b8c1ae", lineHeight: 23, marginTop: 16, fontSize: 13 }}>{book.description}</Label>
              <View style={{ ...row, gap: 10, marginTop: 20 }}>
                <Btn primary onPress={() => onRead(selected)}>Read {progress[selected] ? "on" : "chapter 1"} →</Btn>
                <Btn onPress={() => onSave(selected)}>{saved.includes(selected) ? "✓ Saved" : "＋ Library"}</Btn>
              </View>
            </View>
          </View>
          <View style={{ ...row, justifyContent: "space-between", marginTop: 28, marginBottom: 12 }}>
            <Label style={{ fontSize: 20, fontFamily: "Georgia" }}>Chapters</Label>
            <Label style={{ fontSize: 11, color: C.muted }}>{book.chapters} chapters · Sample pages</Label>
          </View>
          {Array.from({ length: book.chapters }, (_, i) => (
            <Pressable
              key={i}
              accessibilityRole="button"
              onPress={() => onRead(selected, i + 1, 0)}
              style={({ hovered }: any) => ({
                ...row,
                justifyContent: "space-between",
                padding: 15,
                borderTopWidth: 1,
                borderColor: C.line,
                backgroundColor: hovered ? "#293322" : "transparent",
              })}
            >
              <Label style={{ fontSize: 13 }}>
                Chapter {String(i + 1).padStart(2, "0")} · {["A distant light", "The visitor", "Across the silence", "A new beginning"][i % 4]}
              </Label>
              <Label style={{ color: C.muted, fontSize: 11 }}>
                {progress[selected]?.chapter === i + 1 ? "Continue →" : "12 pages  →"}
              </Label>
            </Pressable>
          ))}
        </ScrollView>
      </View>
    </View>
  );
}
