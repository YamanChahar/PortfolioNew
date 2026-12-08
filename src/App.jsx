import { useEffect, useRef, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import ContactSection from './components/ContactSection';
import HalftoneMatrix from './components/HalftoneMatrix';
import CustomCursor from './components/CustomCursor';
import HomePage from './pages/HomePage';
import ProjectsPage from './pages/ProjectsPage';
import ProjectDetailPage from './pages/ProjectDetailPage';
import ResumePage from './pages/ResumePage';

function AppShell() {
  const [cursorActive, setCursorActive] = useState(false);
  const bottomBandRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    setCursorActive(false);
  }, [location.pathname]);

  const showContact = location.pathname === '/' || location.pathname === '/projects';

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
        <Route path="/resume" element={<ResumePage />} />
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
      <div ref={bottomBandRef} className="bottom-halftone-band">
        <HalftoneMatrix containerRef={bottomBandRef} />
        <div className="bottom-halftone-content">
          {showContact && <ContactSection />}
          <Footer />
        </div>
      </div>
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
