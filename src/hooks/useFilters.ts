import { create } from 'zustand';
import { FilterState, UniverseId, EntryType, ProjectStatus, RelationshipType, MarvelEntry } from '@/types';

interface FiltersStore extends FilterState {
  toggleUniverse: (universeId: UniverseId) => void;
  toggleType: (type: EntryType) => void;
  toggleStatus: (status: ProjectStatus) => void;
  toggleRelationshipType: (relType: RelationshipType) => void;
  setSearchQuery: (query: string) => void;
  clearFilters: () => void;
  matchesFilters: (entry: MarvelEntry) => boolean;
}

const initialState = {
  universes: [] as UniverseId[],
  types: [] as EntryType[],
  statuses: [] as ProjectStatus[],
  relationshipTypes: [] as RelationshipType[],
  searchQuery: '',
};

export const useFilters = create<FiltersStore>((set, get) => ({
  ...initialState,

  toggleUniverse: (universeId) => set((state) => ({
    universes: state.universes.includes(universeId)
      ? state.universes.filter(id => id !== universeId)
      : [...state.universes, universeId]
  })),

  toggleType: (type) => set((state) => ({
    types: state.types.includes(type)
      ? state.types.filter(t => t !== type)
      : [...state.types, type]
  })),

  toggleStatus: (status) => set((state) => ({
    statuses: state.statuses.includes(status)
      ? state.statuses.filter(s => s !== status)
      : [...state.statuses, status]
  })),

  toggleRelationshipType: (relType) => set((state) => ({
    relationshipTypes: state.relationshipTypes.includes(relType)
      ? state.relationshipTypes.filter(rt => rt !== relType)
      : [...state.relationshipTypes, relType]
  })),

  setSearchQuery: (query) => set({ searchQuery: query }),

  clearFilters: () => set(initialState),

  matchesFilters: (entry: MarvelEntry) => {
    const { universes, types, statuses } = get();
    
    if (universes.length > 0 && !universes.includes(entry.universeId)) {
      return false;
    }
    
    if (types.length > 0 && !types.includes(entry.type)) {
      return false;
    }
    
    if (statuses.length > 0 && !statuses.includes(entry.status)) {
      return false;
    }
    
    return true;
  }
}));
