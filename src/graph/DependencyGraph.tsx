import React, { useMemo } from 'react';
import ReactFlow, { Background, Controls, MarkerType } from 'reactflow';
import type { Node, Edge } from 'reactflow';
import 'reactflow/dist/style.css';
import { MarvelGraphNode } from './MarvelGraphNode';
import { allEntries, getRelationshipsForEntry } from '@/data';

interface DependencyGraphProps {
  entryId: string;
}

const nodeTypes = {
  marvelNode: MarvelGraphNode,
};

export const DependencyGraph: React.FC<DependencyGraphProps> = ({ entryId }) => {
  const { nodes, edges } = useMemo(() => {
    const nodesMap = new Map<string, Node>();
    const edgesArray: Edge[] = [];
    const targetEntry = allEntries.find(e => e.id === entryId);
    
    if (!targetEntry) return { nodes: [], edges: [] };

    const queue = [entryId];
    const visited = new Set<string>();

    let level = 0;
    const nodeWidth = 250;
    const nodeHeight = 120;

    // Simple BFS for backward dependencies (things that point to the target)
    // Actually, we want to show what this entry depends on.
    // So we look for edges where targetId is our current node, and source is the dependency.
    
    // We'll do a simple recursive fetch
    const processDependencies = (currentId: string, currentLevel: number, indexOffset: number) => {
      if (visited.has(currentId)) return;
      visited.add(currentId);

      const entry = allEntries.find(e => e.id === currentId);
      if (!entry) return;

      nodesMap.set(currentId, {
        id: currentId,
        type: 'marvelNode',
        position: { x: indexOffset * nodeWidth, y: -currentLevel * nodeHeight },
        data: { entry, isRoot: currentId === entryId },
        selected: currentId === entryId
      });

      const rels = getRelationshipsForEntry(currentId).filter(r => r.targetId === currentId);
      
      rels.forEach((rel, idx) => {
        edgesArray.push({
          id: rel.id,
          source: rel.sourceId,
          target: rel.targetId,
          animated: rel.type === 'REQUIRED',
          style: { stroke: rel.type === 'REQUIRED' ? '#ef4444' : '#f59e0b', strokeWidth: 2 },
          markerEnd: { type: MarkerType.ArrowClosed, color: rel.type === 'REQUIRED' ? '#ef4444' : '#f59e0b' }
        });
        processDependencies(rel.sourceId, currentLevel + 1, indexOffset + (idx - rels.length / 2));
      });
    };

    processDependencies(entryId, 0, 0);

    return { nodes: Array.from(nodesMap.values()), edges: edgesArray };
  }, [entryId]);

  return (
    <div className="graph-container" style={{ height: '400px' }}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        fitView
      >
        <Background gap={12} size={1} />
        <Controls showInteractive={false} />
      </ReactFlow>
    </div>
  );
};
