import { create } from 'zustand';
import type { SpoilerLevel, UniverseId, EntryType, ProjectStatus, RelationshipType } from '@/types';

interface FilterState {
  universes: UniverseId[];
  types: EntryType[];
  statuses: ProjectStatus[];
  relationshipTypes: RelationshipType[];
}

interface AppState {
  spoilerLevel: SpoilerLevel;
  setSpoilerLevel: (level: SpoilerLevel) => void;
  
  activeFilters: FilterState;
  toggleUniverseFilter: (id: UniverseId) => void;
  toggleTypeFilter: (type: EntryType) => void;
  toggleStatusFilter: (status: ProjectStatus) => void;
  toggleRelationshipFilter: (type: RelationshipType) => void;
  clearFilters: () => void;
  
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

const initialFilters: FilterState = {
  universes: [],
  types: [],
  statuses: [],
  relationshipTypes: [],
};

export const useStore = create<AppState>((set) => ({
  spoilerLevel: 'NONE',
  setSpoilerLevel: (level) => set({ spoilerLevel: level }),
  
  activeFilters: { ...initialFilters },
  
  toggleUniverseFilter: (id) => set((state) => ({
    activeFilters: {
      ...state.activeFilters,
      universes: state.activeFilters.universes.includes(id)
        ? state.activeFilters.universes.filter((u) => u !== id)
        : [...state.activeFilters.universes, id],
    }
  })),
  
  toggleTypeFilter: (type) => set((state) => ({
    activeFilters: {
      ...state.activeFilters,
      types: state.activeFilters.types.includes(type)
        ? state.activeFilters.types.filter((t) => t !== type)
        : [...state.activeFilters.types, type],
    }
  })),
  
  toggleStatusFilter: (status) => set((state) => ({
    activeFilters: {
      ...state.activeFilters,
      statuses: state.activeFilters.statuses.includes(status)
        ? state.activeFilters.statuses.filter((s) => s !== status)
        : [...state.activeFilters.statuses, status],
    }
  })),
  
  toggleRelationshipFilter: (type) => set((state) => ({
    activeFilters: {
      ...state.activeFilters,
      relationshipTypes: state.activeFilters.relationshipTypes.includes(type)
        ? state.activeFilters.relationshipTypes.filter((t) => t !== type)
        : [...state.activeFilters.relationshipTypes, type],
    }
  })),
  
  clearFilters: () => set({ activeFilters: { ...initialFilters }, searchQuery: '' }),
  
  searchQuery: '',
  setSearchQuery: (query) => set({ searchQuery: query }),
}));
