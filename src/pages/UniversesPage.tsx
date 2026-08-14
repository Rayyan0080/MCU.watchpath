import { useMemo, useCallback, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Globe, GitBranch, ArrowLeft } from 'lucide-react';
import { getAllEntries, getEntriesByUniverse, getAllRelationships } from '@/data';
import { universes } from '@/data/universes';
import { CardGrid } from '@/cards/CardGrid';
import { MarvelGraph } from '@/graph/MarvelGraph';
import type { MarvelEntry, Universe } from '@/types';

function UniverseCard({ universe, entryCount, onClick }: { universe: Universe; entryCount: number; onClick: () => void }) {
  return (
    <motion.div
      whileHover={{ scale: 1.02, y: -2 }}
      onClick={onClick}
      style={{
        padding: 'var(--space-6)',
        background: 'var(--bg-card)',
        border: '1px solid var(--border-primary)',
        borderRadius: 'var(--radius-lg)',
        cursor: 'pointer',
        borderLeftWidth: 4,
        borderLeftColor: universe.color,
        transition: 'all var(--transition-fast)',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', marginBottom: 'var(--space-3)' }}>
        <div style={{ width: 12, height: 12, borderRadius: '50%', background: universe.color }} />
        <h3 style={{ fontFamily: 'var(--font-primary)', fontWeight: 700, fontSize: 'var(--text-xl)' }}>{universe.name}</h3>
      </div>
      <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', marginBottom: 'var(--space-3)' }}>
        {universe.description}
      </p>
      <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-tertiary)' }}>
        {entryCount} entries
      </div>
    </motion.div>
  );
}

export function UniversesPage() {
  const navigate = useNavigate();
  const { universeId } = useParams<{ universeId?: string }>();
  const [viewMode, setViewMode] = useState<'cards' | 'graph'>('cards');

  const allEntries = useMemo(() => getAllEntries(), []);
  const allRelationships = useMemo(() => getAllRelationships(), []);

  const universeCounts = useMemo(() => {
    const counts = new Map<string, number>();
    allEntries.forEach(e => {
      counts.set(e.universeId, (counts.get(e.universeId) || 0) + 1);
    });
    return counts;
  }, [allEntries]);

  const selectedUniverse = useMemo(() =>
    universeId ? universes.find(u => u.id === universeId) : undefined
  , [universeId]);

  const universeEntries = useMemo(() =>
    universeId ? allEntries.filter(e => e.universeId === universeId) : []
  , [allEntries, universeId]);

  const universeRelationships = useMemo(() => {
    if (!universeId) return [];
    const entryIds = new Set(universeEntries.map(e => e.id));
    return allRelationships.filter(r => entryIds.has(r.sourceId) && entryIds.has(r.targetId));
  }, [universeEntries, allRelationships, universeId]);

  const handleCardClick = useCallback((entry: MarvelEntry) => {
    const route = entry.type === 'TV_SERIES' || entry.type === 'ANIMATED'
      ? `/show/${entry.id}`
      : `/movie/${entry.id}`;
    navigate(route);
  }, [navigate]);

  if (selectedUniverse) {
    return (
      <div className="page-content">
        <div className="page-container">
          <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} style={{ marginBottom: 'var(--space-6)' }}>
            <button className="btn btn-ghost" onClick={() => navigate('/universes')}>
              <ArrowLeft size={16} /> All Universes
            </button>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="page-header">
            <h1>
              <div style={{ display: 'inline-block', width: 16, height: 16, borderRadius: '50%', background: selectedUniverse.color, verticalAlign: 'middle', marginRight: 'var(--space-3)' }} />
              <span className="text-gradient">{selectedUniverse.name}</span>
            </h1>
            <p>{selectedUniverse.description}</p>
          </motion.div>

          <div style={{ display: 'flex', gap: 'var(--space-2)', marginBottom: 'var(--space-6)' }}>
            <button className={`btn ${viewMode === 'cards' ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setViewMode('cards')}>
              Cards
            </button>
            <button className={`btn ${viewMode === 'graph' ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setViewMode('graph')}>
              <GitBranch size={16} /> Graph
            </button>
          </div>

          {viewMode === 'cards' ? (
            <CardGrid entries={universeEntries} onCardClick={handleCardClick} />
          ) : (
            <MarvelGraph
              entries={universeEntries}
              relationships={universeRelationships}
              onNodeClick={(id) => {
                const e = allEntries.find(e => e.id === id);
                if (e) handleCardClick(e);
              }}
            />
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="page-content">
      <div className="page-container">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="page-header">
          <h1><Globe size={36} style={{ display: 'inline', verticalAlign: 'middle' }} /> <span className="text-gradient">Universes</span></h1>
          <p>Explore different Marvel cinematic universes and their interconnections.</p>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: 'var(--space-4)' }}>
          {universes.filter(u => (universeCounts.get(u.id) || 0) > 0).map(universe => (
            <UniverseCard
              key={universe.id}
              universe={universe}
              entryCount={universeCounts.get(universe.id) || 0}
              onClick={() => navigate(`/universes/${universe.id}`)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
