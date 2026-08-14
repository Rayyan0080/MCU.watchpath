import { useMemo, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Clock, Calendar, ArrowRight, ChevronDown, ChevronUp } from 'lucide-react';
import { getAllEntries } from '@/data';
import { universes } from '@/data/universes';
import type { MarvelEntry } from '@/types';

type TimelineMode = 'release' | 'chronological' | 'upcoming';

function getUniverseColor(uid: string): string {
  const u = universes.find(u => u.id === uid);
  return u?.color || '#78909c';
}

export function TimelinePage() {
  const navigate = useNavigate();
  const [mode, setMode] = useState<TimelineMode>('release');
  const [expandedYears, setExpandedYears] = useState<Set<string>>(new Set());

  const allEntries = useMemo(() => getAllEntries(), []);

  const sortedEntries = useMemo(() => {
    let entries = [...allEntries];

    if (mode === 'upcoming') {
      entries = entries.filter(e => e.status !== 'RELEASED' && e.status !== 'CANCELLED');
      entries.sort((a, b) => {
        if (!a.releaseDate && !b.releaseDate) return a.title.localeCompare(b.title);
        if (!a.releaseDate) return 1;
        if (!b.releaseDate) return -1;
        return a.releaseDate.localeCompare(b.releaseDate);
      });
    } else if (mode === 'chronological') {
      entries = entries.filter(e => e.status === 'RELEASED');
      entries.sort((a, b) => (a.chronologicalPosition || 999) - (b.chronologicalPosition || 999));
    } else {
      entries = entries.filter(e => e.releaseDate);
      entries.sort((a, b) => (a.releaseDate || '').localeCompare(b.releaseDate || ''));
    }

    return entries;
  }, [allEntries, mode]);

  const groupedByYear = useMemo(() => {
    const groups = new Map<string, MarvelEntry[]>();
    sortedEntries.forEach(entry => {
      const year = entry.releaseDate?.substring(0, 4) || 'TBA';
      if (!groups.has(year)) groups.set(year, []);
      groups.get(year)!.push(entry);
    });
    return groups;
  }, [sortedEntries]);

  const toggleYear = useCallback((year: string) => {
    setExpandedYears(prev => {
      const next = new Set(prev);
      if (next.has(year)) next.delete(year);
      else next.add(year);
      return next;
    });
  }, []);

  const handleEntryClick = useCallback((entry: MarvelEntry) => {
    const route = entry.type === 'TV_SERIES' || entry.type === 'ANIMATED'
      ? `/show/${entry.id}`
      : `/movie/${entry.id}`;
    navigate(route);
  }, [navigate]);

  // Start with all years expanded
  useMemo(() => {
    const years = Array.from(groupedByYear.keys());
    setExpandedYears(new Set(years));
  }, [mode]);

  return (
    <div className="page-content">
      <div className="page-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="page-header"
        >
          <h1><span className="text-gradient">Timeline</span></h1>
          <p>Explore the Marvel universe across time.</p>
        </motion.div>

        {/* Mode Tabs */}
        <div className="tabs" style={{ maxWidth: '500px', marginBottom: 'var(--space-8)' }}>
          <button className={`tab ${mode === 'release' ? 'active' : ''}`} onClick={() => setMode('release')}>
            <Calendar size={14} /> Release Order
          </button>
          <button className={`tab ${mode === 'chronological' ? 'active' : ''}`} onClick={() => setMode('chronological')}>
            <Clock size={14} /> Chronological
          </button>
          <button className={`tab ${mode === 'upcoming' ? 'active' : ''}`} onClick={() => setMode('upcoming')}>
            <ArrowRight size={14} /> Upcoming
          </button>
        </div>

        {/* Timeline */}
        <div className="timeline-container">
          <div className="timeline-line">
            {Array.from(groupedByYear.entries()).map(([year, entries]) => (
              <div key={year}>
                <div
                  className="timeline-year-marker"
                  onClick={() => toggleYear(year)}
                  style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}
                >
                  {year}
                  <span style={{ fontSize: 'var(--text-sm)', color: 'var(--text-tertiary)' }}>
                    ({entries.length})
                  </span>
                  {expandedYears.has(year) ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                </div>

                {expandedYears.has(year) && entries.map((entry, i) => (
                  <motion.div
                    key={entry.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.03 }}
                    className="timeline-item"
                    onClick={() => handleEntryClick(entry)}
                    style={{ borderLeftColor: getUniverseColor(entry.universeId) }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                      <div>
                        <div style={{ fontWeight: 700, fontSize: 'var(--text-base)', marginBottom: 'var(--space-1)' }}>
                          {entry.title}
                        </div>
                        <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-tertiary)', display: 'flex', gap: 'var(--space-3)', flexWrap: 'wrap' }}>
                          <span>{entry.releaseDate || 'TBA'}</span>
                          <span>·</span>
                          <span>{entry.type.replace(/_/g, ' ')}</span>
                          {entry.phase && <><span>·</span><span>Phase {entry.phase}</span></>}
                        </div>
                      </div>
                      <span className={`card-status-badge ${entry.status.toLowerCase().replace(/_/g, '-')}`}>
                        {entry.status.replace(/_/g, ' ')}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
