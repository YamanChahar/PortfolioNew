import { profile } from '../data/profile';
import AnimatedButton from './AnimatedButton';
import SectionShell from './SectionShell';

export default function Footer() {
  const scrollToTop = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="site-footer">
      <SectionShell>
        <div className="footer-top">
          <div className="footer-socials">
            <a
              href={profile.links.resume}
              target={profile.links.resume.startsWith('http') ? '_blank' : undefined}
              rel={profile.links.resume.startsWith('http') ? 'noopener noreferrer' : undefined}
              className="footer-label-link"
            >
              RESUME
            </a>
            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-label-link"
            >
              LINKEDIN
            </a>
            <a
              href={profile.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-label-link"
            >
              GITHUB
            </a>
            <a href={profile.links.email} className="footer-label-link">
              EMAIL
            </a>
          </div>

          <div className="footer-address">
            <span className="footer-label-link">{profile.locationLabel}</span>
          </div>
        </div>

        <div className="footer-spacer" aria-hidden="true" />

        <p className="footer-headline">Ready to build?</p>

        <div className="footer-bottom">
          <a href="/#hero" onClick={scrollToTop} className="footer-label-link">
            {profile.year} {profile.brandMark}
          </a>

          <AnimatedButton label="Let's Talk" href={profile.links.scheduleCall} />
        </div>
      </SectionShell>
    </footer>
  );
}
