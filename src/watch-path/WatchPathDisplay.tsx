import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowDown, ChevronDown, ChevronUp, Info } from 'lucide-react';
import { allEntries, getRelationshipsForEntry } from '@/data';
import { universes } from '@/data/universes';
import type { MarvelEntry, Relationship, RelationshipType } from '@/types';

interface WatchPathDisplayProps {
  entryId: string;
}

interface WatchStep {
  entry: MarvelEntry;
  relationship: Relationship | null; // the relationship connecting this step to the NEXT one
  connectionTo: string; // which entry this step connects to in the chain
}

function getUniverseColor(uid: string): string {
  return universes.find(u => u.id === uid)?.color || '#78909c';
}

function getRelTypeBadge(type: RelationshipType): { label: string; className: string } {
  switch (type) {
    case 'REQUIRED': return { label: 'Required', className: 'required' };
    case 'SEQUEL': return { label: 'Sequel', className: 'required' };
    case 'PREQUEL': return { label: 'Prequel', className: 'required' };
    case 'STRONGLY_RECOMMENDED': return { label: 'Recommended', className: 'recommended' };
    case 'INTRODUCES_CHARACTER': return { label: 'Introduces Character', className: 'recommended' };
    case 'CHARACTER_CONTINUATION': return { label: 'Character Arc', className: 'recommended' };
    case 'CROSSOVER': return { label: 'Crossover', className: 'recommended' };
    case 'MULTIVERSE': return { label: 'Multiverse', className: 'optional' };
    case 'OPTIONAL_CONTEXT': return { label: 'Optional', className: 'optional' };
    case 'REFERENCES': return { label: 'References', className: 'optional' };
    case 'CALLBACK': return { label: 'Callback', className: 'optional' };
    case 'EXPLAINS_EVENT': return { label: 'Explains Event', className: 'recommended' };
    case 'SAME_UNIVERSE': return { label: 'Same Universe', className: 'optional' };
    default: return { label: type.replace(/_/g, ' '), className: 'optional' };
  }
}

