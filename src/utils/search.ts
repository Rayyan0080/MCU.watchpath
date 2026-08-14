import Fuse from 'fuse.js';
import { MarvelEntry } from '@/types';
import { getAllEntries } from '@/data';

let fuseInstance: Fuse<MarvelEntry> | null = null;

const initializeSearch = () => {
  if (fuseInstance) return fuseInstance;
  
  const entries = getAllEntries();
  fuseInstance = new Fuse(entries, {
    keys: [
      { name: 'title', weight: 3 },
      { name: 'aliases', weight: 2 },
      { name: 'characters', weight: 1.5 },
      { name: 'cast.actor', weight: 1.2 },
      { name: 'cast.character', weight: 1.2 },
      { name: 'universeId', weight: 1 },
      { name: 'releaseDate', weight: 0.5 }
    ],
    threshold: 0.3,
    includeScore: true,
    ignoreLocation: true
  });
  
  return fuseInstance;
};

export const searchMarvelEntries = (query: string): MarvelEntry[] => {
  if (!query.trim()) return [];
  
  const fuse = initializeSearch();
  const results = fuse.search(query);
  
  // Return entries sorted by score (relevance)
  return results.map(result => result.item);
};

export const searchWithScores = (query: string) => {
  if (!query.trim()) return [];
  const fuse = initializeSearch();
  return fuse.search(query);
};
