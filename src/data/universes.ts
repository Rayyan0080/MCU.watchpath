import { Universe } from '../types';

export const universes: Universe[] = [
  {
    id: 'mcu',
    name: 'Marvel Cinematic Universe',
    description: 'The interconnected franchise of superhero films and television series produced by Marvel Studios.',
    color: '#e23636',
    entries: [] // Will be populated dynamically
  },
  {
    id: 'fox-xmen',
    name: 'Fox X-Men Universe',
    description: 'The X-Men film series produced by 20th Century Fox from 2000 to 2020.',
    color: '#f0c800',
    entries: []
  },
  {
    id: 'raimi-spiderman',
    name: 'Raimi Spider-Man Universe',
    description: 'Sam Raimi\'s Spider-Man trilogy starring Tobey Maguire.',
    color: '#1e88e5',
    entries: []
  },
  {
    id: 'amazing-spiderman',
    name: 'Amazing Spider-Man Universe',
    description: 'Marc Webb\'s Amazing Spider-Man duology starring Andrew Garfield.',
    color: '#43a047',
    entries: []
  },
  {
    id: 'sony-spiderman',
    name: 'Sony Spider-Man Universe',
    description: 'Sony\'s Spider-Man Universe including Venom and related characters.',
    color: '#7b1fa2',
    entries: []
  },
  {
    id: 'marvel-television',
    name: 'Marvel Television',
    description: 'TV series produced by Marvel Television, some with debated MCU canonicity.',
    color: '#ff7043',
    entries: []
  },
  {
    id: 'other-marvel',
    name: 'Other Marvel',
    description: 'Earlier Marvel adaptations produced by various studios before the MCU.',
    color: '#78909c',
    entries: []
  },
  {
    id: 'multiverse',
    name: 'Multiverse',
    description: 'Projects that explicitly connect multiple Marvel universes.',
    color: '#ab47bc',
    entries: []
  }
];
