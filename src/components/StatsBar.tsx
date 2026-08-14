import React from 'react';
import { allEntries, universes, characters, relationships } from '@/data';

export const StatsBar: React.FC = () => {
  const stats = {
    movies: allEntries.filter(e => e.type === 'MOVIE').length,
    shows: allEntries.filter(e => e.type === 'TV_SERIES').length,
    released: allEntries.filter(e => e.status === 'RELEASED').length,
    upcoming: allEntries.filter(e => e.status === 'UPCOMING' || e.status === 'ANNOUNCED' || e.status === 'IN_PRODUCTION').length,
    universes: universes.length,
    characters: characters.length,
    connections: relationships.length
  };

  return (
    <div className="stats-bar">
      <div className="stat-item">
        <div className="stat-value">{stats.movies}</div>
        <div className="stat-label">Total Movies</div>
      </div>
      <div className="stat-item">
        <div className="stat-value">{stats.shows}</div>
        <div className="stat-label">Total TV Shows</div>
      </div>
      <div className="stat-item">
        <div className="stat-value">{stats.released}</div>
        <div className="stat-label">Released</div>
      </div>
      <div className="stat-item">
        <div className="stat-value">{stats.upcoming}</div>
        <div className="stat-label">Upcoming</div>
      </div>
      <div className="stat-item">
        <div className="stat-value">{stats.universes}</div>
        <div className="stat-label">Universes</div>
      </div>
      <div className="stat-item">
        <div className="stat-value">{stats.characters}</div>
        <div className="stat-label">Characters</div>
      </div>
      <div className="stat-item">
        <div className="stat-value">{stats.connections}</div>
        <div className="stat-label">Connections</div>
      </div>
    </div>
  );
};
