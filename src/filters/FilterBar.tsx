import React from 'react';
import { useStore } from '@/hooks/useStore';
import { universes } from '@/data';
import type { EntryType, ProjectStatus, RelationshipType } from '@/types';

export const FilterBar: React.FC = () => {
  const { activeFilters, toggleUniverseFilter, toggleTypeFilter, toggleStatusFilter, toggleRelationshipFilter, clearFilters } = useStore();

  const entryTypes: { id: EntryType; label: string }[] = [
    { id: 'MOVIE', label: 'Movies' },
    { id: 'TV_SERIES', label: 'TV Shows' },
    { id: 'SPECIAL', label: 'Specials' },
    { id: 'ANIMATED', label: 'Animated' },
    { id: 'SHORT_FILM', label: 'Shorts' }
  ];

  const statuses: { id: ProjectStatus; label: string }[] = [
    { id: 'RELEASED', label: 'Released' },
    { id: 'UPCOMING', label: 'Upcoming' },
    { id: 'ANNOUNCED', label: 'Announced' },
    { id: 'IN_PRODUCTION', label: 'In Production' },
    { id: 'DELAYED', label: 'Delayed' },
    { id: 'CANCELLED', label: 'Cancelled' }
  ];

  const hasActiveFilters = 
    activeFilters.universes.length > 0 || 
    activeFilters.types.length > 0 || 
    activeFilters.statuses.length > 0 || 
    activeFilters.relationshipTypes.length > 0;

  return (
    <div className="filter-bar">
      <div className="filter-group">
        {universes.map(u => (
          <button
            key={u.id}
            className={`filter-chip ${activeFilters.universes.includes(u.id) ? 'active' : ''}`}
            onClick={() => toggleUniverseFilter(u.id)}
            style={activeFilters.universes.includes(u.id) ? { borderColor: u.color, color: u.color, backgroundColor: `${u.color}20` } : {}}
          >
            {u.name}
          </button>
        ))}
      </div>

      <div className="filter-group">
        {entryTypes.map(t => (
          <button
            key={t.id}
            className={`filter-chip ${activeFilters.types.includes(t.id) ? 'active' : ''}`}
            onClick={() => toggleTypeFilter(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="filter-group">
        {statuses.map(s => (
          <button
            key={s.id}
            className={`filter-chip ${activeFilters.statuses.includes(s.id) ? 'active' : ''}`}
            onClick={() => toggleStatusFilter(s.id)}
          >
            {s.label}
          </button>
        ))}
      </div>

      {hasActiveFilters && (
        <button className="btn-ghost" style={{ fontSize: '12px', padding: '4px 8px' }} onClick={clearFilters}>
          Clear All
        </button>
      )}
    </div>
  );
};
