import React, { useCallback, useMemo, useState } from 'react';
import ReactFlow, { 
  Background, 
  Controls, 
  MiniMap, 
  MarkerType, 
  useNodesState,
  useEdgesState
} from 'reactflow';
import type { Node, Edge } from 'reactflow';
import 'reactflow/dist/style.css';
import { MarvelGraphNode } from './MarvelGraphNode';
import type { MarvelEntry, Relationship } from '@/types';

interface MarvelGraphProps {
  entries: MarvelEntry[];
  relationships: Relationship[];
  selectedEntryId?: string;
  onNodeClick?: (entry: MarvelEntry) => void;
}

const nodeTypes = {
  marvelNode: MarvelGraphNode,
};

// Very basic hierarchical layout fallback
const generateLayout = (entries: MarvelEntry[], relationships: Relationship[]) => {
  const nodes: Node[] = [];
  const edges: Edge[] = [];
  const nodeWidth = 280;
  const nodeHeight = 100;
  
  // Calculate in-degrees to find roots
  const inDegrees: Record<string, number> = {};
  entries.forEach(e => inDegrees[e.id] = 0);
  
  relationships.forEach(r => {
    if (inDegrees[r.targetId] !== undefined) {
      inDegrees[r.targetId]++;
    }
  });

  // Assign levels (BFS)
  const levels: Record<string, number> = {};
  let currentLevelQueue = entries.filter(e => inDegrees[e.id] === 0).map(e => e.id);
  let currentLevel = 0;
  
  while (currentLevelQueue.length > 0) {
    const nextLevelQueue: string[] = [];
    currentLevelQueue.forEach(id => {
      if (levels[id] === undefined) {
        levels[id] = currentLevel;
        const outEdges = relationships.filter(r => r.sourceId === id);
        outEdges.forEach(r => {
          if (entries.find(e => e.id === r.targetId)) {
            nextLevelQueue.push(r.targetId);
          }
        });
      }
    });
    currentLevelQueue = [...new Set(nextLevelQueue)];
    currentLevel++;
  }

  // Fallback for isolated nodes
  entries.forEach(e => {
    if (levels[e.id] === undefined) {
      levels[e.id] = 0;
    }
  });

  // Position nodes
  const levelCounts: Record<number, number> = {};
  entries.forEach(entry => {
    const level = levels[entry.id];
    const index = levelCounts[level] || 0;
    levelCounts[level] = index + 1;
    
    nodes.push({
      id: entry.id,
      type: 'marvelNode',
      position: { x: index * nodeWidth, y: level * nodeHeight * 1.5 },
      data: { entry, isRoot: level === 0 }
    });
  });

  // Create edges
  relationships.forEach(rel => {
    if (entries.find(e => e.id === rel.sourceId) && entries.find(e => e.id === rel.targetId)) {
      let color = '#999';
      if (rel.type === 'REQUIRED') color = '#ef4444';
      if (rel.type === 'STRONGLY_RECOMMENDED') color = '#f59e0b';
      
      edges.push({
        id: rel.id,
        source: rel.sourceId,
        target: rel.targetId,
        animated: rel.type === 'REQUIRED',
        style: { stroke: color, strokeWidth: rel.type === 'REQUIRED' ? 2 : 1 },
        markerEnd: {
          type: MarkerType.ArrowClosed,
          color,
        },
      });
    }
  });

  return { nodes, edges };
};

export const MarvelGraph: React.FC<MarvelGraphProps> = ({ entries, relationships, selectedEntryId, onNodeClick }) => {
  const [isFullscreen, setIsFullscreen] = useState(false);
  
  const { initialNodes, initialEdges } = useMemo(() => {
    const { nodes, edges } = generateLayout(entries, relationships);
    
    // Inject onClick and selected state
    nodes.forEach(n => {
      n.data.onClick = onNodeClick;
      n.selected = n.id === selectedEntryId;
    });
    
    return { initialNodes: nodes, initialEdges: edges };
  }, [entries, relationships, selectedEntryId, onNodeClick]);

  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  // Update nodes when initialNodes changes
  React.useEffect(() => {
    setNodes(initialNodes);
    setEdges(initialEdges);
  }, [initialNodes, initialEdges, setNodes, setEdges]);

  return (
    <div className={`graph-container ${isFullscreen ? 'fullscreen' : ''}`}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        fitView
        attributionPosition="bottom-right"
      >
        <Background gap={16} />
        <Controls />
        <MiniMap zoomable pannable />
      </ReactFlow>
      
      <div className="graph-controls">
        <button 
          className="graph-control-btn"
          onClick={() => setIsFullscreen(!isFullscreen)}
        >
          {isFullscreen ? 'Exit Fullscreen' : 'Fullscreen'}
        </button>
      </div>
    </div>
  );
};
