import React from 'react';
import { motion } from 'framer-motion';
import type { MarvelEntry } from '@/types';
import { Link2 } from 'lucide-react';
import { universes } from '@/data';

interface MarvelCardProps {
  entry: MarvelEntry;
  onClick?: (entry: MarvelEntry) => void;
  onFocusGraph?: (entry: MarvelEntry) => void;
}

export const MarvelCard: React.FC<MarvelCardProps> = ({ entry, onClick, onFocusGraph }) => {
  const getEmojiForType = (type: string) => {
    switch (type) {
      case 'MOVIE': return '🎬';
      case 'TV_SERIES': return '📺';
      case 'SPECIAL': return '✨';
      case 'ANIMATED': return '🎨';
      case 'SHORT_FILM': return '🎞️';
      default: return '🍿';
    }
  };

  const getStatusClass = (status: string) => {
    return status.toLowerCase().replace('_', '-');
  };

  const universe = universes.find(u => u.id === entry.universeId);
  const universeColor = universe?.color || 'var(--color-primary)';

  const handleFocusGraph = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onFocusGraph) {
      onFocusGraph(entry);
    }
  };

  return (
    <motion.div
      className="marvel-card"
      onClick={() => onClick && onClick(entry)}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
    >
      <div className="card-poster-wrapper">
        {entry.posterUrl ? (
          <img src={entry.posterUrl} alt={entry.title} className="card-poster" />
        ) : (
          <div className="card-poster-placeholder">
            {getEmojiForType(entry.type)}
            <span>{entry.type.replace('_', ' ')}</span>
          </div>
        )}
        
        <div className="card-status-badge" className={`card-status-badge ${getStatusClass(entry.status)}`}>
          {entry.status.replace('_', ' ')}
        </div>
        
        <div className="card-overlay">
          <h3 className="card-title">{entry.title}</h3>
          
          <div className="card-meta">
            <span className="card-meta-item">
              {entry.releaseDate ? new Date(entry.releaseDate).getFullYear() : entry.announcementDate ? 'Announced' : 'TBD'}
            </span>
            <div className="card-universe-tag" style={{ borderColor: universeColor, color: universeColor }}>
              <span className="node-type-dot" style={{ backgroundColor: universeColor }} />
              {universe?.name || entry.universeId}
            </div>
          </div>
          
          <div className="card-connections">
            <Link2 size={12} />
            {entry.connectionCount || entry.relationships?.length || 0} Connections
            
            {onFocusGraph && (
              <button 
                className="btn-ghost" 
                style={{ marginLeft: 'auto', padding: '2px 6px', fontSize: '10px' }}
                onClick={handleFocusGraph}
              >
                Graph View
              </button>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
};
