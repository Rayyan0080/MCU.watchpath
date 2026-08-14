import { useMemo, useCallback, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Calendar, Globe, Film, Tv, Star, Users, GitBranch, ChevronRight, Link as LinkIcon, Eye, Clock, Layers } from 'lucide-react';
import { getEntryById, getRelationshipsForEntry, getAllEntries, getAllRelationships } from '@/data';
import { universes } from '@/data/universes';
import { DependencyGraph } from '@/graph/DependencyGraph';
import { WatchPathDisplay } from '@/watch-path/WatchPathDisplay';
import type { MarvelEntry, SpoilerLevel } from '@/types';
import { useStore } from '@/hooks/useStore';

function getUniverseColor(uid: string): string {
  const u = universes.find(u => u.id === uid);
  return u?.color || '#78909c';
}

function getUniverseName(uid: string): string {
  const u = universes.find(u => u.id === uid);
  return u?.name || uid;
}

function getStatusClass(status: string): string {
  return status.toLowerCase().replace(/_/g, '-');
}

function getTypeIcon(type: string) {
  switch (type) {
    case 'MOVIE': return <Film size={16} />;
    case 'TV_SERIES': return <Tv size={16} />;
    case 'ANIMATED': return <Tv size={16} />;
    case 'SPECIAL': return <Star size={16} />;
    default: return <Film size={16} />;
  }
}

