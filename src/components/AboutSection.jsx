import { profile } from '../data/profile';
import { useReveal } from '../hooks/useReveal';
import portraitImg from '../assets/yaman-portrait.jpg';
import SectionShell from './SectionShell';

export default function AboutSection() {
  const { ref, isVisible } = useReveal(0.1);

  return (
    <section id="about" className="about-section" aria-labelledby="about-heading">
      <SectionShell>
        <div ref={ref} className={`about-grid reveal ${isVisible ? 'is-visible' : ''}`}>
          <div className="about-left">
            <h3 id="about-heading" className="section-display-heading" style={{ marginBottom: 0 }}>
              {profile.aboutHeading}
            </h3>

            <p className="about-bio">{profile.aboutBio}</p>

            <div className="about-info-columns">
              <div className="about-info-col">
                <p className="about-info-heading">Skillset</p>
                <ul className="about-info-list">
                  {profile.skillset.map((skill) => (
                    <li key={skill} className="about-info-item">
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="about-info-col">
                <p className="about-info-heading">Education / Experience</p>
                <ul className="about-info-list">
                  {profile.experienceAndEducation.map((item) => (
                    <li key={item} className="about-info-item">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="about-right">
            <figure className={`about-portrait-frame ${isVisible ? 'is-visible' : ''}`}>
              <img
                src={portraitImg}
                alt={`${profile.name} — ${profile.profession}`}
                className="about-portrait-img"
                loading="lazy"
                decoding="async"
              />
            </figure>
          </div>
        </div>
      </SectionShell>
    </section>
  );
}
