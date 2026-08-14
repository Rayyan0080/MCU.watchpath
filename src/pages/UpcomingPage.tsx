import { useMemo, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Rocket, Calendar, AlertCircle } from 'lucide-react';
import { getUpcomingEntries, getAllEntries } from '@/data';
import { CardGrid } from '@/cards/CardGrid';
import type { MarvelEntry } from '@/types';

export function UpcomingPage() {
  const navigate = useNavigate();

  const upcoming = useMemo(() => {
    const entries = getAllEntries().filter(
      e => e.status === 'UPCOMING' || e.status === 'ANNOUNCED' || e.status === 'IN_PRODUCTION'
    );
    entries.sort((a, b) => {
      if (!a.releaseDate && !b.releaseDate) return a.title.localeCompare(b.title);
      if (!a.releaseDate) return 1;
      if (!b.releaseDate) return -1;
      return a.releaseDate.localeCompare(b.releaseDate);
    });
    return entries;
  }, []);

  const handleCardClick = useCallback((entry: MarvelEntry) => {
    const route = entry.type === 'TV_SERIES' || entry.type === 'ANIMATED'
      ? `/show/${entry.id}`
      : `/movie/${entry.id}`;
    navigate(route);
  }, [navigate]);

  const confirmedDate = upcoming.filter(e => e.releaseDate);
  const tba = upcoming.filter(e => !e.releaseDate);

  return (
    <div className="page-content">
      <div className="page-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="page-header"
        >
          <h1><Rocket size={36} style={{ display: 'inline', verticalAlign: 'middle' }} /> <span className="text-gradient">Upcoming</span></h1>
          <p>Officially announced future Marvel projects. Release dates are subject to change.</p>
        </motion.div>

        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: 'var(--space-3)',
          padding: 'var(--space-4)',
          background: 'rgba(59, 130, 246, 0.1)',
          border: '1px solid rgba(59, 130, 246, 0.2)',
          borderRadius: 'var(--radius-md)',
          marginBottom: 'var(--space-6)',
          fontSize: 'var(--text-sm)',
          color: 'var(--text-secondary)',
        }}>
          <AlertCircle size={18} style={{ color: '#3b82f6', flexShrink: 0 }} />
          <span>
            All upcoming projects are based on official announcements as of August 2026.
            Release dates may change. {upcoming.length} projects are currently tracked.
          </span>
        </div>

        {confirmedDate.length > 0 && (
          <>
            <h2 className="heading-3" style={{ marginBottom: 'var(--space-4)' }}>
              <Calendar size={20} style={{ display: 'inline', verticalAlign: 'middle' }} /> Confirmed Release Dates
            </h2>
            <CardGrid entries={confirmedDate} onCardClick={handleCardClick} />
          </>
        )}

        {tba.length > 0 && (
          <>
            <h2 className="heading-3" style={{ margin: 'var(--space-8) 0 var(--space-4)' }}>
              <AlertCircle size={20} style={{ display: 'inline', verticalAlign: 'middle' }} /> Release Date TBA
            </h2>
            <CardGrid entries={tba} onCardClick={handleCardClick} />
          </>
        )}
      </div>
    </div>
  );
}
