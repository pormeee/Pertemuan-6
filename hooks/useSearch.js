import { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { newsService } from '../services/newsService';

export const useNewsSearch = (query) => {
  const [debounced, setDebounced] = useState('');

  useEffect(() => {
    const t = setTimeout(() => setDebounced(query), 500);
    return () => clearTimeout(t);
  }, [query]);

  return useQuery({
    queryKey: ['search', debounced],
    queryFn: () => newsService.searchArticles(debounced),
    enabled: debounced.length >= 3,
  });
};