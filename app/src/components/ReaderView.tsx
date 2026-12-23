import React from "react";
import { ScrollView, View } from "react-native";
import { books, panel } from "../catalog";
import { C, row } from "../theme";
import { Btn, Label } from "./AppPrimitives";
import ReaderPage from "./ReaderPage";

type Props = {
  width: number;
  selected: number;
  localPages: string[];
  importTitle: string;
  importSubtitle: string;
  chapter: number;
  page: number;
  mode: string;
  light: boolean;
  zoom: number;
  scrollRef: React.RefObject<any>;
  pagePositions: React.MutableRefObject<number[]>;
  onClose: () => void;
  onModeChange: () => void;
  onZoomChange: (zoom: number) => void;
  onLightChange: () => void;
  onMove: (offset: number) => void;
  onPageChange: (page: number) => void;
  onNextChapter: () => void;
};

export default function ReaderView({
  width, selected, localPages, importTitle, importSubtitle, chapter, page, mode, light, zoom,
  scrollRef, pagePositions, onClose, onModeChange, onZoomChange, onLightChange, onMove,
  onPageChange, onNextChapter,
}: Props) {
  const total = selected === 6 ? localPages.length : 12;
  const book = books[selected === 6 ? 0 : selected];

  return (
    <View style={{ flex: 1, backgroundColor: light ? "#d4d5ce" : "#0b0e0d" }}>
      <View style={{ ...row, padding: 18, gap: 18, backgroundColor: C.bg, borderBottomWidth: 1, borderColor: C.line }}>
        <Btn onPress={onClose}>← Bookshelf</Btn>
        <View style={{ flex: 1 }}>
          <Label style={{ fontSize: 16, fontWeight: "600" }}>{selected === 6 ? importTitle : book.title}</Label>
          <Label style={{ color: C.muted, fontSize: 12, marginTop: 5 }}>
            {selected === 6 ? importSubtitle : `Chapter ${chapter} · Original sample story`}
          </Label>
        </View>
        <Btn onPress={onModeChange}>{mode === "Paged" ? "⇣ Scroll mode" : "▣ Paged mode"}</Btn>
        <Btn onPress={() => onZoomChange(Math.max(380, zoom - 70))}>−</Btn>
        <Label>{Math.round((zoom / 650) * 100)}%</Label>
        <Btn onPress={() => onZoomChange(Math.min(1000, zoom + 70))}>＋</Btn>
        <Btn onPress={onLightChange}>{light ? "Dark" : "Light"}</Btn>
      </View>

      <ScrollView
        ref={scrollRef}
        contentContainerStyle={{ alignItems: "center", paddingVertical: 24, gap: 18 }}
        onScroll={(event: any) => {
          if (mode !== "Scroll") return;
          const y = event.nativeEvent.contentOffset.y + 20;
          let current = 0;
          pagePositions.current.forEach((top, i) => {
            if (top <= y) current = i;
          });
          onPageChange(Math.min(total - 1, current));
        }}
        scrollEventThrottle={150}
      >
        {(mode === "Paged" ? [page] : Array.from({ length: total }, (_, i) => i)).map((p) => (
          <ReaderPage
            key={p}
            index={p}
            uri={selected === 6 ? localPages[p] : panel(selected || 0, p)}
            width={Math.min(zoom, width - 40)}
            onPosition={(i, y) => { pagePositions.current[i] = y; }}
          />
        ))}
      </ScrollView>

      <View style={{ ...row, justifyContent: "center", gap: 22, padding: 14, backgroundColor: C.bg }}>
        <Btn onPress={() => onMove(-1)} style={{ opacity: page === 0 ? 0.4 : 1 }}>← Previous</Btn>
        <Label>Page {page + 1} of {total}</Label>
        <Btn onPress={() => onMove(1)} style={{ opacity: page === total - 1 ? 0.4 : 1 }}>Next →</Btn>
        {selected !== 6 && (
          <Btn primary onPress={onNextChapter}>Next chapter ↗</Btn>
        )}
      </View>
    </View>
  );
}
