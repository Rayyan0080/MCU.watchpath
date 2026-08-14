import { useState, useMemo, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Film, Tv, Rocket, Globe, GitBranch, Sparkles } from 'lucide-react';
import { getAllEntries, getAllRelationships, getEntriesByUniverse, getRelationshipsForEntry } from '@/data';
import { CardGrid } from '@/cards/CardGrid';
import { SearchBar } from '@/search/SearchBar';
import { FilterBar } from '@/filters/FilterBar';
import { StatsBar } from '@/components/StatsBar';
import { MarvelGraph } from '@/graph/MarvelGraph';
import { useStore } from '@/hooks/useStore';
import type { MarvelEntry, Relationship, UniverseId, EntryType, ProjectStatus } from '@/types';

export function HomePage() {
  const navigate = useNavigate();
  const [showGraph, setShowGraph] = useState(true);
  const [graphFilterMode, setGraphFilterMode] = useState<'all' | 'required' | 'recommended'>('required');
  const { searchQuery, setSearchQuery, activeFilters } = useStore();

  const allEntries = useMemo(() => getAllEntries(), []);
  const allRelationships = useMemo(() => getAllRelationships(), []);

  const filteredEntries = useMemo(() => {
    let entries = allEntries;

    if (activeFilters.universes.length > 0) {
      entries = entries.filter(e => activeFilters.universes.includes(e.universeId));
    }
    if (activeFilters.types.length > 0) {
      entries = entries.filter(e => activeFilters.types.includes(e.type));
    }
    if (activeFilters.statuses.length > 0) {
      entries = entries.filter(e => activeFilters.statuses.includes(e.status));
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      entries = entries.filter(e =>
        e.title.toLowerCase().includes(q) ||
        e.characters.some(c => c.toLowerCase().includes(q)) ||
        e.cast.some(c => c.actor.toLowerCase().includes(q) || c.character.toLowerCase().includes(q))
      );
    }

    return entries;
  }, [allEntries, activeFilters, searchQuery]);

  const filteredRelationships = useMemo(() => {
    const entryIds = new Set(filteredEntries.map(e => e.id));
    let rels = allRelationships.filter(r => entryIds.has(r.sourceId) && entryIds.has(r.targetId));

    if (graphFilterMode === 'required') {
      rels = rels.filter(r => ['REQUIRED', 'SEQUEL', 'PREQUEL'].includes(r.type));
    } else if (graphFilterMode === 'recommended') {
      rels = rels.filter(r => ['REQUIRED', 'STRONGLY_RECOMMENDED', 'SEQUEL', 'PREQUEL', 'CHARACTER_CONTINUATION', 'CROSSOVER'].includes(r.type));
    }

    return rels;
  }, [filteredEntries, allRelationships, graphFilterMode]);

  const handleCardClick = useCallback((entry: MarvelEntry) => {
    const route = entry.type === 'TV_SERIES' || entry.type === 'ANIMATED'
      ? `/show/${entry.id}`
      : `/movie/${entry.id}`;
    navigate(route);
  }, [navigate]);

  const handleNodeClick = useCallback((entryId: string) => {
    const entry = allEntries.find(e => e.id === entryId);
    if (entry) handleCardClick(entry);
  }, [allEntries, handleCardClick]);

  return (
    <div className="page-content">
      <div className="page-container">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="page-header"
        >
          <h1>
            <span className="text-gradient">Marvel Connected</span> Universe Graph
          </h1>
          <p>
            Explore the complete Marvel cinematic multiverse. Discover what you need to watch, trace character
            journeys across universes, and find your perfect watch path.
          </p>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <StatsBar />
        </motion.div>

        {/* Controls */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          style={{ display: 'flex', gap: 'var(--space-4)', alignItems: 'center', flexWrap: 'wrap', marginBottom: 'var(--space-6)' }}
        >
          <SearchBar value={searchQuery} onChange={setSearchQuery} placeholder="Search movies, shows, characters..." />
          <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
            <button
              className={`btn ${showGraph ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setShowGraph(true)}
            >
              <GitBranch size={16} /> Graph View
            </button>
            <button
              className={`btn ${!showGraph ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setShowGraph(false)}
            >
              <Film size={16} /> Card View
            </button>
          </div>
        </motion.div>

        <FilterBar />

        {/* Main Content */}
        {showGraph ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
          >
            <div style={{ display: 'flex', gap: 'var(--space-2)', marginBottom: 'var(--space-4)' }}>
              <button
                className={`graph-control-btn ${graphFilterMode === 'required' ? 'active' : ''}`}
                onClick={() => setGraphFilterMode('required')}
              >
                Show Required
              </button>
              <button
                className={`graph-control-btn ${graphFilterMode === 'recommended' ? 'active' : ''}`}
                onClick={() => setGraphFilterMode('recommended')}
              >
                Show Recommended
              </button>
              <button
                className={`graph-control-btn ${graphFilterMode === 'all' ? 'active' : ''}`}
                onClick={() => setGraphFilterMode('all')}
              >
                Show All
              </button>
            </div>
            <MarvelGraph
              entries={filteredEntries}
              relationships={filteredRelationships}
              onNodeClick={handleNodeClick}
            />
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
          >
            <CardGrid
              entries={filteredEntries}
              onCardClick={handleCardClick}
            />
          </motion.div>
        )}
      </div>
    </div>
  );
}
