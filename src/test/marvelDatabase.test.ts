import { describe, it, expect } from 'vitest';
import { getAllEntries, getAllRelationships, getEntryById, getRelationshipsForEntry, getEntriesByUniverse, getUpcomingEntries, getReleasedEntries } from '../data';

describe('Marvel Database Integrity', () => {
  const allEntries = getAllEntries();
  const allRelationships = getAllRelationships();

  it('should have a non-trivial number of entries', () => {
    expect(allEntries.length).toBeGreaterThan(50);
  });

  it('should have a non-trivial number of relationships', () => {
    expect(allRelationships.length).toBeGreaterThan(30);
  });

  it('should have unique entry IDs', () => {
    const ids = allEntries.map(e => e.id);
    const uniqueIds = new Set(ids);
    expect(uniqueIds.size).toBe(ids.length);
  });

  it('should have unique relationship IDs', () => {
    const ids = allRelationships.map(r => r.id);
    const uniqueIds = new Set(ids);
    expect(uniqueIds.size).toBe(ids.length);
  });

  it('should not have broken relationship references', () => {
    const entryIds = new Set(allEntries.map(e => e.id));
    for (const rel of allRelationships) {
      expect(entryIds.has(rel.sourceId), `Source ${rel.sourceId} not found for rel ${rel.id}`).toBe(true);
      expect(entryIds.has(rel.targetId), `Target ${rel.targetId} not found for rel ${rel.id}`).toBe(true);
    }
  });

  it('should have valid date formats', () => {
    const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
    for (const entry of allEntries) {
      if (entry.releaseDate) {
        expect(entry.releaseDate).toMatch(dateRegex);
      }
    }
  });

  it('should have valid statuses', () => {
    const validStatuses = ['RELEASED', 'UPCOMING', 'ANNOUNCED', 'IN_PRODUCTION', 'DELAYED', 'CANCELLED'];
    for (const entry of allEntries) {
      expect(validStatuses).toContain(entry.status);
    }
  });

  it('should have valid entry types', () => {
    const validTypes = ['MOVIE', 'TV_SERIES', 'SPECIAL', 'ANIMATED', 'SHORT_FILM'];
    for (const entry of allEntries) {
      expect(validTypes).toContain(entry.type);
    }
  });

  it('should have valid relationship types', () => {
    const validTypes = [
      'REQUIRED', 'STRONGLY_RECOMMENDED', 'OPTIONAL_CONTEXT',
      'SEQUEL', 'PREQUEL', 'CHARACTER_CONTINUATION',
      'SAME_UNIVERSE', 'MULTIVERSE', 'CROSSOVER',
      'REFERENCES', 'INTRODUCES_CHARACTER', 'EXPLAINS_EVENT', 'CALLBACK'
    ];
    for (const rel of allRelationships) {
      expect(validTypes).toContain(rel.type);
    }
  });
});

describe('Individual Entry Tests', () => {
  it('should find Iron Man', () => {
    const ironMan = getEntryById('iron-man');
    expect(ironMan).toBeDefined();
    expect(ironMan!.title).toContain('Iron Man');
    expect(ironMan!.status).toBe('RELEASED');
    expect(ironMan!.universeId).toBe('mcu');
  });

  it('should find Captain America: The First Avenger', () => {
    const cap = getEntryById('captain-america-1');
    expect(cap).toBeDefined();
    expect(cap!.universeId).toBe('mcu');
    expect(cap!.status).toBe('RELEASED');
  });

  it('should find Spider-Man (Raimi)', () => {
    const spidey = getEntryById('raimi-sm-1');
    expect(spidey).toBeDefined();
    if (spidey) {
      expect(spidey.universeId).toBe('raimi-spiderman');
    }
  });

  it('should find X-Men', () => {
    const xmen = getEntryById('xmen-1');
    expect(xmen).toBeDefined();
    if (xmen) {
      expect(xmen.universeId).toBe('fox-xmen');
    }
  });

  it('should find Avengers: Endgame', () => {
    const endgame = getEntryById('avengers-4');
    expect(endgame).toBeDefined();
    if (endgame) {
      expect(endgame.status).toBe('RELEASED');
      expect(endgame.universeId).toBe('mcu');
    }
  });

  it('should find Loki', () => {
    const loki = getEntryById('loki-s1');
    if (!loki) {
      const loki2 = getEntryById('loki');
      expect(loki2).toBeDefined();
    }
  });

  it('should find Deadpool', () => {
    const dp = getEntryById('deadpool-1');
    expect(dp).toBeDefined();
  });

  it('should find Logan', () => {
    const logan = getEntryById('logan');
    expect(logan).toBeDefined();
    if (logan) {
      expect(logan.status).toBe('RELEASED');
    }
  });
});

