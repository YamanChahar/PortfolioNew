import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Hero from '../components/Hero';
import WorksSection from '../components/WorksSection';
import AboutSection from '../components/AboutSection';
import HangingIdCard from '../components/HangingIdCard';

export default function HomePage({ onCursorEnter, onCursorLeave }) {
  const { hash } = useLocation();

  useEffect(() => {
    if (!hash) return;
    const id = hash.replace('#', '');
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }, [hash]);

  return (
    <main>
      <div className="home-hanging-stage">
        <div className="stage-plus-grid" aria-hidden="true" />
        <HangingIdCard />
        <div className="stage-sections">
          <Hero />
          <WorksSection onCursorEnter={onCursorEnter} onCursorLeave={onCursorLeave} />
        </div>
      </div>
      <AboutSection />
    </main>
  );
}
