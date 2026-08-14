import { MarvelEntry, UniverseId, MCUPhase, ProjectStatus, EntryType } from '../types';

const createSeries = (
  id: string,
  title: string,
  releaseDate: string | null,
  universeId: UniverseId,
  phase: MCUPhase,
  status: ProjectStatus,
  type: EntryType,
  characters: string[],
  desc?: string
): MarvelEntry => ({
  id,
  title,
  type,
  status,
  releaseDate,
  universeId,
  phase,
  description: {
    NONE: desc || `${title} is a ${universeId === 'mcu' ? 'Marvel Studios' : 'Marvel'} ${type === 'TV_SERIES' ? 'series' : 'animated series'}${releaseDate ? ` from ${releaseDate.substring(0, 4)}` : ''}.`,
    LIGHT: desc || `${title} follows ${characters.slice(0, 3).join(', ')}${characters.length > 3 ? ' and more' : ''}.`,
    FULL: desc || `Full synopsis for ${title}.`
  },
  characters,
  cast: [],
  relationships: [],
  sources: []
});

export const series: MarvelEntry[] = [
  // MCU Disney+ Series
  createSeries('wandavision', 'WandaVision', '2021-01-15', 'mcu', 4, 'RELEASED', 'TV_SERIES', ['Wanda Maximoff', 'Vision', 'Agatha Harkness', 'Monica Rambeau']),
  createSeries('falcon-winter-soldier', 'The Falcon and the Winter Soldier', '2021-03-19', 'mcu', 4, 'RELEASED', 'TV_SERIES', ['Sam Wilson', 'Bucky Barnes', 'John Walker', 'Zemo']),
  createSeries('loki-s1', 'Loki (Season 1)', '2021-06-09', 'mcu', 4, 'RELEASED', 'TV_SERIES', ['Loki', 'Sylvie', 'Mobius M. Mobius', 'He Who Remains']),
  createSeries('what-if-s1', 'What If...? (Season 1)', '2021-08-11', 'mcu', 4, 'RELEASED', 'ANIMATED', ['The Watcher', 'Captain Carter', 'Doctor Strange Supreme']),
  createSeries('hawkeye', 'Hawkeye', '2021-11-24', 'mcu', 4, 'RELEASED', 'TV_SERIES', ['Clint Barton', 'Kate Bishop', 'Yelena Belova', 'Wilson Fisk']),
  createSeries('moon-knight', 'Moon Knight', '2022-03-30', 'mcu', 4, 'RELEASED', 'TV_SERIES', ['Marc Spector', 'Steven Grant', 'Arthur Harrow']),
  createSeries('ms-marvel', 'Ms. Marvel', '2022-06-08', 'mcu', 4, 'RELEASED', 'TV_SERIES', ['Kamala Khan', 'Bruno Carrelli', 'Kamran']),
  createSeries('she-hulk', 'She-Hulk: Attorney at Law', '2022-08-18', 'mcu', 4, 'RELEASED', 'TV_SERIES', ['Jennifer Walters', 'Bruce Banner', 'Emil Blonsky', 'Matt Murdock']),
  createSeries('secret-invasion', 'Secret Invasion', '2023-06-21', 'mcu', 5, 'RELEASED', 'TV_SERIES', ['Nick Fury', 'Talos', 'Gravik', 'G\'iah']),
  createSeries('loki-s2', 'Loki (Season 2)', '2023-10-05', 'mcu', 5, 'RELEASED', 'TV_SERIES', ['Loki', 'Mobius M. Mobius', 'Sylvie', 'Victor Timely', 'O.B.']),
  createSeries('what-if-s2', 'What If...? (Season 2)', '2023-12-22', 'mcu', 5, 'RELEASED', 'ANIMATED', ['The Watcher', 'Captain Carter', 'Kahhori']),
  createSeries('echo', 'Echo', '2024-01-09', 'mcu', 5, 'RELEASED', 'TV_SERIES', ['Maya Lopez', 'Wilson Fisk', 'Matt Murdock']),
  createSeries('agatha-all-along', 'Agatha All Along', '2024-09-18', 'mcu', 5, 'RELEASED', 'TV_SERIES', ['Agatha Harkness', 'Billy Maximoff', 'Rio Vidal']),
  createSeries('what-if-s3', 'What If...? (Season 3)', '2024-12-22', 'mcu', 5, 'RELEASED', 'ANIMATED', ['The Watcher'],
    'The final season of the animated anthology series explores more alternate realities across the multiverse.'),
  createSeries('daredevil-born-again', 'Daredevil: Born Again', '2025-03-04', 'mcu', 5, 'RELEASED', 'TV_SERIES', ['Matt Murdock', 'Wilson Fisk', 'Frank Castle'],
    'Matt Murdock returns to his fight for justice in New York City while Wilson Fisk rises to political power.'),
  createSeries('ironheart', 'Ironheart', '2025-06-24', 'mcu', 5, 'RELEASED', 'TV_SERIES', ['Riri Williams', 'The Hood'],
    'MIT genius Riri Williams builds her own advanced suit of armor and confronts a magical underworld threat.'),
  createSeries('eyes-of-wakanda', 'Eyes of Wakanda', '2025-08-06', 'mcu', 5, 'RELEASED', 'ANIMATED', ['Various Wakandan Warriors'],
    'An animated anthology exploring the history of Wakanda\'s secret warriors across different time periods.'),
  createSeries('marvel-zombies', 'Marvel Zombies', '2025-10-03', 'mcu', 5, 'RELEASED', 'ANIMATED', ['Kamala Khan', 'Yelena Belova'],
    'A darker animated series following survivors in a universe overrun by zombie versions of Marvel heroes.'),
  createSeries('wonder-man', 'Wonder Man', '2025-12-15', 'mcu', 5, 'RELEASED', 'TV_SERIES', ['Simon Williams', 'Trevor Slattery'],
    'Actor and stuntman Simon Williams navigates Hollywood while discovering his superhuman abilities.'),

  // Marvel Television
  createSeries('agents-of-shield', 'Agents of S.H.I.E.L.D.', '2013-09-24', 'marvel-television', null, 'RELEASED', 'TV_SERIES', ['Phil Coulson', 'Melinda May', 'Daisy Johnson', 'Leo Fitz', 'Jemma Simmons']),
  createSeries('agent-carter', 'Agent Carter', '2015-01-06', 'marvel-television', null, 'RELEASED', 'TV_SERIES', ['Peggy Carter', 'Edwin Jarvis', 'Howard Stark']),
  createSeries('daredevil-tv', 'Daredevil', '2015-04-10', 'marvel-television', null, 'RELEASED', 'TV_SERIES', ['Matt Murdock', 'Foggy Nelson', 'Karen Page', 'Wilson Fisk', 'Frank Castle']),
  createSeries('jessica-jones', 'Jessica Jones', '2015-11-20', 'marvel-television', null, 'RELEASED', 'TV_SERIES', ['Jessica Jones', 'Trish Walker', 'Kilgrave']),
  createSeries('luke-cage', 'Luke Cage', '2016-09-30', 'marvel-television', null, 'RELEASED', 'TV_SERIES', ['Luke Cage', 'Misty Knight', 'Cottonmouth']),
  createSeries('iron-fist', 'Iron Fist', '2017-03-17', 'marvel-television', null, 'RELEASED', 'TV_SERIES', ['Danny Rand', 'Colleen Wing', 'Ward Meachum']),
  createSeries('the-defenders', 'The Defenders', '2017-08-18', 'marvel-television', null, 'RELEASED', 'TV_SERIES', ['Matt Murdock', 'Jessica Jones', 'Luke Cage', 'Danny Rand', 'Elektra']),
  createSeries('the-punisher', 'The Punisher', '2017-11-17', 'marvel-television', null, 'RELEASED', 'TV_SERIES', ['Frank Castle', 'Micro', 'Billy Russo']),
  createSeries('inhumans', 'Inhumans', '2017-09-29', 'marvel-television', null, 'RELEASED', 'TV_SERIES', ['Black Bolt', 'Medusa', 'Maximus']),
  createSeries('runaways', 'Runaways', '2017-11-21', 'marvel-television', null, 'RELEASED', 'TV_SERIES', ['Alex Wilder', 'Nico Minoru', 'Karolina Dean']),
  createSeries('cloak-and-dagger', 'Cloak & Dagger', '2018-06-07', 'marvel-television', null, 'RELEASED', 'TV_SERIES', ['Tandy Bowen', 'Tyrone Johnson']),
  createSeries('helstrom', 'Helstrom', '2020-10-16', 'marvel-television', null, 'RELEASED', 'TV_SERIES', ['Daimon Helstrom', 'Ana Helstrom']),
];
