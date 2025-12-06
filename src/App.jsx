import { Routes, Route } from 'react-router-dom';
import MainLayout from './components/MainLayout';
import HomePage from './pages/HomePage';
import AllProjectsPage from './pages/AllProjectsPage';
import AboutPage from './pages/AboutPage';
import ProjectDetailPage from './pages/ProjectDetailPage'; // NEW: Import the new page
import useScrollToTop from './hooks/useScrollToTop';

function App() {
  useScrollToTop();

  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        {/* CHANGED: Update this route to use the new component */}
        <Route path="/project/:projectId" element={<ProjectDetailPage />} /> 
      </Route>

      <Route path="/all" element={<AllProjectsPage />} />
    </Routes>
  );
}

export default App;