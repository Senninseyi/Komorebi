import React from 'react';
import { SafeAreaView, StyleSheet } from 'react-native';
import PageView from './PageView';

type Chapter = {
  id: string;
  title: string;
  pages: number[];
};

type MangaItem = {
  id: string;
  title: string;
  author: string;
  genre: string[];
  chapters: Chapter[];
};

type MangaScreenProps = {
  mangaId: string;
  navigation: any; // Use proper navigation type in production
};

export function MangaScreen({ mangaId, navigation }: MangaScreenProps) {
  const [manga] = useState<MangaItem>(() => ({
    id: mangaId,
    title: `Manga ${mangaId}`,
    author: 'Unknown Author',
    genre: ['Action', 'Adventure'],
    chapters: [{ id: '1', title: 'Chapter 1', pages: [1, 2, 3, 4] }],
  }));

  const totalPages = manga.chapters.reduce((acc, ch) => acc + ch.pages.length, 0);

  return (
    <SafeAreaView style={styles.container}>
      {/* Header with manga info */}
      <div style={styles.header}>
        <h1>{manga.title}</h1>
        <p style={styles.subtitle}>by {manga.author}</p>
      </div>

      {/* Chapter list section - already implemented in ChapterList component */}
      <div style={styles.content}>
        <h2 style={styles.chapterTitle}>Read by Chapter</h2>
        {manga.chapters.map((chapter) => (
          <ChapterView key={chapter.id} chapter={chapter} navigation={navigation} />
        ))}
      </div>

      {/* Manga info footer */}
      <div style={styles.footer}>
        <span>Genre: {manga.genre.join(', ')}</span>
        <span>Total pages: {totalPages}</span>
      </div>
    </SafeAreaView>
  );
}

function ChapterView({ chapter, navigation }: { chapter: Chapter; navigation: any }) {
  const handlePress = () => {
    navigation.navigate('PageView', {
      mangaId: chapter.id, // In real app, derive from parent manga ID
      chapterId: `ch-${chapter.id}`,
      initialPages: chapter.pages,
    });
  };

  return (
    <div style={styles.chapterItem}>
      <h3 style={styles.chapterTitle}>{chapter.title}</h3>
      <p>{chapter.pages.length} pages</p>
      <button onClick={handlePress}>Read Chapter {parseInt(chapter.id)}</button>
    </div>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0d0d0d' },
  header: { alignItems: 'center', paddingVertical: 8 },
  subtitle: { fontSize: 14, color: '#aaa' },
  content: { flex: 1 },
  chapterTitle: { fontSize: 24, marginBottom: 16, borderBottomWidth: 2, borderBottomColor: '#333', paddingBottom: 5 },
  footer: { flexDirection: 'row', justifyContent: 'space-between', padding: 8, color: '#666' },
  chapterItem: { marginVertical: 4, padding: 10, backgroundColor: '#1a1a1a', borderRadius: 8 },
});

export default MangaScreen;