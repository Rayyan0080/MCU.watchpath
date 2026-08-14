// Status types
export type ProjectStatus = 'RELEASED' | 'UPCOMING' | 'ANNOUNCED' | 'IN_PRODUCTION' | 'DELAYED' | 'CANCELLED';

// Entry types
export type EntryType = 'MOVIE' | 'TV_SERIES' | 'SPECIAL' | 'ANIMATED' | 'SHORT_FILM';

// Universe types
export type UniverseId = 'mcu' | 'fox-xmen' | 'raimi-spiderman' | 'amazing-spiderman' | 'sony-spiderman' | 'other-marvel' | 'multiverse' | 'marvel-television';

// Relationship types
export type RelationshipType = 
  | 'REQUIRED' | 'STRONGLY_RECOMMENDED' | 'OPTIONAL_CONTEXT'
  | 'SEQUEL' | 'PREQUEL' | 'CHARACTER_CONTINUATION'
  | 'SAME_UNIVERSE' | 'MULTIVERSE' | 'CROSSOVER'
  | 'REFERENCES' | 'INTRODUCES_CHARACTER' | 'EXPLAINS_EVENT' | 'CALLBACK';

// Spoiler level
export type SpoilerLevel = 'NONE' | 'LIGHT' | 'FULL';

// MCU Phase
export type MCUPhase = 1 | 2 | 3 | 4 | 5 | 6 | null;

export interface CastMember {
  actor: string;
  character: string;
  note?: string;
}

export interface Source {
  name: string;
  url?: string;
  date?: string;
}

export interface ReleaseHistoryEntry {
  date: string;
  type: 'ANNOUNCED' | 'DELAYED' | 'MOVED' | 'RELEASED' | 'CANCELLED';
  note?: string;
}

export interface MarvelEntry {
  id: string;
  title: string;
  aliases?: string[];
  type: EntryType;
  status: ProjectStatus;
  releaseDate: string | null;
  announcementDate?: string | null;
  universeId: UniverseId;
  phase?: MCUPhase;
  description: Record<SpoilerLevel, string>;
  characters: string[];
  cast: CastMember[];
  director?: string | string[];
  writers?: string[];
  relationships: string[]; // IDs to Relationship objects
  sources: Source[];
  timelinePosition?: number;
  chronologicalPosition?: number;
  productionStatus?: string;
  releaseHistory?: ReleaseHistoryEntry[];
  posterUrl?: string;
  connectionCount?: number;
}

export interface Relationship {
  id: string;
  sourceId: string;
  targetId: string;
  type: RelationshipType;
  importance: number; // 1-10
  reason: string;
  sources?: Source[];
  bidirectional?: boolean;
}

export interface Universe {
  id: UniverseId;
  name: string;
  description: string;
  color: string;
  entries: string[]; // entry IDs
}

export interface CharacterProfile {
  id: string;
  name: string;
  aliases?: string[];
  appearances: string[]; // entry IDs
  universes: UniverseId[];
  actor?: string | string[];
}

export interface WatchPathResult {
  target: MarvelEntry;
  required: MarvelEntry[];
  recommended: MarvelEntry[];
  optional: MarvelEntry[];
  allConnected: MarvelEntry[];
  rootNodes: MarvelEntry[];
}

export interface FilterState {
  universes: UniverseId[];
  types: EntryType[];
  statuses: ProjectStatus[];
  relationshipTypes: RelationshipType[];
  searchQuery: string;
}

export interface UpdateReport {
  date: string;
  newProjects: { title: string; status: ProjectStatus; source: string }[];
  changedProjects: { title: string; change: string; previousValue: string; newValue: string; source: string }[];
  releasedProjects: { title: string; releaseDate: string }[];
  delayedProjects: { title: string; previousDate: string; newDate: string }[];
  cancelledProjects: { title: string }[];
}
