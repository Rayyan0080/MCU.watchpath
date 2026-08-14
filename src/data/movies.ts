import { MarvelEntry, UniverseId, MCUPhase, ProjectStatus, CastMember } from '../types';

const createMovie = (
  id: string,
  title: string,
  releaseDate: string | null,
  universeId: UniverseId,
  phase: MCUPhase,
  status: ProjectStatus,
  characters: string[],
  director: string,
  desc?: string,
  castList?: CastMember[]
): MarvelEntry => ({
  id,
  title,
  type: 'MOVIE',
  status,
  releaseDate,
  universeId,
  phase,
  description: {
    NONE: desc || `${title} is a ${universeId === 'mcu' ? 'Marvel Cinematic Universe' : 'Marvel'} film${releaseDate ? ` released in ${releaseDate.substring(0, 4)}` : ''}.`,
    LIGHT: desc || `${title} follows the story of ${characters.slice(0, 3).join(', ')}${characters.length > 3 ? ' and more' : ''}.`,
    FULL: desc || `Full synopsis for ${title}.`
  },
  characters,
  cast: castList || [],
  director,
  relationships: [],
  sources: []
});

export const movies: MarvelEntry[] = [
  // MCU Phase 1
  createMovie('iron-man', 'Iron Man', '2008-05-02', 'mcu', 1, 'RELEASED', ['Tony Stark', 'Pepper Potts', 'Obadiah Stane', 'Nick Fury'], 'Jon Favreau',
    'Billionaire weapons manufacturer Tony Stark is captured by terrorists and builds a high-tech suit of armor to escape, then decides to use his technology to protect the world.',
    [{ actor: 'Robert Downey Jr.', character: 'Tony Stark / Iron Man' }, { actor: 'Gwyneth Paltrow', character: 'Pepper Potts' }, { actor: 'Jeff Bridges', character: 'Obadiah Stane' }, { actor: 'Terrence Howard', character: 'James Rhodes' }, { actor: 'Samuel L. Jackson', character: 'Nick Fury' }]),
  createMovie('incredible-hulk', 'The Incredible Hulk', '2008-06-13', 'mcu', 1, 'RELEASED', ['Bruce Banner', 'Betty Ross', 'Emil Blonsky'], 'Louis Leterrier',
    'Bruce Banner searches for a cure to his gamma radiation condition while being pursued by the military and a dangerous new enemy.',
    [{ actor: 'Edward Norton', character: 'Bruce Banner / Hulk' }, { actor: 'Liv Tyler', character: 'Betty Ross' }, { actor: 'Tim Roth', character: 'Emil Blonsky / Abomination' }, { actor: 'William Hurt', character: 'Thaddeus Ross' }]),
  createMovie('iron-man-2', 'Iron Man 2', '2010-05-07', 'mcu', 1, 'RELEASED', ['Tony Stark', 'Pepper Potts', 'Natasha Romanoff', 'Nick Fury', 'James Rhodes'], 'Jon Favreau',
    'Tony Stark faces pressure from the government, a vengeful inventor, and a rival weapons manufacturer while dealing with a personal crisis.',
    [{ actor: 'Robert Downey Jr.', character: 'Tony Stark / Iron Man' }, { actor: 'Gwyneth Paltrow', character: 'Pepper Potts' }, { actor: 'Scarlett Johansson', character: 'Natasha Romanoff / Black Widow' }, { actor: 'Don Cheadle', character: 'James Rhodes / War Machine' }, { actor: 'Samuel L. Jackson', character: 'Nick Fury' }]),
  createMovie('thor', 'Thor', '2011-05-06', 'mcu', 1, 'RELEASED', ['Thor', 'Jane Foster', 'Loki', 'Odin'], 'Kenneth Branagh',
    'The powerful but arrogant god Thor is banished to Earth by his father Odin and must prove himself worthy while his brother Loki schemes to take the throne.',
    [{ actor: 'Chris Hemsworth', character: 'Thor' }, { actor: 'Natalie Portman', character: 'Jane Foster' }, { actor: 'Tom Hiddleston', character: 'Loki' }, { actor: 'Anthony Hopkins', character: 'Odin' }]),
  createMovie('captain-america-1', 'Captain America: The First Avenger', '2011-07-22', 'mcu', 1, 'RELEASED', ['Steve Rogers', 'Peggy Carter', 'Bucky Barnes', 'Red Skull'], 'Joe Johnston',
    'During World War II, Steve Rogers volunteers for an experimental program that transforms him into a super-soldier and takes on the forces of Hydra.',
    [{ actor: 'Chris Evans', character: 'Steve Rogers / Captain America' }, { actor: 'Hayley Atwell', character: 'Peggy Carter' }, { actor: 'Sebastian Stan', character: 'Bucky Barnes' }, { actor: 'Hugo Weaving', character: 'Johann Schmidt / Red Skull' }]),
  createMovie('avengers-1', 'The Avengers', '2012-05-04', 'mcu', 1, 'RELEASED', ['Tony Stark', 'Steve Rogers', 'Thor', 'Bruce Banner', 'Natasha Romanoff', 'Clint Barton', 'Loki', 'Nick Fury'], 'Joss Whedon',
    'Earth\'s mightiest heroes must come together to stop Loki and his alien army from conquering the planet.',
    [{ actor: 'Robert Downey Jr.', character: 'Tony Stark / Iron Man' }, { actor: 'Chris Evans', character: 'Steve Rogers / Captain America' }, { actor: 'Chris Hemsworth', character: 'Thor' }, { actor: 'Mark Ruffalo', character: 'Bruce Banner / Hulk' }, { actor: 'Scarlett Johansson', character: 'Natasha Romanoff / Black Widow' }, { actor: 'Jeremy Renner', character: 'Clint Barton / Hawkeye' }, { actor: 'Tom Hiddleston', character: 'Loki' }, { actor: 'Samuel L. Jackson', character: 'Nick Fury' }]),

  // MCU Phase 2
  createMovie('iron-man-3', 'Iron Man 3', '2013-05-03', 'mcu', 2, 'RELEASED', ['Tony Stark', 'Pepper Potts', 'James Rhodes'], 'Shane Black'),
  createMovie('thor-2', 'Thor: The Dark World', '2013-11-08', 'mcu', 2, 'RELEASED', ['Thor', 'Loki', 'Jane Foster'], 'Alan Taylor'),
  createMovie('captain-america-2', 'Captain America: The Winter Soldier', '2014-04-04', 'mcu', 2, 'RELEASED', ['Steve Rogers', 'Natasha Romanoff', 'Sam Wilson', 'Bucky Barnes', 'Nick Fury'], 'Anthony and Joe Russo'),
  createMovie('gotg-1', 'Guardians of the Galaxy', '2014-08-01', 'mcu', 2, 'RELEASED', ['Peter Quill', 'Gamora', 'Drax', 'Rocket', 'Groot'], 'James Gunn'),
  createMovie('avengers-2', 'Avengers: Age of Ultron', '2015-05-01', 'mcu', 2, 'RELEASED', ['Tony Stark', 'Steve Rogers', 'Thor', 'Bruce Banner', 'Natasha Romanoff', 'Clint Barton', 'Wanda Maximoff', 'Vision'], 'Joss Whedon'),
  createMovie('ant-man-1', 'Ant-Man', '2015-07-17', 'mcu', 2, 'RELEASED', ['Scott Lang', 'Hope van Dyne', 'Hank Pym'], 'Peyton Reed'),

  // MCU Phase 3
  createMovie('captain-america-3', 'Captain America: Civil War', '2016-05-06', 'mcu', 3, 'RELEASED', ['Steve Rogers', 'Tony Stark', 'Bucky Barnes', 'Natasha Romanoff', 'Sam Wilson', 'T\'Challa', 'Peter Parker'], 'Anthony and Joe Russo'),
  createMovie('doctor-strange', 'Doctor Strange', '2016-11-04', 'mcu', 3, 'RELEASED', ['Stephen Strange', 'Wong', 'Karl Mordo'], 'Scott Derrickson'),
  createMovie('gotg-2', 'Guardians of the Galaxy Vol. 2', '2017-05-05', 'mcu', 3, 'RELEASED', ['Peter Quill', 'Gamora', 'Drax', 'Rocket', 'Groot', 'Mantis', 'Nebula'], 'James Gunn'),
  createMovie('spider-man-1', 'Spider-Man: Homecoming', '2017-07-07', 'mcu', 3, 'RELEASED', ['Peter Parker', 'Tony Stark', 'Ned Leeds'], 'Jon Watts'),
  createMovie('thor-3', 'Thor: Ragnarok', '2017-11-03', 'mcu', 3, 'RELEASED', ['Thor', 'Loki', 'Bruce Banner', 'Valkyrie'], 'Taika Waititi'),
  createMovie('black-panther', 'Black Panther', '2018-02-16', 'mcu', 3, 'RELEASED', ['T\'Challa', 'Shuri', 'Okoye', 'Killmonger'], 'Ryan Coogler'),
  createMovie('avengers-3', 'Avengers: Infinity War', '2018-04-27', 'mcu', 3, 'RELEASED', ['Tony Stark', 'Thor', 'Steve Rogers', 'Thanos'], 'Anthony and Joe Russo'),
  createMovie('ant-man-2', 'Ant-Man and the Wasp', '2018-07-06', 'mcu', 3, 'RELEASED', ['Scott Lang', 'Hope van Dyne', 'Hank Pym', 'Janet van Dyne'], 'Peyton Reed'),
  createMovie('captain-marvel', 'Captain Marvel', '2019-03-08', 'mcu', 3, 'RELEASED', ['Carol Danvers', 'Nick Fury', 'Maria Rambeau'], 'Anna Boden and Ryan Fleck'),
  createMovie('avengers-4', 'Avengers: Endgame', '2019-04-26', 'mcu', 3, 'RELEASED', ['Tony Stark', 'Steve Rogers', 'Thor', 'Natasha Romanoff', 'Bruce Banner', 'Clint Barton', 'Thanos'], 'Anthony and Joe Russo'),
  createMovie('spider-man-2', 'Spider-Man: Far From Home', '2019-07-02', 'mcu', 3, 'RELEASED', ['Peter Parker', 'Nick Fury', 'Mysterio'], 'Jon Watts'),

  // MCU Phase 4
  createMovie('black-widow', 'Black Widow', '2021-07-09', 'mcu', 4, 'RELEASED', ['Natasha Romanoff', 'Yelena Belova', 'Red Guardian'], 'Cate Shortland'),
  createMovie('shang-chi', 'Shang-Chi and the Legend of the Ten Rings', '2021-09-03', 'mcu', 4, 'RELEASED', ['Shang-Chi', 'Katy', 'Wenwu'], 'Destin Daniel Cretton'),
  createMovie('eternals', 'Eternals', '2021-11-05', 'mcu', 4, 'RELEASED', ['Sersi', 'Ikaris', 'Kingo', 'Sprite', 'Phastos', 'Makkari', 'Druig', 'Gilgamesh', 'Ajak', 'Thena'], 'Chloé Zhao'),
  createMovie('spider-man-3', 'Spider-Man: No Way Home', '2021-12-17', 'mcu', 4, 'RELEASED', ['Peter Parker', 'Stephen Strange', 'MJ', 'Ned Leeds'], 'Jon Watts'),
  createMovie('doctor-strange-2', 'Doctor Strange in the Multiverse of Madness', '2022-05-06', 'mcu', 4, 'RELEASED', ['Stephen Strange', 'Wanda Maximoff', 'America Chavez', 'Wong'], 'Sam Raimi'),
  createMovie('thor-4', 'Thor: Love and Thunder', '2022-07-08', 'mcu', 4, 'RELEASED', ['Thor', 'Jane Foster', 'Valkyrie', 'Gorr'], 'Taika Waititi'),
  createMovie('black-panther-2', 'Black Panther: Wakanda Forever', '2022-11-11', 'mcu', 4, 'RELEASED', ['Shuri', 'Ramonda', 'Okoye', 'Namor'], 'Ryan Coogler'),

  // MCU Phase 5
  createMovie('ant-man-3', 'Ant-Man and the Wasp: Quantumania', '2023-02-17', 'mcu', 5, 'RELEASED', ['Scott Lang', 'Hope van Dyne', 'Cassie Lang', 'Kang'], 'Peyton Reed'),
  createMovie('gotg-3', 'Guardians of the Galaxy Vol. 3', '2023-05-05', 'mcu', 5, 'RELEASED', ['Peter Quill', 'Rocket', 'Gamora', 'Drax', 'Groot', 'Mantis', 'Nebula'], 'James Gunn'),
  createMovie('the-marvels', 'The Marvels', '2023-11-10', 'mcu', 5, 'RELEASED', ['Carol Danvers', 'Kamala Khan', 'Monica Rambeau', 'Nick Fury'], 'Nia DaCosta'),
  createMovie('deadpool-3', 'Deadpool & Wolverine', '2024-07-26', 'mcu', 5, 'RELEASED', ['Wade Wilson', 'Logan'], 'Shawn Levy'),
  createMovie('captain-america-4', 'Captain America: Brave New World', '2025-02-14', 'mcu', 5, 'RELEASED', ['Sam Wilson', 'Joaquin Torres', 'Thaddeus Ross'], 'Julius Onah',
    'Sam Wilson fully embraces his role as the new Captain America and faces a dangerous international incident.'),
  createMovie('thunderbolts', 'Thunderbolts*', '2025-05-02', 'mcu', 5, 'RELEASED', ['Yelena Belova', 'Bucky Barnes', 'John Walker', 'Red Guardian', 'Ghost', 'Taskmaster', 'Valentina Allegra de Fontaine'], 'Jake Schreier',
    'A team of antiheroes and reformed villains is assembled by the government for dangerous missions.'),

  // MCU Phase 6
  createMovie('fantastic-four', 'The Fantastic Four: First Steps', '2025-07-25', 'mcu', 6, 'RELEASED', ['Reed Richards', 'Sue Storm', 'Johnny Storm', 'Ben Grimm'], 'Matt Shakman',
    'Marvel\'s first family arrives in the MCU, set against a retro-futuristic 1960s backdrop as they gain extraordinary powers and face their first cosmic threat.'),
  createMovie('blade-mcu', 'Blade', '2025-11-07', 'mcu', 6, 'RELEASED', ['Eric Brooks'], 'Yann Demange',
    'The daywalker Eric Brooks hunts vampires in the modern MCU, bridging the supernatural corner of the Marvel universe.'),
  createMovie('avengers-5', 'Avengers: Doomsday', '2026-05-01', 'mcu', 6, 'RELEASED', ['Doctor Doom', 'Reed Richards'], 'Anthony and Joe Russo',
    'The Avengers face their most dangerous threat yet as Doctor Doom emerges as a multiversal conqueror.'),
  createMovie('spider-man-4', 'Spider-Man 4', '2026-07-24', 'mcu', 6, 'UPCOMING', ['Peter Parker'], 'Destin Daniel Cretton',
    'Peter Parker returns for his fourth solo MCU adventure.'),
  createMovie('avengers-6', 'Avengers: Secret Wars', '2027-05-07', 'mcu', 6, 'UPCOMING', [], 'Anthony and Joe Russo',
    'The epic culmination of the Multiverse Saga, bringing together heroes from across the multiverse.'),

  // Fox X-Men
  createMovie('xmen-1', 'X-Men', '2000-07-14', 'fox-xmen', null, 'RELEASED', ['Logan', 'Professor X', 'Magneto', 'Jean Grey'], 'Bryan Singer'),
  createMovie('xmen-2', 'X2: X-Men United', '2003-05-02', 'fox-xmen', null, 'RELEASED', ['Logan', 'Professor X', 'Magneto', 'Jean Grey'], 'Bryan Singer'),
  createMovie('xmen-3', 'X-Men: The Last Stand', '2006-05-26', 'fox-xmen', null, 'RELEASED', ['Logan', 'Professor X', 'Magneto', 'Jean Grey'], 'Brett Ratner'),
  createMovie('wolverine-origins', 'X-Men Origins: Wolverine', '2009-05-01', 'fox-xmen', null, 'RELEASED', ['Logan', 'Victor Creed', 'Wade Wilson'], 'Gavin Hood'),
  createMovie('first-class', 'X-Men: First Class', '2011-06-03', 'fox-xmen', null, 'RELEASED', ['Charles Xavier', 'Erik Lehnsherr', 'Mystique'], 'Matthew Vaughn'),
  createMovie('the-wolverine', 'The Wolverine', '2013-07-26', 'fox-xmen', null, 'RELEASED', ['Logan', 'Mariko Yashida'], 'James Mangold'),
  createMovie('days-of-future-past', 'X-Men: Days of Future Past', '2014-05-23', 'fox-xmen', null, 'RELEASED', ['Logan', 'Charles Xavier', 'Erik Lehnsherr', 'Mystique'], 'Bryan Singer'),
  createMovie('deadpool-1', 'Deadpool', '2016-02-12', 'fox-xmen', null, 'RELEASED', ['Wade Wilson', 'Vanessa', 'Colossus'], 'Tim Miller'),
  createMovie('apocalypse', 'X-Men: Apocalypse', '2016-05-27', 'fox-xmen', null, 'RELEASED', ['Charles Xavier', 'Erik Lehnsherr', 'Mystique', 'Apocalypse'], 'Bryan Singer'),
  createMovie('logan', 'Logan', '2017-03-03', 'fox-xmen', null, 'RELEASED', ['Logan', 'Charles Xavier', 'Laura'], 'James Mangold'),
  createMovie('deadpool-2', 'Deadpool 2', '2018-05-18', 'fox-xmen', null, 'RELEASED', ['Wade Wilson', 'Cable', 'Domino'], 'David Leitch'),
  createMovie('dark-phoenix', 'Dark Phoenix', '2019-06-07', 'fox-xmen', null, 'RELEASED', ['Jean Grey', 'Charles Xavier', 'Erik Lehnsherr', 'Mystique'], 'Simon Kinberg'),
  createMovie('new-mutants', 'The New Mutants', '2020-08-28', 'fox-xmen', null, 'RELEASED', ['Rahne Sinclair', 'Illyana Rasputin', 'Sam Guthrie'], 'Josh Boone'),

  // Raimi Spider-Man
  createMovie('raimi-sm-1', 'Spider-Man', '2002-05-03', 'raimi-spiderman', null, 'RELEASED', ['Peter Parker', 'Norman Osborn', 'Mary Jane Watson'], 'Sam Raimi'),
  createMovie('raimi-sm-2', 'Spider-Man 2', '2004-06-30', 'raimi-spiderman', null, 'RELEASED', ['Peter Parker', 'Otto Octavius', 'Mary Jane Watson'], 'Sam Raimi'),
  createMovie('raimi-sm-3', 'Spider-Man 3', '2007-05-04', 'raimi-spiderman', null, 'RELEASED', ['Peter Parker', 'Harry Osborn', 'Flint Marko', 'Eddie Brock'], 'Sam Raimi'),

  // Amazing Spider-Man
  createMovie('tasm-1', 'The Amazing Spider-Man', '2012-07-03', 'amazing-spiderman', null, 'RELEASED', ['Peter Parker', 'Gwen Stacy', 'Curt Connors'], 'Marc Webb'),
  createMovie('tasm-2', 'The Amazing Spider-Man 2', '2014-05-02', 'amazing-spiderman', null, 'RELEASED', ['Peter Parker', 'Gwen Stacy', 'Harry Osborn', 'Max Dillon'], 'Marc Webb'),

  // Sony Spider-Man Universe
  createMovie('venom-1', 'Venom', '2018-10-05', 'sony-spiderman', null, 'RELEASED', ['Eddie Brock', 'Anne Weying', 'Carlton Drake'], 'Ruben Fleischer'),
  createMovie('venom-2', 'Venom: Let There Be Carnage', '2021-10-01', 'sony-spiderman', null, 'RELEASED', ['Eddie Brock', 'Cletus Kasady'], 'Andy Serkis'),
  createMovie('morbius', 'Morbius', '2022-04-01', 'sony-spiderman', null, 'RELEASED', ['Michael Morbius', 'Milo'], 'Daniel Espinosa'),
  createMovie('madame-web', 'Madame Web', '2024-02-14', 'sony-spiderman', null, 'RELEASED', ['Cassandra Webb', 'Julia Cornwall'], 'S.J. Clarkson'),
  createMovie('venom-3', 'Venom: The Last Dance', '2024-10-25', 'sony-spiderman', null, 'RELEASED', ['Eddie Brock'], 'Kelly Marcel'),
  createMovie('kraven', 'Kraven the Hunter', '2024-12-13', 'sony-spiderman', null, 'RELEASED', ['Sergei Kravinoff'], 'J.C. Chandor'),

  // Other Marvel
  createMovie('blade-1', 'Blade', '1998-08-21', 'other-marvel', null, 'RELEASED', ['Eric Brooks'], 'Stephen Norrington'),
  createMovie('blade-2', 'Blade II', '2002-03-22', 'other-marvel', null, 'RELEASED', ['Eric Brooks'], 'Guillermo del Toro'),
  createMovie('blade-3', 'Blade: Trinity', '2004-12-08', 'other-marvel', null, 'RELEASED', ['Eric Brooks'], 'David S. Goyer'),
  createMovie('daredevil-2003', 'Daredevil', '2003-02-14', 'other-marvel', null, 'RELEASED', ['Matt Murdock', 'Elektra Natchios'], 'Mark Steven Johnson'),
  createMovie('hulk-2003', 'Hulk', '2003-06-20', 'other-marvel', null, 'RELEASED', ['Bruce Banner'], 'Ang Lee'),
  createMovie('punisher-2004', 'The Punisher', '2004-04-16', 'other-marvel', null, 'RELEASED', ['Frank Castle'], 'Jonathan Hensleigh'),
  createMovie('elektra-2005', 'Elektra', '2005-01-14', 'other-marvel', null, 'RELEASED', ['Elektra Natchios'], 'Rob Bowman'),
  createMovie('ff-2005', 'Fantastic Four', '2005-07-08', 'other-marvel', null, 'RELEASED', ['Reed Richards', 'Sue Storm', 'Johnny Storm', 'Ben Grimm'], 'Tim Story'),
  createMovie('ghost-rider-1', 'Ghost Rider', '2007-02-16', 'other-marvel', null, 'RELEASED', ['Johnny Blaze'], 'Mark Steven Johnson'),
  createMovie('ff-2007', 'Fantastic Four: Rise of the Silver Surfer', '2007-06-15', 'other-marvel', null, 'RELEASED', ['Reed Richards', 'Sue Storm', 'Johnny Storm', 'Ben Grimm', 'Norrin Radd'], 'Tim Story'),
  createMovie('punisher-2008', 'Punisher: War Zone', '2008-12-05', 'other-marvel', null, 'RELEASED', ['Frank Castle'], 'Lexi Alexander'),
  createMovie('ghost-rider-2', 'Ghost Rider: Spirit of Vengeance', '2012-02-17', 'other-marvel', null, 'RELEASED', ['Johnny Blaze'], 'Mark Neveldine and Brian Taylor'),
  createMovie('ff-2015', 'Fantastic Four', '2015-08-07', 'other-marvel', null, 'RELEASED', ['Reed Richards', 'Sue Storm', 'Johnny Storm', 'Ben Grimm'], 'Josh Trank'),
];
