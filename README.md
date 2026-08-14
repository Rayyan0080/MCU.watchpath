# 🎬 Marvel Connected Universe Graph

An interactive knowledge graph mapping every Marvel movie and TV show, their relationships, and the **minimum viewing path** you need to understand any specific entry in the Marvel multiverse.

![React](https://img.shields.io/badge/React-19-blue?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-6.0-blue?logo=typescript)
![Vite](https://img.shields.io/badge/Vite-8.2-purple?logo=vite)
![License](https://img.shields.io/badge/License-MIT-green)

## ✨ Features

- **Interactive Graph Visualization** — Explore the Marvel universe as an interactive node graph using React Flow. See how every movie and show connects.
- **Recursive Watch Paths** — Select any movie or show and get the _minimum_ set of entries you actually need to watch beforehand. The algorithm traces prerequisites recursively, not just one level deep.
- **8 Marvel Universes** — MCU, Fox X-Men, Raimi Spider-Man, Amazing Spider-Man, Sony Spider-Man Universe, Marvel Television, Other Marvel, and Multiverse entries.
- **100+ Entries** — 78 movies and 31 TV series with accurate metadata, release dates, cast, characters, and descriptions.
- **100+ Relationships** — Typed relationships (Required, Strongly Recommended, Optional Context, Sequel, Prequel, Character Continuation, Crossover, Multiverse) with importance ratings.
- **Timeline View** — Browse all entries in chronological release order.
- **Full-Text Search** — Search by title, character, actor, or universe.
- **Filter System** — Filter by type (Movie/TV/Animated), universe, and release status.
- **Spoiler Protection** — All descriptions default to spoiler-free mode.
- **Dark Cinematic UI** — Premium dark theme with glassmorphism, smooth animations, and responsive design.
- **Static Deployment** — No backend required. Deploys as a static site to GitHub Pages.
- **Automated Updates** — GitHub Actions workflow for weekly data updates.

## 🚀 Quick Start

### Prerequisites

- Node.js 22+ and npm

### Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Run tests
npm test

# Build for production
npm run build

# Preview production build
npm run preview
```

### Validate Data Integrity

```bash
npm run validate
```

This runs the database validator that checks:
- Unique IDs across all entries and relationships
- Valid date formats and status values
- No broken relationship references
- No circular prerequisite chains
- Status consistency (released entries have past dates, etc.)

## 📁 Project Structure

```
src/
├── App.tsx                 # Main app with HashRouter
├── main.tsx               # Entry point
├── types/
│   └── index.ts           # TypeScript interfaces (MarvelEntry, Relationship, etc.)
├── data/
│   ├── index.ts           # Data access layer and helper functions
│   ├── movies.ts          # 78 Marvel movies across all universes
│   ├── series.ts          # 31 Marvel TV series
│   ├── relationships.ts   # 100+ typed relationships
│   ├── characters.ts      # Character profiles
│   └── universes.ts       # 8 Marvel universes
├── utils/
│   ├── graphAlgorithms.ts # Graph traversal: root detection, dependency trees, topological sort
│   ├── watchPath.ts       # Recursive watch path calculator
│   └── search.ts          # Fuse.js search engine
├── hooks/
│   ├── useMarvelData.ts   # Main data hook
│   ├── useSearch.ts       # Debounced search hook
│   ├── useFilters.ts      # Zustand filter state
│   └── useStore.ts        # Global app state
├── components/
│   ├── Navbar.tsx         # Responsive navigation bar
│   ├── StatsBar.tsx       # Dashboard statistics
│   └── SpoilerToggle.tsx  # Spoiler level control
├── cards/
│   ├── MarvelCard.tsx     # Movie/show card component
│   └── CardGrid.tsx       # Responsive card grid
├── graph/
│   ├── MarvelGraph.tsx    # Interactive React Flow graph
│   ├── DependencyGraph.tsx# Dependency-focused graph view
│   └── MarvelGraphNode.tsx# Custom graph node component
├── pages/
│   ├── HomePage.tsx       # Dashboard with stats and featured entries
│   ├── DetailPage.tsx     # Individual entry detail page
│   ├── TimelinePage.tsx   # Chronological timeline
│   ├── MoviesPage.tsx     # All movies grid
│   ├── TVShowsPage.tsx    # All TV shows grid
│   ├── UpcomingPage.tsx   # Upcoming releases
│   ├── UniversesPage.tsx  # Universe explorer
│   ├── WatchPathsPage.tsx # Watch path calculator
│   ├── SearchPage.tsx     # Full-text search
│   └── AboutPage.tsx      # About the project
├── layouts/
│   └── MainLayout.tsx     # App shell with Navbar
├── search/
│   └── SearchBar.tsx      # Search input component
├── filters/
│   └── FilterBar.tsx      # Filter controls
├── watch-path/
│   └── WatchPathDisplay.tsx # Watch path results display
└── styles/
    └── index.css          # Global design system
```

## 🧠 How the Watch Path Algorithm Works

The core algorithm recursively traces prerequisites:

1. **Start** from the target entry (e.g., Avengers: Endgame)
2. **Find** all `REQUIRED` prerequisite relationships pointing to this entry
3. **For each** prerequisite, recursively find _its_ prerequisites
4. **Continue** until reaching "root nodes" (entries with no required prerequisites)
5. **Return** the full chain sorted in watch order (roots first, target last)

This means if you want to watch Avengers: Endgame, the algorithm won't just tell you "watch Infinity War" — it will trace Iron Man → The Avengers → Age of Ultron → Civil War → Infinity War → Endgame (and all other required branches).

## 🎨 Tech Stack

| Technology | Purpose |
|-----------|---------|
| React 19 | UI framework |
| TypeScript 6 | Type safety |
| Vite 8 | Build tool |
| React Flow | Interactive graph visualization |
| Framer Motion | Animations |
| Zustand | State management |
| Fuse.js | Fuzzy search |
| Lucide React | Icons |
| React Router | Client-side routing (HashRouter) |
| Vitest | Testing |

## 🌐 Deployment

The app deploys automatically to GitHub Pages on push to `main` via GitHub Actions.

### Manual Deployment

```bash
npm run build
# Upload the `dist/` directory to any static hosting
```

### GitHub Pages Setup

1. Enable GitHub Pages in your repository settings
2. Set source to "GitHub Actions"
3. Push to `main` — the workflow handles the rest

## 📊 Data Coverage

| Universe | Movies | TV Series | Total |
|----------|--------|-----------|-------|
| MCU | 41 | 18 | 59 |
| Fox X-Men | 13 | 0 | 13 |
| Raimi Spider-Man | 3 | 0 | 3 |
| Amazing Spider-Man | 2 | 0 | 2 |
| Sony Spider-Man | 6 | 0 | 6 |
| Marvel Television | 0 | 12 | 12 |
| Other Marvel | 13 | 0 | 13 |
| **Total** | **78** | **31** | **109** |

## 📝 Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Production build |
| `npm run preview` | Preview production build |
| `npm test` | Run test suite |
| `npm run validate` | Validate database integrity |
| `npm run update` | Run data update pipeline |
| `npm run lint` | Lint with oxlint |

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/add-new-movie`)
3. Add your changes following the existing data patterns
4. Run `npm run validate` to ensure data integrity
5. Run `npm test` to verify all tests pass
6. Submit a pull request

## 📄 License

MIT License — see [LICENSE](./LICENSE) for details.
