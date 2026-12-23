import React, { useState, useCallback } from 'react';
import { StyleSheet, View, Text, Dimensions, TouchableOpacity, ActivityIndicator } from 'react-native';

type PageItem = {
  id: string;
  pageNumber: number;
  contentUrl: string;
};

type PageViewProps = {
  mangaId: string;
  chapterId: string;
  pageIndex: number;
  onBackPress: () => void;
  onNextPage: (nextIndex: number) => void;
  initialPages?: PageItem[];
};

export function PageView({
  mangaId,
  chapterId,
  pageIndex,
  onBackPress,
  onNextPage,
  initialPages,
}: PageViewProps) {
  const [pages, setPages] = useState<PageItem[]>(initialPages || []);
  const totalWidth = Dimensions.get('window').width;
  const viewportWidth = Dimensions.get('window').width - 32; // padding

  // Load pages when component mounts or page index changes
  React.useEffect(() => {
    setPageIndex(pageIndex);
  }, [pageIndex]);

  // Fetch page content
  const loadPage = useCallback(async (page: PageItem) => {
    // In real implementation, would fetch image from CDN
    // Here we use a placeholder for demonstration
    console.log(`Loading page ${page.pageNumber} of chapter ${chapterId}`);
  }, [chapterId]);

  // Render single page
  const renderPage = useCallback((page: PageItem) => (
    <View style={styles.pageContainer}>
      <Text style={styles.pageLabel}>{page.pageNumber}</Text>
      <View style={styles.imagePlaceholder}>
        {/* Actual manga image would be loaded from contentUrl */}
        <Text style={styles.placeholderText}>
          Image {page.pageNumber} (placeholder)
        </Text>
      </View>
    </View>
  ), []);

  // Get current page data
  const currentPage = pages[pageIndex] || null;
  const nextPage = pageIndex < pages.length - 1 ? pages[pageIndex + 1] : null;

  return (
    <View style={styles.container}>
      {/* Header with back button and manga info */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={onBackPress}>
          <Text style={styles.backText}>←</Text>
        </TouchableOpacity>
        <Text style={styles.mangaTitle}>Manga {mangaId}</Text>
        <Text style={styles.chapterLabel}>Chapter {chapterId}</Text>
      </View>

      {/* Page content */}
      {currentPage ? (
        <>
          {/* Current page with navigation buttons */}
          <View style={styles.pageWrapper}>
            {renderPage(currentPage)}
          </View>

          {/* Pagination controls */}
          <View style={styles.paginationContainer}>
            <TouchableOpacity style={styles.paginationButton} onPress={() => onNextPage(pageIndex - 1)}>
              <Text style={styles.navIcon}>«</Text>
              <Text style={styles.pageNumber}>{currentPage.pageNumber - 1}</Text>
            </TouchableOpacity>
            
            <Text style={styles.currentPageLabel}>Page {currentPage.pageNumber}</Text>

            <TouchableOpacity style={styles.paginationButton} onPress={() => onNextPage(pageIndex + 1)}>
              <Text style={styles.navIcon}>»</Text>
              <Text style={styles.pageNumber}>{nextPage ? nextPage.pageNumber : currentPage.pageNumber + 1}</Text>
            </TouchableOpacity>
          </View>

          {/* Progress indicator */}
          <View style={styles.progressContainer}>
            <View style={styles.progressBarFull}>
              <View style={[styles.progressBarFill, { width: `${(pageIndex / (pages.length - 1)) * 100}%` }]} />
            </View>
            <Text style={styles.progressText}>
              Page {currentPage.pageNumber} of {pages.length}
            </Text>
          </View>
        </>
      ) : (
        <View style={styles.placeholderContainer}>
          <ActivityIndicator size="large" color="#444" />
          <Text>Loading...</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0d0d0d' },
  header: { flexDirection: 'row', alignItems: 'center', paddingVertical: 8 },
  backButton: { width: 40, height: 40, justifyContent: 'center', borderRadius: 20, borderWidth: 1, borderColor: '#333', marginRight: 16 },
  backText: { fontSize: 20, color: '#fff' },
  mangaTitle: { flex: 1, fontSize: 18, color: '#fff' },
  chapterLabel: { width: 150, fontSize: 14, color: '#aaa', textAlign: 'right' },
  pageWrapper: { flex: 1, alignItems: 'center' },
  imagePlaceholder: { width: viewportWidth, height: 1200 / viewportWidth * viewportWidth, backgroundColor: '#1a1a1a', borderRadius: 8, justifyContent: 'center', alignItems: 'center' },
  pageLabel: { fontSize: 24, marginBottom: 12 },
  placeholderText: { color: '#666', fontStyle: 'italic' },
  paginationContainer: { flexDirection: 'row', alignItems: 'center', marginHorizontal: 8, paddingVertical: 5 },
  paginationButton: { flex: 1, justifyContent: 'center', paddingHorizontal: 12, marginRight: 4, borderBottomWidth: 1, borderBottomColor: '#333' },
  navIcon: { fontSize: 20, color: '#aaa' },
  pageNumber: { fontSize: 14, marginLeft: 8, color: '#666' },
  currentPageLabel: { fontWeight: 'bold', marginHorizontal: 4 },
  progressContainer: { padding: 12, flexDirection: 'row', alignItems: 'center' },
  progressBarFull: { flex: 1, height: 4, backgroundColor: '#333', borderRadius: 2, marginTop: 8 },
  progressBarFill: { height: '100%', borderRadius: 2 },
  progressText: { fontSize: 12, color: '#666', marginLeft: 10 },
  placeholderContainer: { flex: 1, alignItems: 'center', justifyContent: 'center' },
});

export default PageView;