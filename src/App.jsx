import { useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';
import HomePage from './pages/HomePage';
import ProjectsPage from './pages/ProjectsPage';
import ProjectDetailPage from './pages/ProjectDetailPage';

function AppShell() {
  const [cursorActive, setCursorActive] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setCursorActive(false);
  }, [location.pathname]);

  return (
    <div className="page-shell">
      <CustomCursor active={cursorActive} />
      <Header />
      <Routes>
        <Route
          path="/"
          element={
            <HomePage
              onCursorEnter={() => setCursorActive(true)}
              onCursorLeave={() => setCursorActive(false)}
            />
          }
        />
        <Route
          path="/projects"
          element={
            <ProjectsPage
              onCursorEnter={() => setCursorActive(true)}
              onCursorLeave={() => setCursorActive(false)}
            />
          }
        />
        <Route path="/projects/:slug" element={<ProjectDetailPage />} />
        <Route
          path="*"
          element={
            <HomePage
              onCursorEnter={() => setCursorActive(true)}
              onCursorLeave={() => setCursorActive(false)}
            />
          }
        />
      </Routes>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}
