import { CharacterProfile } from '../types';

export const characters: CharacterProfile[] = [
  {
    id: 'char-tony-stark',
    name: 'Tony Stark',
    aliases: ['Iron Man'],
    appearances: ['iron-man', 'iron-man-2', 'avengers-1', 'iron-man-3', 'avengers-2', 'captain-america-3', 'spider-man-1', 'avengers-3', 'avengers-4'],
    universes: ['mcu'],
    actor: 'Robert Downey Jr.'
  },
  {
    id: 'char-steve-rogers',
    name: 'Steve Rogers',
    aliases: ['Captain America', 'Nomad'],
    appearances: ['captain-america-1', 'avengers-1', 'captain-america-2', 'avengers-2', 'captain-america-3', 'avengers-3', 'avengers-4'],
    universes: ['mcu'],
    actor: 'Chris Evans'
  },
  {
    id: 'char-thor',
    name: 'Thor Odinson',
    aliases: ['God of Thunder'],
    appearances: ['thor', 'avengers-1', 'thor-2', 'avengers-2', 'thor-3', 'avengers-3', 'avengers-4', 'thor-4'],
    universes: ['mcu'],
    actor: 'Chris Hemsworth'
  },
  {
    id: 'char-bruce-banner',
    name: 'Bruce Banner',
    aliases: ['Hulk', 'Smart Hulk'],
    appearances: ['incredible-hulk', 'avengers-1', 'avengers-2', 'thor-3', 'avengers-3', 'avengers-4', 'she-hulk'],
    universes: ['mcu'],
    actor: ['Edward Norton', 'Mark Ruffalo']
  },
  {
    id: 'char-natasha-romanoff',
    name: 'Natasha Romanoff',
    aliases: ['Black Widow'],
    appearances: ['iron-man-2', 'avengers-1', 'captain-america-2', 'avengers-2', 'captain-america-3', 'avengers-3', 'avengers-4', 'black-widow'],
    universes: ['mcu'],
    actor: 'Scarlett Johansson'
  },
  {
    id: 'char-clint-barton',
    name: 'Clint Barton',
    aliases: ['Hawkeye', 'Ronin'],
    appearances: ['thor', 'avengers-1', 'avengers-2', 'captain-america-3', 'avengers-4', 'hawkeye'],
    universes: ['mcu'],
    actor: 'Jeremy Renner'
  },
  {
    id: 'char-peter-parker-mcu',
    name: 'Peter Parker',
    aliases: ['Spider-Man'],
    appearances: ['captain-america-3', 'spider-man-1', 'avengers-3', 'avengers-4', 'spider-man-2', 'spider-man-3'],
    universes: ['mcu'],
    actor: 'Tom Holland'
  },
  {
    id: 'char-peter-parker-raimi',
    name: 'Peter Parker',
    aliases: ['Spider-Man', 'Peter #2'],
    appearances: ['raimi-sm-1', 'raimi-sm-2', 'raimi-sm-3', 'spider-man-3'],
    universes: ['raimi-spiderman', 'mcu'],
    actor: 'Tobey Maguire'
  },
  {
    id: 'char-peter-parker-tasm',
    name: 'Peter Parker',
    aliases: ['Spider-Man', 'Peter #3'],
    appearances: ['tasm-1', 'tasm-2', 'spider-man-3'],
    universes: ['amazing-spiderman', 'mcu'],
    actor: 'Andrew Garfield'
  },
  {
    id: 'char-wanda-maximoff',
    name: 'Wanda Maximoff',
    aliases: ['Scarlet Witch'],
    appearances: ['avengers-2', 'captain-america-3', 'avengers-3', 'avengers-4', 'wandavision', 'doctor-strange-2'],
    universes: ['mcu'],
    actor: 'Elizabeth Olsen'
  },
  {
    id: 'char-logan',
    name: 'Logan',
    aliases: ['Wolverine', 'James Howlett'],
    appearances: ['xmen-1', 'xmen-2', 'xmen-3', 'wolverine-origins', 'first-class', 'the-wolverine', 'days-of-future-past', 'apocalypse', 'logan', 'deadpool-3'],
    universes: ['fox-xmen', 'mcu'],
    actor: 'Hugh Jackman'
  },
  {
    id: 'char-wade-wilson',
    name: 'Wade Wilson',
    aliases: ['Deadpool', 'Merc with a Mouth'],
    appearances: ['wolverine-origins', 'deadpool-1', 'deadpool-2', 'deadpool-3'],
    universes: ['fox-xmen', 'mcu'],
    actor: 'Ryan Reynolds'
  },
  {
    id: 'char-matt-murdock',
    name: 'Matt Murdock',
    aliases: ['Daredevil', 'The Devil of Hell\'s Kitchen'],
    appearances: ['daredevil-tv', 'the-defenders', 'spider-man-3', 'she-hulk', 'echo', 'daredevil-born-again'],
    universes: ['marvel-television', 'mcu'],
    actor: 'Charlie Cox'
  },
  {
    id: 'char-wilson-fisk',
    name: 'Wilson Fisk',
    aliases: ['Kingpin'],
    appearances: ['daredevil-tv', 'hawkeye', 'echo', 'daredevil-born-again'],
    universes: ['marvel-television', 'mcu'],
    actor: 'Vincent D\'Onofrio'
  }
];
