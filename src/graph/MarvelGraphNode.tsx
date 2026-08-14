import React, { memo } from 'react';
import { Handle, Position, NodeProps } from 'reactflow';
import type { MarvelEntry } from '@/types';
import { universes } from '@/data';

type MarvelGraphNodeData = {
  entry: MarvelEntry;
  isRoot?: boolean;
  onClick?: (entry: MarvelEntry) => void;
};

export const MarvelGraphNode = memo(({ data, selected }: NodeProps<MarvelGraphNodeData>) => {
  const { entry, isRoot, onClick } = data;
  const universe = universes.find(u => u.id === entry.universeId);
  const universeColor = universe?.color || 'var(--color-primary)';
  const year = entry.releaseDate ? new Date(entry.releaseDate).getFullYear() : entry.announcementDate ? 'TBD' : '';

  return (
    <>
      <Handle type="target" position={Position.Top} style={{ background: '#555' }} />
      <div 
        className={`graph-node ${selected ? 'selected' : ''} ${isRoot ? 'root' : ''}`}
        onClick={() => onClick && onClick(entry)}
      >
        <div className="node-title">{entry.title}</div>
        <div className="node-meta">
          <span 
            className="node-type-dot" 
            style={{ backgroundColor: universeColor }} 
            title={universe?.name || entry.universeId}
          />
          <span>{year}</span>
          <span style={{ marginLeft: 'auto', opacity: 0.7 }}>
            {entry.type === 'MOVIE' ? '🎬' : entry.type === 'TV_SERIES' ? '📺' : '✨'}
          </span>
        </div>
      </div>
      <Handle type="source" position={Position.Bottom} style={{ background: '#555' }} />
    </>
  );
});

MarvelGraphNode.displayName = 'MarvelGraphNode';