export function DetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { spoilerLevel } = useStore();
  const [activeTab, setActiveTab] = useState<'graph' | 'watch-path'>('watch-path');

  const entry = useMemo(() => id ? getEntryById(id) : undefined, [id]);
  const relationships = useMemo(() => id ? getRelationshipsForEntry(id) : [], [id]);

  const connectedEntries = useMemo(() => {
    if (!relationships.length) return [];
    const connectedIds = new Set<string>();
    relationships.forEach(r => {
      if (r.sourceId !== id) connectedIds.add(r.sourceId);
      if (r.targetId !== id) connectedIds.add(r.targetId);
    });
    return Array.from(connectedIds)
      .map(cid => getEntryById(cid))
      .filter((e): e is MarvelEntry => e !== undefined);
  }, [relationships, id]);

  if (!entry) {
    return (
      <div className="page-content">
        <div className="page-container">
          <div className="empty-state">
            <Film size={48} />
            <h2>Entry Not Found</h2>
            <p>The requested movie or show could not be found.</p>
            <button className="btn btn-primary" onClick={() => navigate('/')}>
              <ArrowLeft size={16} /> Back to Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  const description = entry.description[spoilerLevel] || entry.description.NONE || '';
  const universeColor = getUniverseColor(entry.universeId);

  return (
    <div className="detail-page">
      <div className="page-container">
        {/* Back Button */}
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          style={{ marginBottom: 'var(--space-6)' }}
        >
          <button className="btn btn-ghost" onClick={() => navigate(-1)}>
            <ArrowLeft size={16} /> Back
          </button>
        </motion.div>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="detail-header"
        >
          {/* Poster */}
          <div className="detail-poster">
            <div className="card-poster-placeholder" style={{ height: '100%' }}>
              <span style={{ fontSize: '4rem' }}>
                {entry.type === 'MOVIE' ? '🎬' : entry.type === 'TV_SERIES' ? '📺' : entry.type === 'ANIMATED' ? '🎨' : '⭐'}
              </span>
              <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-tertiary)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                {entry.type.replace(/_/g, ' ')}
              </span>
            </div>
          </div>

          {/* Info */}
          <div className="detail-info">
            <h1 className="detail-title">{entry.title}</h1>

            <div className="detail-meta">
              <span className={`card-status-badge ${getStatusClass(entry.status)}`}>
                {entry.status.replace(/_/g, ' ')}
              </span>
              <span className="detail-meta-badge" style={{ borderColor: universeColor, color: universeColor }}>
                <Globe size={14} /> {getUniverseName(entry.universeId)}
              </span>
              <span className="detail-meta-badge">
                {getTypeIcon(entry.type)} {entry.type.replace(/_/g, ' ')}
              </span>
              {entry.releaseDate && (
                <span className="detail-meta-badge">
                  <Calendar size={14} /> {entry.releaseDate}
                </span>
              )}
              {entry.phase && (
                <span className="detail-meta-badge">
                  <Layers size={14} /> Phase {entry.phase}
                </span>
              )}
            </div>

            <p className="detail-description">{description}</p>

            {/* Director */}
            {entry.director && (
              <div style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-sm)' }}>
                <strong>Director:</strong> {Array.isArray(entry.director) ? entry.director.join(', ') : entry.director}
              </div>
            )}

            {/* Quick Stats */}
            <div style={{ display: 'flex', gap: 'var(--space-4)', flexWrap: 'wrap' }}>
              <div className="detail-meta-badge">
                <Users size={14} /> {entry.characters.length} Characters
              </div>
              <div className="detail-meta-badge">
                <GitBranch size={14} /> {relationships.length} Connections
              </div>
              <div className="detail-meta-badge">
                <LinkIcon size={14} /> {connectedEntries.length} Related
              </div>
            </div>
          </div>
        </motion.div>

        {/* Cast Section */}
        {entry.cast.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="detail-section"
          >
            <h2 className="detail-section-title">
              <Users size={20} /> Cast
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: 'var(--space-3)' }}>
              {entry.cast.map((c, i) => (
                <div key={i} style={{
                  padding: 'var(--space-3) var(--space-4)',
                  background: 'var(--bg-card)',
                  border: '1px solid var(--border-primary)',
                  borderRadius: 'var(--radius-md)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: 'var(--text-sm)' }}>{c.character}</div>
                    <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-tertiary)' }}>{c.actor}</div>
                  </div>
                  {c.note && <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-tertiary)' }}>{c.note}</span>}
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Characters */}
        {entry.characters.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="detail-section"
          >
            <h2 className="detail-section-title">
              <Star size={20} /> Characters
            </h2>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-2)' }}>
              {entry.characters.map((char, i) => (
                <span key={i} className="filter-chip" style={{ cursor: 'default' }}>
                  {char}
                </span>
              ))}
            </div>
          </motion.div>
        )}

        {/* Watch Path / Dependency Graph Toggle */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="detail-section"
        >
          <h2 className="detail-section-title">
            <Eye size={20} /> What Do I Need to Watch?
          </h2>

          <div className="tabs" style={{ marginBottom: 'var(--space-6)', maxWidth: '400px' }}>
            <button
              className={`tab ${activeTab === 'watch-path' ? 'active' : ''}`}
              onClick={() => setActiveTab('watch-path')}
            >
              <Clock size={14} /> Watch Path
            </button>
            <button
              className={`tab ${activeTab === 'graph' ? 'active' : ''}`}
              onClick={() => setActiveTab('graph')}
            >
              <GitBranch size={14} /> Dependency Graph
            </button>
          </div>

          {activeTab === 'watch-path' ? (
            <WatchPathDisplay entryId={entry.id} />
          ) : (
            <DependencyGraph entryId={entry.id} />
          )}
        </motion.div>

        {/* Connected Entries */}
        {connectedEntries.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="detail-section"
          >
            <h2 className="detail-section-title">
              <GitBranch size={20} /> Connected Entries
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 'var(--space-3)' }}>
              {connectedEntries.map((ce) => {
                const rel = relationships.find(r => r.sourceId === ce.id || r.targetId === ce.id);
                const route = ce.type === 'TV_SERIES' || ce.type === 'ANIMATED' ? `/show/${ce.id}` : `/movie/${ce.id}`;
                return (
                  <Link to={route} key={ce.id} className="watch-path-item">
                    <div style={{ width: 8, height: 8, borderRadius: '50%', background: getUniverseColor(ce.universeId), flexShrink: 0 }} />
                    <div className="watch-path-info">
                      <div className="watch-path-title">{ce.title}</div>
                      <div className="watch-path-subtitle">
                        {ce.releaseDate?.substring(0, 4) || 'TBA'} · {ce.type.replace(/_/g, ' ')}
                        {rel && ` · ${rel.type.replace(/_/g, ' ')}`}
                      </div>
                    </div>
                    <ChevronRight size={16} style={{ color: 'var(--text-tertiary)' }} />
                  </Link>
                );
              })}
            </div>
          </motion.div>
        )}

        {/* Sources */}
        {entry.sources.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="detail-section"
          >
            <h2 className="detail-section-title">
              <LinkIcon size={20} /> Sources
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
              {entry.sources.map((s, i) => (
                <div key={i} style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)' }}>
                  {s.url ? <a href={s.url} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--color-primary-light)' }}>{s.name}</a> : s.name}
                  {s.date && <span style={{ marginLeft: 'var(--space-2)', color: 'var(--text-tertiary)' }}>({s.date})</span>}
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
