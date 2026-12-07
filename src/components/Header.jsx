import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { profile } from '../data/profile';
import SectionShell from './SectionShell';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const handleHashNav = (e, hashId) => {
    e.preventDefault();
    setMenuOpen(false);
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        document.getElementById(hashId)?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
    } else {
      document.getElementById(hashId)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <SectionShell>
        <div className="header-bar">
          <div className="header-left">
            <a
              href="/#hero"
              onClick={(e) => handleHashNav(e, 'hero')}
              className="nav-text brand-link"
            >
              {profile.brandMark}
            </a>
          </div>

          <nav className="header-nav" aria-label="Primary Navigation">
            <Link
              to="/projects"
              className={`nav-text ${location.pathname.startsWith('/projects') ? 'is-active' : ''}`}
            >
              WORK
            </Link>
            <a
              href="/#about"
              onClick={(e) => handleHashNav(e, 'about')}
              className="nav-text"
            >
              ABOUT
            </a>
            <a
              href="/#contact"
              onClick={(e) => handleHashNav(e, 'contact')}
              className="nav-text"
            >
              CONTACT
            </a>
            <a
              href={profile.links.resume}
              target={profile.links.resume.startsWith('http') ? '_blank' : undefined}
              rel={profile.links.resume.startsWith('http') ? 'noopener noreferrer' : undefined}
              className="nav-text"
            >
              RESUME
            </a>
          </nav>

          <div className="header-right">
            <span className="nav-text">{profile.year}</span>
            <button
              type="button"
              className="mobile-menu-btn"
              aria-expanded={menuOpen}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              {menuOpen ? 'Close' : 'Menu'}
            </button>
          </div>
        </div>
      </SectionShell>

      {menuOpen && (
        <div className="mobile-drawer" role="dialog" aria-label="Mobile Navigation">
          <Link to="/projects" className="nav-text">
            WORK
          </Link>
          <a href="/#about" onClick={(e) => handleHashNav(e, 'about')} className="nav-text">
            ABOUT
          </a>
          <a href="/#contact" onClick={(e) => handleHashNav(e, 'contact')} className="nav-text">
            CONTACT
          </a>
          <a
            href={profile.links.resume}
            target={profile.links.resume.startsWith('http') ? '_blank' : undefined}
            rel={profile.links.resume.startsWith('http') ? 'noopener noreferrer' : undefined}
            className="nav-text"
          >
            RESUME
          </a>
          <span className="nav-text" style={{ opacity: 0.5 }}>
            {profile.year}
          </span>
        </div>
      )}
    </header>
  );
}
