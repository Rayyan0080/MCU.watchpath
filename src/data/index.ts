import { movies } from './movies';
import { series } from './series';
import { universes } from './universes';
import { relationships } from './relationships';
import { characters } from './characters';
import type { MarvelEntry, UniverseId, Relationship, CharacterProfile } from '../types';

export const allEntries: MarvelEntry[] = [...movies, ...series];

// Populate universes with entry IDs
universes.forEach(universe => {
  universe.entries = allEntries.filter(entry => entry.universeId === universe.id).map(entry => entry.id);
});

// Update entries with relationships
allEntries.forEach(entry => {
  entry.relationships = relationships
    .filter(r => r.sourceId === entry.id || r.targetId === entry.id)
    .map(r => r.id);
  entry.connectionCount = entry.relationships.length;
});

export const getEntryById = (id: string): MarvelEntry | undefined => {
  return allEntries.find(entry => entry.id === id);
};

export const getEntriesByUniverse = (universeId: UniverseId): MarvelEntry[] => {
  return allEntries.filter(entry => entry.universeId === universeId);
};

export const getRelationshipsForEntry = (entryId: string): Relationship[] => {
  return relationships.filter(r => r.sourceId === entryId || r.targetId === entryId);
};

export const getCharacterById = (id: string): CharacterProfile | undefined => {
  return characters.find(char => char.id === id);
};

export const getAllEntries = (): MarvelEntry[] => allEntries;
export const getAllRelationships = (): Relationship[] => relationships;

export const getUpcomingEntries = (): MarvelEntry[] => {
  return allEntries.filter(entry => entry.status === 'UPCOMING' || entry.status === 'ANNOUNCED' || entry.status === 'IN_PRODUCTION');
};

export const getReleasedEntries = (): MarvelEntry[] => {
  return allEntries.filter(entry => entry.status === 'RELEASED');
};

export { movies, series, universes, relationships, characters };
