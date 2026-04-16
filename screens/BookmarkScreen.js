import { View, Text, FlatList, StyleSheet } from 'react-native';
import { useBookmarks } from '../hooks/useBookmarks';
import { NewsCard } from '../components/NewsCard';

export default function BookmarkScreen() {
  const { bookmarks, toggleBookmark } = useBookmarks();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Bookmark</Text>

      <FlatList
        data={bookmarks}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => (
          <NewsCard
            article={item}
            onPress={() => {}}
            onBookmark={() => toggleBookmark(item)}
            isBookmarked={true}
            onShare={() => {}}
          />
        )}
        ListEmptyComponent={<Text>Tidak ada bookmark</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10 },
  title: { fontSize: 20, fontWeight: 'bold', marginBottom: 10 },
});