export const WatchPathDisplay: React.FC<WatchPathDisplayProps> = ({ entryId }) => {
  const [activeTab, setActiveTab] = useState<'required' | 'recommended' | 'all'>('required');
  const [expandedSteps, setExpandedSteps] = useState<Set<string>>(new Set());

  const toggleStep = (stepId: string) => {
    setExpandedSteps(prev => {
      const next = new Set(prev);
      if (next.has(stepId)) next.delete(stepId);
      else next.add(stepId);
      return next;
    });
  };

  const watchPath = useMemo(() => {
    const target = allEntries.find(e => e.id === entryId);
    if (!target) return null;

    const getDependenciesWithReasons = (id: string, includeTypes: RelationshipType[]) => {
      const steps: WatchStep[] = [];
      const visited = new Set<string>();
      // Track which relationship connects each dep to its dependent
      const depRelationships = new Map<string, { rel: Relationship; connectsTo: string }>();

      const queue = [id];
      visited.add(id);

      while (queue.length > 0) {
        const current = queue.shift()!;
        const rels = getRelationshipsForEntry(current).filter(
          r => r.targetId === current && includeTypes.includes(r.type)
        );

        rels.forEach(r => {
          if (!visited.has(r.sourceId)) {
            visited.add(r.sourceId);
            depRelationships.set(r.sourceId, { rel: r, connectsTo: current });
            queue.push(r.sourceId);
          }
        });
      }

      // Build steps from the collected dependencies
      const depEntries = Array.from(depRelationships.keys())
        .map(depId => allEntries.find(e => e.id === depId)!)
        .filter(Boolean)
        .sort((a, b) => {
          if (a.releaseDate && b.releaseDate) {
            return new Date(a.releaseDate).getTime() - new Date(b.releaseDate).getTime();
          }
          return 0;
        });

      depEntries.forEach(entry => {
        const depInfo = depRelationships.get(entry.id);
        steps.push({
          entry,
          relationship: depInfo?.rel || null,
          connectionTo: depInfo?.connectsTo || id,
        });
      });

      return steps;
    };

    const required = getDependenciesWithReasons(entryId, ['REQUIRED', 'SEQUEL', 'PREQUEL']);
    const recommended = getDependenciesWithReasons(entryId, ['REQUIRED', 'SEQUEL', 'PREQUEL', 'STRONGLY_RECOMMENDED', 'INTRODUCES_CHARACTER']);
    const all = getDependenciesWithReasons(entryId, ['REQUIRED', 'SEQUEL', 'PREQUEL', 'STRONGLY_RECOMMENDED', 'INTRODUCES_CHARACTER', 'SAME_UNIVERSE', 'OPTIONAL_CONTEXT', 'REFERENCES', 'CROSSOVER', 'CALLBACK', 'CHARACTER_CONTINUATION', 'MULTIVERSE']);

    return { target, required, recommended, all };
  }, [entryId]);

  if (!watchPath) return <div>Entry not found</div>;

  const currentList = activeTab === 'required'
    ? watchPath.required
    : activeTab === 'recommended'
    ? watchPath.recommended
    : watchPath.all;

  const getConnectedTitle = (connectsTo: string) => {
    if (connectsTo === entryId) return watchPath.target.title;
    const entry = allEntries.find(e => e.id === connectsTo);
    return entry?.title || connectsTo;
  };

  return (
    <div className="watch-path-container">
      <div className="watch-path-tabs">
        <button
          className={`watch-path-tab ${activeTab === 'required' ? 'active' : ''}`}
          onClick={() => setActiveTab('required')}
        >
          Minimum Required ({watchPath.required.length})
        </button>
        <button
          className={`watch-path-tab ${activeTab === 'recommended' ? 'active' : ''}`}
          onClick={() => setActiveTab('recommended')}
        >
          Recommended ({watchPath.recommended.length})
        </button>
        <button
          className={`watch-path-tab ${activeTab === 'all' ? 'active' : ''}`}
          onClick={() => setActiveTab('all')}
        >
          All Connected ({watchPath.all.length})
        </button>
      </div>

      <div className="watch-path-list">
        {currentList.length === 0 ? (
          <div className="empty-state" style={{ padding: 'var(--space-8)' }}>
            <p>No prerequisites found — you can watch <strong>{watchPath.target.title}</strong> without any prior viewing!</p>
          </div>
        ) : (
          currentList.map((step, index) => {
            const isExpanded = expandedSteps.has(step.entry.id);
            const { label, className } = step.relationship
              ? getRelTypeBadge(step.relationship.type)
              : { label: 'Connected', className: 'optional' };
            const route = step.entry.type === 'TV_SERIES' || step.entry.type === 'ANIMATED'
              ? `/show/${step.entry.id}` : `/movie/${step.entry.id}`;

            return (
              <React.Fragment key={step.entry.id}>
                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="watch-path-item"
                  style={{
                    flexDirection: 'column',
                    alignItems: 'stretch',
                    gap: 0,
                    borderLeftWidth: 3,
                    borderLeftColor: getUniverseColor(step.entry.universeId),
                  }}
                >
                  {/* Main row */}
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 'var(--space-3)',
                      cursor: 'pointer',
                    }}
                    onClick={() => toggleStep(step.entry.id)}
                  >
                    <div className="watch-path-number">{index + 1}</div>
                    <div className="watch-path-info">
                      <div className="watch-path-title">{step.entry.title}</div>
                      <div className="watch-path-subtitle">
                        {step.entry.releaseDate ? new Date(step.entry.releaseDate + 'T00:00:00').getFullYear() : 'TBD'} · {step.entry.type.replace(/_/g, ' ')}
                      </div>
                    </div>
                    <div className={`watch-path-badge ${className}`}>{label}</div>
                    {isExpanded ? <ChevronUp size={16} style={{ color: 'var(--text-tertiary)', flexShrink: 0 }} /> : <ChevronDown size={16} style={{ color: 'var(--text-tertiary)', flexShrink: 0 }} />}
                  </div>

                  {/* Expanded reason panel */}
                  <AnimatePresence>
                    {isExpanded && step.relationship && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        style={{ overflow: 'hidden' }}
                      >
                        <div className="watch-path-reason">
                          <div className="watch-path-reason-header">
                            <Info size={14} />
                            <span>Why watch this?</span>
                          </div>
                          <div className="watch-path-reason-text">
                            {step.relationship.reason}
                          </div>
                          <div className="watch-path-reason-meta">
                            <span>Connects to: <strong>{getConnectedTitle(step.connectionTo)}</strong></span>
                            <span>Importance: <strong>{step.relationship.importance}/10</strong></span>
                          </div>
                          <Link to={route} className="watch-path-reason-link">
                            View Details →
                          </Link>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>

                {/* Arrow connector between steps */}
                {index < currentList.length - 1 && (
                  <div className="watch-path-connector">
                    <ArrowDown size={16} style={{ color: 'var(--text-tertiary)' }} />
                  </div>
                )}
              </React.Fragment>
            );
          })
        )}

        {/* Arrow before target */}
        {currentList.length > 0 && (
          <div className="watch-path-connector">
            <ArrowDown size={16} style={{ color: 'var(--color-primary)' }} />
          </div>
        )}

        {/* Target entry */}
        <motion.div
          className="watch-path-item watch-path-target"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: currentList.length * 0.05 + 0.1 }}
          style={{
            borderColor: 'var(--color-primary)',
            background: 'rgba(229, 62, 62, 0.06)',
          }}
        >
          <div className="watch-path-number root">✓</div>
          <div className="watch-path-info">
            <div className="watch-path-title" style={{ color: 'var(--color-primary)' }}>
              {watchPath.target.title}
            </div>
            <div className="watch-path-subtitle">
              🎯 You're ready to watch this!
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
