import { useMemo, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search } from 'lucide-react';
import { getAllEntries } from '@/data';
import { universes } from '@/data/universes';
import { CardGrid } from '@/cards/CardGrid';
import { SearchBar } from '@/search/SearchBar';
import type { MarvelEntry, EntryType, ProjectStatus, UniverseId } from '@/types';

export function SearchPage() {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState<EntryType | ''>('');
  const [universeFilter, setUniverseFilter] = useState<UniverseId | ''>('');
  const [statusFilter, setStatusFilter] = useState<ProjectStatus | ''>('');

  const allEntries = useMemo(() => getAllEntries(), []);

  const results = useMemo(() => {
    let entries = allEntries;

    if (query.trim()) {
      const q = query.toLowerCase();
      entries = entries.filter(e =>
        e.title.toLowerCase().includes(q) ||
        e.characters.some(c => c.toLowerCase().includes(q)) ||
        e.cast.some(c => c.actor.toLowerCase().includes(q) || c.character.toLowerCase().includes(q)) ||
        (e.releaseDate && e.releaseDate.includes(q)) ||
        e.universeId.toLowerCase().includes(q)
      );
    }

    if (typeFilter) entries = entries.filter(e => e.type === typeFilter);
    if (universeFilter) entries = entries.filter(e => e.universeId === universeFilter);
    if (statusFilter) entries = entries.filter(e => e.status === statusFilter);

    return entries;
  }, [allEntries, query, typeFilter, universeFilter, statusFilter]);

  const handleCardClick = useCallback((entry: MarvelEntry) => {
    const route = entry.type === 'TV_SERIES' || entry.type === 'ANIMATED'
      ? `/show/${entry.id}`
      : `/movie/${entry.id}`;
    navigate(route);
  }, [navigate]);

  return (
    <div className="page-content">
      <div className="page-container">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="page-header">
          <h1><Search size={36} style={{ display: 'inline', verticalAlign: 'middle' }} /> <span className="text-gradient">Search</span></h1>
          <p>Find any movie, show, character, or actor across the Marvel multiverse.</p>
        </motion.div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-4)', alignItems: 'center', marginBottom: 'var(--space-6)' }}>
          <div style={{ flex: '1 1 300px' }}>
            <SearchBar value={query} onChange={setQuery} placeholder="Search titles, characters, actors..." />
          </div>

          <select
            value={typeFilter}
            onChange={e => setTypeFilter(e.target.value as EntryType | '')}
            style={{
              padding: 'var(--space-3) var(--space-4)',
              background: 'var(--bg-tertiary)',
              border: '1px solid var(--border-primary)',
              borderRadius: 'var(--radius-md)',
              fontSize: 'var(--text-sm)',
              color: 'var(--text-primary)',
              outline: 'none',
            }}
          >
            <option value="">All Types</option>
            <option value="MOVIE">Movies</option>
            <option value="TV_SERIES">TV Series</option>
            <option value="ANIMATED">Animated</option>
            <option value="SPECIAL">Specials</option>
          </select>

          <select
            value={universeFilter}
            onChange={e => setUniverseFilter(e.target.value as UniverseId | '')}
            style={{
              padding: 'var(--space-3) var(--space-4)',
              background: 'var(--bg-tertiary)',
              border: '1px solid var(--border-primary)',
              borderRadius: 'var(--radius-md)',
              fontSize: 'var(--text-sm)',
              color: 'var(--text-primary)',
              outline: 'none',
            }}
          >
            <option value="">All Universes</option>
            {universes.map(u => (
              <option key={u.id} value={u.id}>{u.name}</option>
            ))}
          </select>

          <select
            value={statusFilter}
            onChange={e => setStatusFilter(e.target.value as ProjectStatus | '')}
            style={{
              padding: 'var(--space-3) var(--space-4)',
              background: 'var(--bg-tertiary)',
              border: '1px solid var(--border-primary)',
              borderRadius: 'var(--radius-md)',
              fontSize: 'var(--text-sm)',
              color: 'var(--text-primary)',
              outline: 'none',
            }}
          >
            <option value="">All Statuses</option>
            <option value="RELEASED">Released</option>
            <option value="UPCOMING">Upcoming</option>
            <option value="ANNOUNCED">Announced</option>
            <option value="IN_PRODUCTION">In Production</option>
            <option value="DELAYED">Delayed</option>
            <option value="CANCELLED">Cancelled</option>
          </select>
        </div>

        <div style={{ fontSize: 'var(--text-sm)', color: 'var(--text-tertiary)', marginBottom: 'var(--space-4)' }}>
          {results.length} results found
        </div>

        <CardGrid entries={results} onCardClick={handleCardClick} />
      </div>
    </div>
  );
}
