import { useState, useEffect, useMemo } from 'react';
import { searchMarvelEntries } from '@/utils/search';
import { MarvelEntry } from '@/types';

export const useSearch = (query: string, delay: number = 300) => {
  const [debouncedQuery, setDebouncedQuery] = useState(query);
  const [results, setResults] = useState<MarvelEntry[]>([]);
  const [isSearching, setIsSearching] = useState(false);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedQuery(query);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [query, delay]);

  useEffect(() => {
    if (debouncedQuery.trim() === '') {
      setResults([]);
      setIsSearching(false);
      return;
    }

    setIsSearching(true);
    // In a real app with API, this would be async. With local data it's fast.
    const searchResults = searchMarvelEntries(debouncedQuery);
    setResults(searchResults);
    setIsSearching(false);
  }, [debouncedQuery]);

  return { results, isSearching, debouncedQuery };
};
