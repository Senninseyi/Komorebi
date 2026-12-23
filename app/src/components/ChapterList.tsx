import React, { useState, useCallback } from 'react';
import { StyleSheet, View, Text, FlatList, TouchableOpacity } from 'react-native';

type ChapterItem = {
  id: string;
  title: string;
  totalPages: number;
};

type ChapterListProps = {
  mangaId: string;
  onChapterSelect: (chapterId: string) => void;
  initialChapters?: ChapterItem[];
};

export function ChapterList({
  mangaId,
  onChapterSelect,
  initialChapters,
}: ChapterListProps) {
  const [chapters, setChapters] = useState<ChapterItem[]>(initialChapters || []);
  const [loading, setLoading] = useState<boolean>(true);

  // Fetch chapters when component mounts
  React.useEffect(() => {
    setLoading(true);
    // Simulate API call - would fetch from backend in real implementation
    setTimeout(() => {
      setChapters([
        { id: 'c1', title: `Chapter One`, totalPages: 20 },
        { id: 'c2', title: `Chapter Two`, totalPages: 18 },
        { id: 'c3', title: `Chapter Three`, totalPages: 22 },
      ]);
      setLoading(false);
    }, 500);
  }, [mangaId]);

  // Render chapter item
  const renderChapter = useCallback((chapter: ChapterItem, index: number) => (
    <TouchableOpacity style={styles.chapterItem} onPress={() => onChapterSelect(chapter.id)}>
      <Text style={styles.chapterNumber}>{`${index + 1}.`}</Text>
      <View style={styles.coverStrip}>
        {/* Would show actual page thumbnails here */}
      </View>
      <Text style={styles.chapterTitle}>{chapter.title}</Text>
    </TouchableOpacity>
  ), [onChapterSelect]);

  return (
    <View style={styles.container}>
      {/* Header with manga title */}
      <View style={styles.header}>
        <Text style={styles.mangaTitle}>Manga {mangaId}</Text>
        <Text style={styles.subtitle}>Full Chapters</Text>
      </View>

      {/* Chapter list */}
      {loading ? (
        <View style={styles.loadingContainer}>
          <Text>Loading chapters...</Text>
        </View>
      ) : (
        <FlatList
          data={chapters}
          renderItem={renderChapter}
          keyExtractor={(item) => item.id}
          ListHeaderComponent={({ item }) => <Text style={styles.sectionTitle}>Latest Chapters</Text>}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      )}

      {/* Chapter count info */}
      <Text style={styles.chapterCount}>Total: {chapters.length} chapters available</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0d0d0d' },
  header: { padding: 15, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  mangaTitle: { fontSize: 24, color: '#fff', fontWeight: 'bold' },
  subtitle: { fontSize: 14, color: '#aaa', marginTop: 4 },
  chapterItem: { marginHorizontal: 8, paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#333' },
  chapterNumber: { fontSize: 20, fontWeight: 'bold', width: 30, textAlign: 'center', marginRight: 4 },
  coverStrip: { height: 60, backgroundColor: '#1a1a1a', borderRadius: 8, marginHorizontal: 5 },
  chapterTitle: { flex: 1, fontSize: 16, color: '#fff' },
  listContent: { paddingVertical: 5 },
  loadingContainer: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  sectionTitle: { fontSize: 18, color: '#fff', marginLeft: 8, padding: 10 },
  chapterCount: { padding: 15, backgroundColor: '#1a1a1a' },
});

export default ChapterList;