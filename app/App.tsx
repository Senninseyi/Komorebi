import React, { useEffect, useRef, useState } from "react";
import { ScrollView, View, useWindowDimensions } from "react-native";
import { books } from "./src/catalog";
import Extensions from "./src/components/Extensions";
import LibraryScreen from "./src/components/LibraryScreen";
import ReaderView from "./src/components/ReaderView";
import Sidebar from "./src/components/Sidebar";
import StoryModal from "./src/components/StoryModal";
import TopBar from "./src/components/TopBar";
import { Label } from "./src/components/AppPrimitives";
import { C } from "./src/theme";

const load = (key: string, fallback: any) => {
  try {
    return JSON.parse(localStorage.getItem(key) || "null") ?? fallback;
  } catch {
    return fallback;
  }
};

export default function App() {
  const { width } = useWindowDimensions();
  const compact = width < 1000;
  const [tab, setTab] = useState("Discover");
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("All stories");
  const [genre, setGenre] = useState("All genres");
  const [saved, setSaved] = useState<number[]>(() => load("komorebi-saved", [0, 2, 5]));
  const [progress, setProgress] = useState<any>(() =>
    load("komorebi-progress", { "0": { chapter: 3, page: 5 }, "2": { chapter: 1, page: 3 } }),
  );
  const [selected, setSelected] = useState<number | null>(null);
  const [reading, setReading] = useState(false);
  const [chapter, setChapter] = useState(1);
  const [page, setPage] = useState(0);
  const [mode, setMode] = useState("Paged");
  const [light, setLight] = useState(false);
  const [zoom, setZoom] = useState(650);
  const [toast, setToast] = useState("");
  const [localPages, setLocalPages] = useState<string[]>([]);
  const [importTitle, setImportTitle] = useState("Your imported comic");
  const [importSubtitle, setImportSubtitle] = useState("Local images · This session");
  const input = useRef<HTMLInputElement>(null);
  const scroll = useRef<any>(null);
  const pagePositions = useRef<number[]>([]);

  useEffect(() => {
    localStorage.setItem("komorebi-saved", JSON.stringify(saved));
  }, [saved]);

  useEffect(() => {
    localStorage.setItem("komorebi-progress", JSON.stringify(progress));
  }, [progress]);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(""), 2500);
    return () => clearTimeout(timer);
  }, [toast]);

  const total = selected === 6 ? localPages.length : 12;
  const book = books[selected === null || selected === 6 ? 0 : selected];

  const save = (id: number) =>
    setSaved((current) =>
      current.includes(id) ? current.filter((savedId) => savedId !== id) : [...current, id],
    );

  function read(id: number, nextChapter?: number, nextPage?: number) {
    setSelected(id);
    setChapter(nextChapter ?? progress[id]?.chapter ?? 1);
    setPage(nextPage ?? progress[id]?.page ?? 0);
    setReading(true);
  }

  function move(offset: number) {
    setPage((current) => Math.max(0, Math.min(total - 1, current + offset)));
  }

  useEffect(() => {
    if (reading && selected !== null && selected !== 6) {
      setProgress((current: any) => ({ ...current, [selected]: { chapter, page } }));
    }
  }, [reading, selected, chapter, page]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (!reading || ["INPUT", "SELECT"].includes((event.target as HTMLElement).tagName)) return;
      if (event.key === "ArrowRight") move(1);
      if (event.key === "ArrowLeft") move(-1);
      if (event.key === "Escape") setReading(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [reading, total]);

  function importFiles(event: any) {
    const files = Array.from(event.target.files || []) as File[];
    const images = files
      .filter((file) => file.type.startsWith("image/"))
      .sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }));
    if (!images.length) {
      setToast("Choose JPG, PNG, or WebP comic pages.");
      return;
    }
    localPages.forEach(URL.revokeObjectURL);
    setLocalPages(images.map((file) => URL.createObjectURL(file)));
    setImportTitle("Your imported comic");
    setImportSubtitle("Local images · This session");
    pagePositions.current = [];
    read(6, 1, 0);
  }

  const upload = (
    <input
      ref={input}
      type="file"
      accept="image/*"
      multiple
      style={{ display: "none" }}
      onChange={importFiles}
    />
  );

  function changeTab(nextTab: string) {
    setTab(nextTab);
    setQuery("");
    setFilter("All stories");
    setSelected(null);
  }

  if (reading) {
    return (
      <View style={{ flex: 1, backgroundColor: C.bg }}>
        {upload}
        <ReaderView
          width={width}
          selected={selected ?? 0}
          localPages={localPages}
          importTitle={importTitle}
          importSubtitle={importSubtitle}
          chapter={chapter}
          page={page}
          mode={mode}
          light={light}
          zoom={zoom}
          scrollRef={scroll}
          pagePositions={pagePositions}
          onClose={() => {
            setReading(false);
            if (selected === 6) setSelected(null);
          }}
          onModeChange={() => {
            setMode((current) => (current === "Paged" ? "Scroll" : "Paged"));
            scroll.current?.scrollTo({ y: 0 });
          }}
          onZoomChange={setZoom}
          onLightChange={() => setLight((current) => !current)}
          onMove={move}
          onPageChange={setPage}
          onNextChapter={() => {
            setChapter((current) => Math.min(book.chapters, current + 1));
            setPage(0);
            scroll.current?.scrollTo({ y: 0 });
          }}
        />
      </View>
    );
  }

  const filtered = books.filter(
    (item) =>
      (tab !== "My library" || saved.includes(item.id)) &&
      (tab !== "History" || progress[item.id]) &&
      (filter === "All stories" || item.type === filter) &&
      (genre === "All genres" || item.genre === genre) &&
      `${item.title} ${item.author} ${item.genre}`.toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <View style={{ flex: 1, flexDirection: "row", backgroundColor: C.bg }}>
      {upload}
      <Sidebar
        compact={compact}
        tab={tab}
        savedCount={saved.length}
        onTabChange={changeTab}
        onImport={() => input.current?.click()}
      />
      <View style={{ flex: 1 }}>
        <TopBar compact={compact} tab={tab} query={query} onQueryChange={setQuery} />
        {tab === "Extensions" ? (
          <ScrollView contentContainerStyle={{ padding: compact ? 26 : 42, paddingTop: 30 }}>
            <Extensions
              query={query}
              onRead={(story, ch) => {
                setLocalPages(ch.pages);
                setImportTitle(story.title);
                setImportSubtitle(ch.title);
                pagePositions.current = [];
                read(6, 1, 0);
              }}
            />
          </ScrollView>
        ) : (
          <LibraryScreen
            compact={compact}
            tab={tab}
            query={query}
            filter={filter}
            genre={genre}
            progress={progress}
            filtered={filtered}
            onFilterChange={setFilter}
            onGenreChange={setGenre}
            onTabChange={changeTab}
            onRead={read}
            onSelect={setSelected}
            onResetFilters={() => {
              setQuery("");
              setFilter("All stories");
              setGenre("All genres");
              setTab("Discover");
            }}
          />
        )}
      </View>

      {selected !== null && selected !== 6 && (
        <StoryModal
          width={width}
          book={book}
          selected={selected}
          progress={progress}
          saved={saved}
          onClose={() => setSelected(null)}
          onRead={read}
          onSave={save}
        />
      )}

      {toast !== "" && (
        <View style={{ position: "absolute", bottom: 25, alignSelf: "center", left: "40%", padding: 18, backgroundColor: C.green, borderRadius: 9 }}>
          <Label style={{ color: "#172011" }}>{toast}</Label>
        </View>
      )}
    </View>
  );
}
