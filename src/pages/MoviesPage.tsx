import { useMemo, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Film } from 'lucide-react';
import { getAllEntries } from '@/data';
import { CardGrid } from '@/cards/CardGrid';
import { SearchBar } from '@/search/SearchBar';
import { useStore } from '@/hooks/useStore';
import type { MarvelEntry } from '@/types';

export function MoviesPage() {
  const navigate = useNavigate();
  const { searchQuery, setSearchQuery } = useStore();

  const movies = useMemo(() => {
    let entries = getAllEntries().filter(e => e.type === 'MOVIE');
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      entries = entries.filter(e =>
        e.title.toLowerCase().includes(q) ||
        e.characters.some(c => c.toLowerCase().includes(q))
      );
    }
    entries.sort((a, b) => (a.releaseDate || '').localeCompare(b.releaseDate || ''));
    return entries;
  }, [searchQuery]);

  const handleCardClick = useCallback((entry: MarvelEntry) => {
    navigate(`/movie/${entry.id}`);
  }, [navigate]);

  return (
    <div className="page-content">
      <div className="page-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="page-header"
        >
          <h1><Film size={36} style={{ display: 'inline', verticalAlign: 'middle' }} /> <span className="text-gradient">Movies</span></h1>
          <p>All Marvel movies across every universe — from the MCU to Fox X-Men to classic Marvel.</p>
        </motion.div>

        <SearchBar value={searchQuery} onChange={setSearchQuery} placeholder="Search movies..." />

        <div style={{ marginTop: 'var(--space-2)', marginBottom: 'var(--space-4)', fontSize: 'var(--text-sm)', color: 'var(--text-tertiary)' }}>
          {movies.length} movies found
        </div>

        <CardGrid entries={movies} onCardClick={handleCardClick} />
      </div>
    </div>
  );
}
