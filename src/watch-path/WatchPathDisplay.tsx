import React, { useState, useMemo } from 'react';
import { allEntries, getRelationshipsForEntry } from '@/data';
import type { MarvelEntry, RelationshipType } from '@/types';

interface WatchPathDisplayProps {
  entryId: string;
}

export const WatchPathDisplay: React.FC<WatchPathDisplayProps> = ({ entryId }) => {
  const [activeTab, setActiveTab] = useState<'required' | 'recommended' | 'all'>('required');

  const watchPath = useMemo(() => {
    const target = allEntries.find(e => e.id === entryId);
    if (!target) return null;

    const getDependencies = (id: string, includeTypes: RelationshipType[]) => {
      const deps = new Set<string>();
      const queue = [id];
      
      while(queue.length > 0) {
        const current = queue.shift()!;
        const rels = getRelationshipsForEntry(current).filter(r => r.targetId === current && includeTypes.includes(r.type));
        
        rels.forEach(r => {
          if (!deps.has(r.sourceId)) {
            deps.add(r.sourceId);
            queue.push(r.sourceId);
          }
        });
      }
      
      return Array.from(deps)
        .map(depId => allEntries.find(e => e.id === depId)!)
        .filter(Boolean)
        .sort((a, b) => {
           // Sort by release date or chronological (fallback)
           if (a.releaseDate && b.releaseDate) {
             return new Date(a.releaseDate).getTime() - new Date(b.releaseDate).getTime();
           }
           return 0;
        });
    };

    const required = getDependencies(entryId, ['REQUIRED', 'SEQUEL', 'PREQUEL']);
    const recommended = getDependencies(entryId, ['REQUIRED', 'SEQUEL', 'PREQUEL', 'STRONGLY_RECOMMENDED', 'INTRODUCES_CHARACTER']);
    const all = getDependencies(entryId, ['REQUIRED', 'SEQUEL', 'PREQUEL', 'STRONGLY_RECOMMENDED', 'INTRODUCES_CHARACTER', 'SAME_UNIVERSE', 'OPTIONAL_CONTEXT', 'REFERENCES', 'CROSSOVER', 'CALLBACK', 'CHARACTER_CONTINUATION', 'MULTIVERSE']);

    return { target, required, recommended, all };
  }, [entryId]);

  if (!watchPath) return <div>Entry not found</div>;

  const currentList = activeTab === 'required' ? watchPath.required : activeTab === 'recommended' ? watchPath.recommended : watchPath.all;

  return (
    <div className="watch-path-container">
      <div className="watch-path-tabs">
        <button 
          className={`watch-path-tab ${activeTab === 'required' ? 'active' : ''}`}
          onClick={() => setActiveTab('required')}
        >
          Minimum Required
        </button>
        <button 
          className={`watch-path-tab ${activeTab === 'recommended' ? 'active' : ''}`}
          onClick={() => setActiveTab('recommended')}
        >
          Recommended
        </button>
        <button 
          className={`watch-path-tab ${activeTab === 'all' ? 'active' : ''}`}
          onClick={() => setActiveTab('all')}
        >
          Everything Connected
        </button>
      </div>

      <div className="watch-path-list">
        {currentList.length === 0 ? (
          <div className="empty-state">No prerequisites found for this entry.</div>
        ) : (
          currentList.map((entry, index) => (
            <div key={entry.id} className="watch-path-item">
              <div className="watch-path-number">{index + 1}</div>
              <div className="watch-path-info">
                <div className="watch-path-title">{entry.title}</div>
                <div className="watch-path-subtitle">
                  {entry.releaseDate ? new Date(entry.releaseDate).getFullYear() : 'TBD'} • {entry.type.replace('_', ' ')}
                </div>
              </div>
              <div className="watch-path-badge required">Required</div>
            </div>
          ))
        )}
        
        <div className="watch-path-item" style={{ borderColor: 'var(--color-primary)' }}>
          <div className="watch-path-number root">✓</div>
          <div className="watch-path-info">
            <div className="watch-path-title" style={{ color: 'var(--color-primary)' }}>{watchPath.target.title}</div>
            <div className="watch-path-subtitle">Target Entry</div>
          </div>
        </div>
      </div>
    </div>
  );
};
