import { useMemo } from 'react';
import { MarvelEntry, UniverseId } from '@/types';
import { getAllEntries, getEntryById, getEntriesByUniverse, getRelationshipsForEntry } from '@/data';
import { buildWatchPathResult } from '@/utils/watchPath';
import { buildDependencyTree, detectCycles, getDirectDependents, getDirectPrerequisites } from '@/utils/graphAlgorithms';

export const useMarvelData = () => {
  const allEntries = useMemo(() => getAllEntries(), []);

  const getEntry = useMemo(() => (id: string) => getEntryById(id), []);
  
  const getUniverseEntries = useMemo(() => (universeId: UniverseId) => getEntriesByUniverse(universeId), []);

  const getEntryRelationships = useMemo(() => (id: string) => getRelationshipsForEntry(id), []);

  const getWatchPath = useMemo(() => (id: string) => buildWatchPathResult(id), []);

  const getDependencyTree = useMemo(() => (id: string) => buildDependencyTree(id), []);
  
  const getCycles = useMemo(() => (id: string) => detectCycles(id), []);

  const getPrerequisites = useMemo(() => (id: string, types?: string[]) => getDirectPrerequisites(id, types), []);
  
  const getDependents = useMemo(() => (id: string, types?: string[]) => getDirectDependents(id, types), []);

  return {
    allEntries,
    getEntry,
    getUniverseEntries,
    getEntryRelationships,
    getWatchPath,
    getDependencyTree,
    getCycles,
    getPrerequisites,
    getDependents
  };
};