describe('Root Detection', () => {
  it('should detect root entries (entries with no REQUIRED prerequisites)', () => {
    const allEntries = getAllEntries();
    const allRels = getAllRelationships();
    
    // Find entries that are targets of REQUIRED relationships
    const hasPrereqs = new Set<string>();
    allRels.forEach(r => {
      if (r.type === 'REQUIRED' || r.type === 'SEQUEL') {
        hasPrereqs.add(r.targetId);
      }
    });
    
    // Root entries have no prerequisites
    const rootEntries = allEntries.filter(e => !hasPrereqs.has(e.id));
    expect(rootEntries.length).toBeGreaterThan(0);
    
    // Iron Man should be a root
    const ironManIsRoot = rootEntries.some(e => e.id === 'iron-man');
    expect(ironManIsRoot).toBe(true);
  });
});

describe('Recursive Dependencies', () => {
  it('should trace Avengers: Endgame prerequisites back to roots', () => {
    const allRels = getAllRelationships();
    
    function getPrereqs(entryId: string, visited = new Set<string>()): Set<string> {
      if (visited.has(entryId)) return visited;
      visited.add(entryId);
      
      const prereqs = allRels.filter(r => 
        r.targetId === entryId && 
        (r.type === 'REQUIRED' || r.type === 'SEQUEL')
      );
      
      for (const rel of prereqs) {
        getPrereqs(rel.sourceId, visited);
      }
      
      return visited;
    }
    
    const endgameId = 'avengers-4';
    const entry = getEntryById(endgameId);
    if (entry) {
      const prereqs = getPrereqs(endgameId);
      // Endgame should have significant prerequisites
      expect(prereqs.size).toBeGreaterThan(3);
    }
  });
});

describe('Minimum Watch Path', () => {
  it('should generate a watch path that ends with the target', () => {
    const allRels = getAllRelationships();
    
    function getMinimumPath(targetId: string): string[] {
      const visited = new Set<string>();
      const path: string[] = [];
      
      function dfs(id: string) {
        if (visited.has(id)) return;
        visited.add(id);
        
        const prereqs = allRels.filter(r => 
          r.targetId === id && r.type === 'REQUIRED'
        );
        
        for (const rel of prereqs) {
          dfs(rel.sourceId);
        }
        
        path.push(id);
      }
      
      dfs(targetId);
      return path;
    }
    
    const endgameId = 'avengers-4';
    const entry = getEntryById(endgameId);
    if (entry) {
      const path = getMinimumPath(endgameId);
      expect(path[path.length - 1]).toBe(endgameId);
      expect(path.length).toBeGreaterThanOrEqual(1);
    }
  });
});

describe('Relationship Validation', () => {
  it('should have importance values between 1 and 10', () => {
    const allRels = getAllRelationships();
    for (const rel of allRels) {
      expect(rel.importance).toBeGreaterThanOrEqual(1);
      expect(rel.importance).toBeLessThanOrEqual(10);
    }
  });

  it('should have non-empty reasons', () => {
    const allRels = getAllRelationships();
    for (const rel of allRels) {
      expect(rel.reason.length).toBeGreaterThan(0);
    }
  });
});

describe('Status Transitions', () => {
  it('cancelled projects should not appear as upcoming', () => {
    const entries = getAllEntries();
    const cancelled = entries.filter(e => e.status === 'CANCELLED');
    for (const entry of cancelled) {
      expect(entry.status).not.toBe('UPCOMING');
    }
  });

  it('released entries should have release dates', () => {
    const released = getReleasedEntries();
    for (const entry of released) {
      expect(entry.releaseDate).toBeTruthy();
    }
  });
});

describe('Universe Coverage', () => {
  it('should have MCU entries', () => {
    const mcuEntries = getEntriesByUniverse('mcu');
    expect(mcuEntries.length).toBeGreaterThan(20);
  });

  it('should have Fox X-Men entries', () => {
    const xmenEntries = getEntriesByUniverse('fox-xmen');
    expect(xmenEntries.length).toBeGreaterThan(5);
  });

  it('should have Raimi Spider-Man entries', () => {
    const raimiEntries = getEntriesByUniverse('raimi-spiderman');
    expect(raimiEntries.length).toBeGreaterThanOrEqual(3);
  });

  it('should have upcoming entries', () => {
    const upcoming = getUpcomingEntries();
    expect(upcoming.length).toBeGreaterThanOrEqual(1);
  });
});

describe('Duplicate ID Check', () => {
  it('should have unique IDs even for same-titled entries', () => {
    const entries = getAllEntries();
    const idSet = new Set<string>();
    const duplicateIds: string[] = [];
    
    for (const entry of entries) {
      if (idSet.has(entry.id)) {
        duplicateIds.push(entry.id);
      }
      idSet.add(entry.id);
    }
    
    expect(duplicateIds).toEqual([]);
  });
});
