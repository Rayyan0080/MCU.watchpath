import { MarvelEntry, WatchPathResult } from '@/types';
import { getEntryById } from '@/data';
import { getDirectPrerequisites, findRootNodes, topologicalSort } from './graphAlgorithms';

/**
 * Calculate the minimum watch path (only REQUIRED)
 */
export const calculateMinimumWatchPath = (targetId: string): string[] => {
  const requiredIds = new Set<string>();
  
  const traverse = (currentId: string) => {
    if (requiredIds.has(currentId)) return;
    requiredIds.add(currentId);
    
    const prereqs = getDirectPrerequisites(currentId, ['REQUIRED']);
    for (const p of prereqs) {
      traverse(p.id);
    }
  };
  
  traverse(targetId);
  return topologicalSort(Array.from(requiredIds));
};

/**
 * Calculate recommended watch path (REQUIRED + STRONGLY_RECOMMENDED)
 */
export const calculateRecommendedWatchPath = (targetId: string): string[] => {
  const recommendedIds = new Set<string>();
  
  const traverse = (currentId: string) => {
    if (recommendedIds.has(currentId)) return;
    recommendedIds.add(currentId);
    
    const prereqs = getDirectPrerequisites(currentId, ['REQUIRED', 'STRONGLY_RECOMMENDED']);
    for (const p of prereqs) {
      traverse(p.id);
    }
  };
  
  traverse(targetId);
  return topologicalSort(Array.from(recommendedIds));
};

/**
 * Calculate full watch path (all connected, recursively)
 */
export const calculateFullWatchPath = (targetId: string): string[] => {
  const allIds = new Set<string>();
  
  const traverse = (currentId: string) => {
    if (allIds.has(currentId)) return;
    allIds.add(currentId);
    
    // Get ALL prerequisite types
    const prereqs = getDirectPrerequisites(currentId, [
      'REQUIRED', 'STRONGLY_RECOMMENDED', 'OPTIONAL_CONTEXT',
      'SEQUEL', 'PREQUEL', 'CHARACTER_CONTINUATION',
      'SAME_UNIVERSE', 'MULTIVERSE', 'CROSSOVER',
      'REFERENCES', 'INTRODUCES_CHARACTER', 'EXPLAINS_EVENT', 'CALLBACK'
    ]);
    for (const p of prereqs) {
      traverse(p.id);
    }
  };
  
  traverse(targetId);
  return topologicalSort(Array.from(allIds));
};

/**
 * Build the full WatchPathResult object
 */
export const buildWatchPathResult = (targetId: string): WatchPathResult | null => {
  const target = getEntryById(targetId);
  if (!target) return null;

  const minPathIds = calculateMinimumWatchPath(targetId);
  const recPathIds = calculateRecommendedWatchPath(targetId);
  const fullPathIds = calculateFullWatchPath(targetId);

  const roots = findRootNodes(targetId);

  const toEntries = (ids: string[]): MarvelEntry[] => 
    ids.map(id => getEntryById(id)).filter((e): e is MarvelEntry => e !== undefined);

  return {
    target,
    required: toEntries(minPathIds),
    recommended: toEntries(recPathIds),
    optional: toEntries(fullPathIds.filter(id => !recPathIds.includes(id))),
    allConnected: toEntries(fullPathIds),
    rootNodes: roots
  };
};
