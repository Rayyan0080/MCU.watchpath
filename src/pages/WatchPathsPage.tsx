import { useMemo, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Route, Search, Eye } from 'lucide-react';
import { getAllEntries } from '@/data';
import { WatchPathDisplay } from '@/watch-path/WatchPathDisplay';
import { SearchBar } from '@/search/SearchBar';
import type { MarvelEntry } from '@/types';
import { universes } from '@/data/universes';

function getUniverseColor(uid: string): string {
  return universes.find(u => u.id === uid)?.color || '#78909c';
}

export function WatchPathsPage() {
  const navigate = useNavigate();
  const [selectedEntry, setSelectedEntry] = useState<string | null>(null);
  const [search, setSearch] = useState('');

  const allEntries = useMemo(() => getAllEntries().filter(e => e.status === 'RELEASED'), []);

  const filteredEntries = useMemo(() => {
    if (!search.trim()) return allEntries;
    const q = search.toLowerCase();
    return allEntries.filter(e =>
      e.title.toLowerCase().includes(q) ||
      e.characters.some(c => c.toLowerCase().includes(q))
    );
  }, [allEntries, search]);

  return (
    <div className="page-content">
      <div className="page-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="page-header"
        >
          <h1><Route size={36} style={{ display: 'inline', verticalAlign: 'middle' }} /> <span className="text-gradient">Watch Paths</span></h1>
          <p>Select a movie or show to see exactly what you need to watch first. Get personalized viewing order recommendations.</p>
        </motion.div>

        <SearchBar value={search} onChange={setSearch} placeholder="Search for a movie or show..." />

        <div style={{ display: 'grid', gridTemplateColumns: selectedEntry ? '1fr 1fr' : '1fr', gap: 'var(--space-6)', marginTop: 'var(--space-6)' }}>
          {/* Entry List */}
          <div style={{ maxHeight: selectedEntry ? '70vh' : 'none', overflowY: selectedEntry ? 'auto' : 'visible' }}>
            <div style={{ fontSize: 'var(--text-sm)', color: 'var(--text-tertiary)', marginBottom: 'var(--space-3)' }}>
              {filteredEntries.length} released entries — select one to build a watch path
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
              {filteredEntries.map((entry) => (
                <motion.div
                  key={entry.id}
                  whileHover={{ x: 4 }}
                  className="watch-path-item"
                  onClick={() => setSelectedEntry(entry.id)}
                  style={{
                    borderLeftWidth: 3,
                    borderLeftColor: selectedEntry === entry.id ? 'var(--color-primary)' : getUniverseColor(entry.universeId),
                    background: selectedEntry === entry.id ? 'var(--bg-card-hover)' : undefined,
                  }}
                >
                  <div style={{ width: 8, height: 8, borderRadius: '50%', background: getUniverseColor(entry.universeId), flexShrink: 0 }} />
                  <div className="watch-path-info">
                    <div className="watch-path-title">{entry.title}</div>
                    <div className="watch-path-subtitle">
                      {entry.releaseDate?.substring(0, 4)} · {entry.type.replace(/_/g, ' ')}
                    </div>
                  </div>
                  {selectedEntry === entry.id && <Eye size={16} style={{ color: 'var(--color-primary)' }} />}
                </motion.div>
              ))}
            </div>
          </div>

          {/* Watch Path Panel */}
          {selectedEntry && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              style={{ position: 'sticky', top: 'calc(var(--nav-height) + var(--space-4))', alignSelf: 'start' }}
            >
              <WatchPathDisplay entryId={selectedEntry} />
              <button
                className="btn btn-primary"
                style={{ marginTop: 'var(--space-4)', width: '100%' }}
                onClick={() => {
                  const entry = allEntries.find(e => e.id === selectedEntry);
                  if (entry) {
                    const route = entry.type === 'TV_SERIES' || entry.type === 'ANIMATED'
                      ? `/show/${entry.id}`
                      : `/movie/${entry.id}`;
                    navigate(route);
                  }
                }}
              >
                View Full Details
              </button>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
