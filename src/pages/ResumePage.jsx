import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { profile } from '../data/profile';
import SectionShell from '../components/SectionShell';

export default function ResumePage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="detail-hero">
      <SectionShell>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px', marginBottom: '28px' }}>
          <Link to="/" className="detail-back-link" style={{ marginBottom: 0 }}>
            ← Back to Home
          </Link>
          <button
            type="button"
            onClick={() => window.print()}
            className="pill-cta"
            style={{ height: '42px', padding: '0 24px' }}
          >
            <span className="pill-cta-border" aria-hidden="true" />
            <span className="pill-cta-fill" aria-hidden="true" />
            <span className="pill-cta-text-mask">
              <span className="pill-cta-label pill-cta-label--primary">Print / Save PDF</span>
              <span className="pill-cta-label pill-cta-label--hover" aria-hidden="true">
                Print / Save PDF
              </span>
            </span>
          </button>
        </div>

        <h1 className="section-display-heading" style={{ marginBottom: '18px' }}>
          {profile.name}
        </h1>
        <p className="about-bio" style={{ marginBottom: '28px' }}>
          {profile.profession} · {profile.links.phone} ·{' '}
          <a href={profile.links.email} style={{ color: 'var(--accent-gold)', textDecoration: 'underline' }}>
            yamanchahar2012@gmail.com
          </a>
        </p>

        <div className="detail-meta-grid">
          <div>
            <p className="detail-meta-label">Education</p>
            <p className="detail-meta-value">
              USICT, GGSIPU — B.Tech CSE (2024–2028) · CGPA: 8.0+
            </p>
          </div>
          <div>
            <p className="detail-meta-label">LinkedIn</p>
            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="detail-meta-value"
              style={{ color: 'var(--accent-gold)', textDecoration: 'underline' }}
            >
              yaman-chahar-ab4514320 ↗
            </a>
          </div>
          <div>
            <p className="detail-meta-label">GitHub</p>
            <a
              href={profile.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="detail-meta-value"
              style={{ color: 'var(--accent-gold)', textDecoration: 'underline' }}
            >
              github.com/YamanChahar ↗
            </a>
          </div>
        </div>

        <div className="detail-body">
          <div className="detail-main">
            <div>
              <h2 className="detail-section-title">Experience</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', marginTop: '12px' }}>
                <div>
                  <p className="detail-meta-value" style={{ fontWeight: 600 }}>
                    Software Engineering Intern — All India Council for Technical Education (AICTE) · 2026
                  </p>
                  <p className="detail-paragraph" style={{ marginTop: '6px' }}>
                    • Built and deployed an AI smart farming platform using React Native, FastAPI, and Docker, integrating an XGBoost model to predict crop yields from 14 soil and weather parameters.
                  </p>
                  <p className="detail-paragraph">
                    • Developed secure RESTful APIs with JWT authentication in Node.js, integrating real-time weather datasets and automating mobile CI/CD pipelines via GitHub Actions and Expo EAS.
                  </p>
                </div>

                <div>
                  <p className="detail-meta-value" style={{ fontWeight: 600 }}>
                    Frontend Developer — Annual Cultural Fest Website · 2025–2026
                  </p>
                  <p className="detail-paragraph" style={{ marginTop: '6px' }}>
                    • Collaborated with a cross-functional team to build responsive, accessible web pages using HTML5, CSS3, and JavaScript.
                  </p>
                  <p className="detail-paragraph">
                    • Converted Figma UI/UX designs into modular frontend components, ensuring complete mobile responsiveness and cross-browser consistency.
                  </p>
                </div>
              </div>
            </div>

            <div>
              <h2 className="detail-section-title">Featured Projects</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginTop: '12px' }}>
                <div>
                  <p className="detail-meta-value" style={{ fontWeight: 600 }}>
                    MediStock — Full-Stack Pharmacy Inventory System
                  </p>
                  <p className="detail-paragraph" style={{ marginTop: '4px' }}>
                    React.js, Node.js, Express.js, MongoDB, JWT/RBAC, Socket.IO · Custom FEFO allocation, automated expiry tracking, low-stock alerts, and real-time notifications.
                  </p>
                </div>
                <div>
                  <p className="detail-meta-value" style={{ fontWeight: 600 }}>
                    AgriYield — AI-Powered Smart Farming Platform
                  </p>
                  <p className="detail-paragraph" style={{ marginTop: '4px' }}>
                    React Native, FastAPI, XGBoost, Docker, Express.js, MongoDB · Bilingual (English/Hindi) app integrating OpenWeather &amp; OGD India datasets with automated GitHub Actions &amp; Expo EAS CI/CD.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <aside className="detail-sidebar">
            <h2 className="detail-section-title">Technical Skills</h2>
            <div className="tech-pill-list">
              {[
                'Python',
                'C/C++',
                'JavaScript',
                'HTML5',
                'CSS3',
                'React.js',
                'React Native',
                'Node.js',
                'Express.js',
                'FastAPI',
                'MongoDB',
                'Docker',
                'Git & GitHub',
                'Expo EAS',
                'Vercel',
                'Render',
                'GitHub Actions',
                'DSA & OOP',
              ].map((skill) => (
                <span key={skill} className="tech-pill">
                  {skill}
                </span>
              ))}
            </div>
          </aside>
        </div>
      </SectionShell>
    </main>
  );
}
