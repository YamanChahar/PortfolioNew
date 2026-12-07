import { profile } from '../data/profile';
import { useReveal } from '../hooks/useReveal';
import SectionShell from './SectionShell';

export default function ContactSection() {
  const { ref, isVisible } = useReveal(0.15);

  return (
    <section id="contact" className="contact-section" aria-labelledby="contact-heading">
      <SectionShell>
        <div ref={ref} className={`reveal ${isVisible ? 'is-visible' : ''}`}>
          <a href={profile.links.email} className="contact-statement-link">
            <h3 id="contact-heading" className="section-display-heading" style={{ marginBottom: 0 }}>
              I&apos;m here for you.
            </h3>
          </a>
        </div>
      </SectionShell>
    </section>
  );
}
