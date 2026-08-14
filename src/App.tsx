import { HashRouter, Routes, Route } from 'react-router-dom';
import { MainLayout } from '@/layouts/MainLayout';
import { HomePage } from '@/pages/HomePage';
import { DetailPage } from '@/pages/DetailPage';
import { TimelinePage } from '@/pages/TimelinePage';
import { MoviesPage } from '@/pages/MoviesPage';
import { TVShowsPage } from '@/pages/TVShowsPage';
import { UpcomingPage } from '@/pages/UpcomingPage';
import { UniversesPage } from '@/pages/UniversesPage';
import { WatchPathsPage } from '@/pages/WatchPathsPage';
import { SearchPage } from '@/pages/SearchPage';
import { AboutPage } from '@/pages/AboutPage';

import '@/styles/index.css';
import 'reactflow/dist/style.css';

function App() {
  return (
    <HashRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/timeline" element={<TimelinePage />} />
          <Route path="/movies" element={<MoviesPage />} />
          <Route path="/tv-shows" element={<TVShowsPage />} />
          <Route path="/upcoming" element={<UpcomingPage />} />
          <Route path="/universes" element={<UniversesPage />} />
          <Route path="/universes/:universeId" element={<UniversesPage />} />
          <Route path="/watch-paths" element={<WatchPathsPage />} />
          <Route path="/search" element={<SearchPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/movie/:id" element={<DetailPage />} />
          <Route path="/show/:id" element={<DetailPage />} />
        </Route>
      </Routes>
    </HashRouter>
  );
}

export default App;
