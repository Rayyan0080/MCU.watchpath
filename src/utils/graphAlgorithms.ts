import { MarvelEntry, Relationship } from '@/types';
import { getEntryById, getAllRelationships } from '@/data';

/**
 * Get immediate prerequisites for an entry (entries that point to this entry)
 */
export const getDirectPrerequisites = (entryId: string, types: string[] = ['REQUIRED']): MarvelEntry[] => {
  const allRels = getAllRelationships();
  const prereqIds = allRels
    .filter(r => r.targetId === entryId && types.includes(r.type))
    .map(r => r.sourceId);
  
  return prereqIds
    .map(id => getEntryById(id))
    .filter((entry): entry is MarvelEntry => entry !== undefined);
};

/**
 * Get entries that depend on this one (entries this entry points to)
 */
export const getDirectDependents = (entryId: string, types: string[] = ['REQUIRED']): MarvelEntry[] => {
  const allRels = getAllRelationships();
  const depIds = allRels
    .filter(r => r.sourceId === entryId && types.includes(r.type))
    .map(r => r.targetId);
  
  return depIds
    .map(id => getEntryById(id))
    .filter((entry): entry is MarvelEntry => entry !== undefined);
};

/**
 * Recursively find all root nodes (entries with no REQUIRED prerequisites) for a given entry
 */
export const findRootNodes = (entryId: string, visited: Set<string> = new Set()): MarvelEntry[] => {
  if (visited.has(entryId)) return [];
  visited.add(entryId);

  const entry = getEntryById(entryId);
  if (!entry) return [];

  const prereqs = getDirectPrerequisites(entryId, ['REQUIRED']);
  if (prereqs.length === 0) {
    return [entry];
  }

  const roots: MarvelEntry[] = [];
  const rootIds = new Set<string>();

  for (const prereq of prereqs) {
    const prereqRoots = findRootNodes(prereq.id, visited);
    for (const r of prereqRoots) {
      if (!rootIds.has(r.id)) {
        rootIds.add(r.id);
        roots.push(r);
      }
    }
  }

  return roots;
};

export interface DependencyTree {
  entry: MarvelEntry;
  prerequisites: DependencyTree[];
}

/**
 * Recursively build the full dependency tree
 */
export const buildDependencyTree = (entryId: string, visited: Set<string> = new Set()): DependencyTree | null => {
  if (visited.has(entryId)) return null; // Break cycle
  
  const entry = getEntryById(entryId);
  if (!entry) return null;

  const currentVisited = new Set(visited);
  currentVisited.add(entryId);

  const prereqs = getDirectPrerequisites(entryId);
  const prereqTrees: DependencyTree[] = [];

  for (const p of prereqs) {
    const tree = buildDependencyTree(p.id, currentVisited);
    if (tree) {
      prereqTrees.push(tree);
    }
  }

  return {
    entry,
    prerequisites: prereqTrees
  };
};

/**
 * Detect any circular dependencies in the graph starting from entryId
 */
export const detectCycles = (entryId: string): string[][] => {
  const cycles: string[][] = [];
  const visited = new Set<string>();
  const recursionStack = new Set<string>();
  const path: string[] = [];

  const dfs = (currentId: string) => {
    visited.add(currentId);
    recursionStack.add(currentId);
    path.push(currentId);

    const dependents = getDirectDependents(currentId);
    
    for (const dep of dependents) {
      if (!visited.has(dep.id)) {
        dfs(dep.id);
      } else if (recursionStack.has(dep.id)) {
        const cycleStartIndex = path.indexOf(dep.id);
        cycles.push([...path.slice(cycleStartIndex), dep.id]);
      }
    }

    recursionStack.delete(currentId);
    path.pop();
  };

  dfs(entryId);
  return cycles;
};

/**
 * Get depth of entry in dependency tree (max path length to a root node)
 */
export const getEntryDepth = (entryId: string, memo: Record<string, number> = {}): number => {
  if (memo[entryId] !== undefined) return memo[entryId];
  
  const prereqs = getDirectPrerequisites(entryId, ['REQUIRED']);
  if (prereqs.length === 0) {
    memo[entryId] = 0;
    return 0;
  }

  let maxDepth = -1;
  // Temporary mark to prevent infinite loops in cycles
  memo[entryId] = -1; 

  for (const prereq of prereqs) {
    const depth = getEntryDepth(prereq.id, memo);
    if (depth > maxDepth) {
      maxDepth = depth;
    }
  }

  const finalDepth = maxDepth + 1;
  memo[entryId] = finalDepth;
  return finalDepth;
};

/**
 * Sort entries in dependency order (topological sort)
 */
export const topologicalSort = (entryIds: string[]): string[] => {
  const result: string[] = [];
  const visited = new Set<string>();
  const temp = new Set<string>();

  const allRels = getAllRelationships();
  
  // Build local graph of just these entryIds
  const graph: Record<string, string[]> = {};
  entryIds.forEach(id => {
    graph[id] = [];
  });

  allRels.forEach(rel => {
    if (entryIds.includes(rel.sourceId) && entryIds.includes(rel.targetId) && rel.type === 'REQUIRED') {
      // Dependency: targetId depends on sourceId
      graph[rel.targetId].push(rel.sourceId);
    }
  });

  const visit = (nodeId: string) => {
    if (temp.has(nodeId)) return; // cycle
    if (visited.has(nodeId)) return;

    temp.add(nodeId);

    const prereqs = graph[nodeId] || [];
    for (const p of prereqs) {
      visit(p);
    }

    temp.delete(nodeId);
    visited.add(nodeId);
    result.push(nodeId);
  };

  for (const id of entryIds) {
    if (!visited.has(id)) {
      visit(id);
    }
  }

  return result;
};

/**
 * Helper to build ReactFlow nodes and edges from a list of entries and relationships
 */
export const buildReactFlowData = (entries: MarvelEntry[], relationships: Relationship[]) => {
  const nodes = entries.map(entry => ({
    id: entry.id,
    type: 'marvelNode', // Custom node type for ReactFlow
    data: { entry },
    position: { x: 0, y: 0 } // Positions would be computed by layout engine
  }));

  const edges = relationships.map(rel => ({
    id: rel.id,
    source: rel.sourceId,
    target: rel.targetId,
    type: 'smoothstep',
    data: { relationship: rel },
    animated: rel.type === 'REQUIRED',
    style: { stroke: rel.type === 'REQUIRED' ? '#ef4444' : '#9ca3af' }
  }));

  return { nodes, edges };
};
