import { useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = 'BOOKMARKS';

export const useBookmarks = () => {
  const [bookmarks, setBookmarks] = useState([]);

  useEffect(() => {
    loadBookmarks();
  }, []);

  const loadBookmarks = async () => {
    const data = await AsyncStorage.getItem(STORAGE_KEY);
    if (data) setBookmarks(JSON.parse(data));
  };

  const saveBookmarks = async (data) => {
    setBookmarks(data);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  };

  const toggleBookmark = (article) => {
    const exists = bookmarks.find((b) => b.url === article.url);

    if (exists) {
      saveBookmarks(bookmarks.filter((b) => b.url !== article.url));
    } else {
      saveBookmarks([...bookmarks, article]);
    }
  };

  return { bookmarks, toggleBookmark };
};