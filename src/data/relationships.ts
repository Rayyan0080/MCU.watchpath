import { Relationship, RelationshipType } from '../types';

let idCounter = 1;

function createRel(
  sourceId: string,
  targetId: string,
  type: RelationshipType,
  importance: number,
  reason: string
): Relationship {
  return {
    id: `rel-${idCounter++}`,
    sourceId,
    targetId,
    type,
    importance,
    reason,
    bidirectional: type === 'CROSSOVER' || type === 'SAME_UNIVERSE' || type === 'MULTIVERSE'
  };
}

function createChain(entryIds: string[], type: RelationshipType, importance: number, reasonTemplate: string): Relationship[] {
  const rels: Relationship[] = [];
  for (let i = 0; i < entryIds.length - 1; i++) {
    rels.push(createRel(entryIds[i], entryIds[i + 1], type, importance, reasonTemplate));
  }
  return rels;
}

export const relationships: Relationship[] = [
  // SEQUELS & DIRECT CONTINUATIONS
  ...createChain(['iron-man', 'iron-man-2', 'iron-man-3'], 'SEQUEL', 9, 'Direct sequel'),
  ...createChain(['captain-america-1', 'captain-america-2', 'captain-america-3', 'captain-america-4'], 'SEQUEL', 9, 'Direct sequel'),
  ...createChain(['thor', 'thor-2', 'thor-3', 'thor-4'], 'SEQUEL', 9, 'Direct sequel'),
  ...createChain(['avengers-1', 'avengers-2', 'avengers-3', 'avengers-4', 'avengers-5', 'avengers-6'], 'SEQUEL', 10, 'Direct sequel'),
  ...createChain(['gotg-1', 'gotg-2', 'gotg-3'], 'SEQUEL', 9, 'Direct sequel'),
  ...createChain(['ant-man-1', 'ant-man-2', 'ant-man-3'], 'SEQUEL', 9, 'Direct sequel'),
  ...createChain(['spider-man-1', 'spider-man-2', 'spider-man-3', 'spider-man-4'], 'SEQUEL', 9, 'Direct sequel'),
  ...createChain(['black-panther', 'black-panther-2'], 'SEQUEL', 9, 'Direct sequel'),
  ...createChain(['doctor-strange', 'doctor-strange-2'], 'SEQUEL', 9, 'Direct sequel'),
  ...createChain(['captain-marvel', 'the-marvels'], 'SEQUEL', 9, 'Direct sequel'),

  // FOX X-MEN SEQUELS
  ...createChain(['xmen-1', 'xmen-2', 'xmen-3'], 'SEQUEL', 9, 'Original X-Men trilogy'),
  ...createChain(['wolverine-origins', 'the-wolverine', 'logan'], 'CHARACTER_CONTINUATION', 8, 'Wolverine arc'),
  ...createChain(['first-class', 'days-of-future-past', 'apocalypse', 'dark-phoenix'], 'SEQUEL', 9, 'Prequel X-Men series'),
  ...createChain(['deadpool-1', 'deadpool-2', 'deadpool-3'], 'SEQUEL', 9, 'Deadpool series'),

  // SPIDER-MAN SEQUELS
  ...createChain(['raimi-sm-1', 'raimi-sm-2', 'raimi-sm-3'], 'SEQUEL', 10, 'Raimi Spider-Man trilogy'),
  ...createChain(['tasm-1', 'tasm-2'], 'SEQUEL', 10, 'Amazing Spider-Man duology'),
  ...createChain(['venom-1', 'venom-2', 'venom-3'], 'SEQUEL', 9, 'Venom trilogy'),

  // MCU CROSSOVERS AND REQUIRED PREREQUISITES
  createRel('iron-man', 'avengers-1', 'REQUIRED', 10, 'Introduces Iron Man'),
  createRel('captain-america-1', 'avengers-1', 'REQUIRED', 10, 'Introduces Captain America and the Tesseract'),
  createRel('thor', 'avengers-1', 'REQUIRED', 10, 'Introduces Thor and Loki'),
  createRel('incredible-hulk', 'avengers-1', 'STRONGLY_RECOMMENDED', 6, 'Introduces Bruce Banner'),
  createRel('avengers-1', 'iron-man-3', 'REQUIRED', 8, 'Explains Tony Stark\'s PTSD'),
  createRel('avengers-1', 'thor-2', 'STRONGLY_RECOMMENDED', 8, 'Loki\'s imprisonment'),
  createRel('avengers-2', 'captain-america-3', 'REQUIRED', 10, 'Sokovia Accords setup'),
  createRel('captain-america-3', 'spider-man-1', 'REQUIRED', 9, 'Introduces MCU Spider-Man'),
  createRel('captain-america-3', 'black-panther', 'REQUIRED', 8, 'Introduces T\'Challa'),
  createRel('avengers-3', 'avengers-4', 'REQUIRED', 10, 'Part 1 and Part 2 of the Infinity Saga finale'),
  createRel('thor-3', 'avengers-3', 'REQUIRED', 10, 'Direct lead-in to Infinity War'),
  createRel('captain-america-3', 'avengers-3', 'REQUIRED', 9, 'Explains Avengers separation'),
  createRel('gotg-2', 'avengers-3', 'REQUIRED', 8, 'Guardians team dynamic before Infinity War'),
  createRel('doctor-strange', 'avengers-3', 'REQUIRED', 8, 'Introduces Time Stone'),
  createRel('avengers-4', 'spider-man-2', 'REQUIRED', 10, 'Deals with the aftermath of Endgame'),
  createRel('avengers-4', 'wandavision', 'REQUIRED', 10, 'Deals with Vision\'s death'),
  createRel('avengers-4', 'falcon-winter-soldier', 'REQUIRED', 9, 'Sam Wilson gets the shield'),
  createRel('avengers-4', 'loki-s1', 'REQUIRED', 10, 'Loki escapes with the Tesseract'),
  createRel('avengers-4', 'hawkeye', 'REQUIRED', 8, 'Clint Barton\'s Ronin past'),

  // MULTIVERSE SAGA
  createRel('wandavision', 'doctor-strange-2', 'REQUIRED', 10, 'Explains Wanda\'s motivation'),
  createRel('loki-s1', 'ant-man-3', 'STRONGLY_RECOMMENDED', 9, 'Introduces Kang variants'),
  createRel('spider-man-3', 'doctor-strange-2', 'OPTIONAL_CONTEXT', 7, 'Multiverse breaking open'),
  createRel('ms-marvel', 'the-marvels', 'REQUIRED', 10, 'Introduces Kamala Khan'),
  createRel('wandavision', 'the-marvels', 'REQUIRED', 9, 'Introduces Monica Rambeau\'s powers'),
  createRel('captain-marvel', 'the-marvels', 'REQUIRED', 10, 'Carol Danvers\' backstory'),
  createRel('wandavision', 'agatha-all-along', 'REQUIRED', 10, 'Direct continuation for Agatha'),
  createRel('loki-s1', 'loki-s2', 'REQUIRED', 10, 'Direct sequel'),
  createRel('loki-s2', 'deadpool-3', 'STRONGLY_RECOMMENDED', 8, 'Explains TVA mechanics'),
  createRel('secret-invasion', 'the-marvels', 'OPTIONAL_CONTEXT', 6, 'Nick Fury and Skrulls'),
  createRel('black-widow', 'hawkeye', 'REQUIRED', 8, 'Yelena Belova introduction and motivation'),
  createRel('hawkeye', 'echo', 'REQUIRED', 9, 'Introduces Maya Lopez'),
  createRel('echo', 'daredevil-born-again', 'STRONGLY_RECOMMENDED', 8, 'Kingpin setup'),
  createRel('falcon-winter-soldier', 'captain-america-4', 'REQUIRED', 10, 'Sam Wilson as Captain America'),
  createRel('black-widow', 'thunderbolts', 'REQUIRED', 9, 'Yelena, Red Guardian, Taskmaster'),
  createRel('falcon-winter-soldier', 'thunderbolts', 'REQUIRED', 8, 'John Walker and Val'),

  // SPIDER-MAN MULTIVERSE CONNECTIONS
  createRel('raimi-sm-1', 'spider-man-3', 'REQUIRED', 10, 'Introduces Tobey Maguire Spider-Man and Norman Osborn'),
  createRel('raimi-sm-2', 'spider-man-3', 'REQUIRED', 10, 'Introduces Doc Ock'),
  createRel('raimi-sm-3', 'spider-man-3', 'REQUIRED', 9, 'Introduces Sandman'),
  createRel('tasm-1', 'spider-man-3', 'REQUIRED', 10, 'Introduces Andrew Garfield Spider-Man and Lizard'),
  createRel('tasm-2', 'spider-man-3', 'REQUIRED', 10, 'Introduces Electro'),
  createRel('venom-2', 'spider-man-3', 'OPTIONAL_CONTEXT', 6, 'Post-credits scene crossover'),
  createRel('spider-man-3', 'venom-3', 'OPTIONAL_CONTEXT', 6, 'Symbiote piece left behind'),

  // DEADPOOL & WOLVERINE CONNECTIONS
  createRel('logan', 'deadpool-3', 'REQUIRED', 10, 'Wolverine\'s backstory and grave'),
  createRel('xmen-1', 'deadpool-3', 'STRONGLY_RECOMMENDED', 8, 'Wolverine setup'),
  createRel('xmen-2', 'deadpool-3', 'STRONGLY_RECOMMENDED', 8, 'Wolverine setup'),
  createRel('days-of-future-past', 'deadpool-3', 'OPTIONAL_CONTEXT', 7, 'Timeline context'),
  createRel('daredevil-2003', 'deadpool-3', 'OPTIONAL_CONTEXT', 5, 'Elektra variant'),
  createRel('blade-1', 'deadpool-3', 'OPTIONAL_CONTEXT', 6, 'Blade variant'),
  createRel('ff-2005', 'deadpool-3', 'OPTIONAL_CONTEXT', 6, 'Human Torch variant'),

  // MARVEL TELEVISION TO MCU CONNECTIONS
  createRel('daredevil-tv', 'spider-man-3', 'STRONGLY_RECOMMENDED', 8, 'Matt Murdock introduction'),
  createRel('daredevil-tv', 'she-hulk', 'STRONGLY_RECOMMENDED', 7, 'Matt Murdock appearance'),
  createRel('daredevil-tv', 'echo', 'REQUIRED', 9, 'Kingpin and Daredevil history'),
  createRel('daredevil-tv', 'daredevil-born-again', 'REQUIRED', 10, 'Direct continuation of the characters'),
  createRel('the-punisher', 'daredevil-born-again', 'STRONGLY_RECOMMENDED', 8, 'Frank Castle return'),

  // DEFENDERS SAGA INTERCONNECTIONS
  createRel('daredevil-tv', 'the-defenders', 'REQUIRED', 10, 'Daredevil lead-in'),
  createRel('jessica-jones', 'the-defenders', 'REQUIRED', 10, 'Jessica Jones lead-in'),
  createRel('luke-cage', 'the-defenders', 'REQUIRED', 10, 'Luke Cage lead-in'),
  createRel('iron-fist', 'the-defenders', 'REQUIRED', 10, 'Iron Fist lead-in'),
  createRel('daredevil-tv', 'the-punisher', 'REQUIRED', 9, 'Introduces Frank Castle'),
  createRel('jessica-jones', 'luke-cage', 'REQUIRED', 8, 'Introduces Luke Cage'),

  // AGENTS OF SHIELD
  createRel('avengers-1', 'agents-of-shield', 'REQUIRED', 9, 'Coulson\'s death and revival'),
  createRel('captain-america-2', 'agents-of-shield', 'REQUIRED', 10, 'Hydra takeover (Season 1)'),
  createRel('avengers-2', 'agents-of-shield', 'OPTIONAL_CONTEXT', 7, 'Theta Protocol (Season 2)')
];
