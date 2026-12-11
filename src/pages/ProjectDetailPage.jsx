import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { projects } from '../data/projects';
import SectionShell from '../components/SectionShell';
import AnimatedButton from '../components/AnimatedButton';
import ProjectMockup from '../components/ProjectMockup';

export default function ProjectDetailPage() {
  const { slug } = useParams();
  const project = projects.find((p) => p.slug === slug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!project) {
    return (
      <main className="detail-hero">
        <SectionShell>
          <Link to="/projects" className="detail-back-link">
            ← Back to Work
          </Link>
          <h1 className="section-display-heading">Project Not Found</h1>
          <AnimatedButton label="See All Work" to="/projects" />
        </SectionShell>
      </main>
    );
  }

  return (
    <main className="detail-hero">
      <SectionShell>
        <Link to="/projects" className="detail-back-link">
          ← Back to Work
        </Link>

        <h1 className="section-display-heading" style={{ marginBottom: '24px' }}>
          {project.title}
        </h1>
        <p className="about-bio" style={{ marginBottom: '36px' }}>{project.summary}</p>

        {!project.hideMedia && (
          <div className="project-card-media" style={{ marginBottom: '12px' }}>
            <ProjectMockup project={project} />
          </div>
        )}

        <div className="detail-meta-grid">
          <div>
            <p className="detail-meta-label">Role</p>
            <p className="detail-meta-value">{project.role}</p>
          </div>
          <div>
            <p className="detail-meta-label">Year</p>
            <p className="detail-meta-value">{project.year}</p>
          </div>
          <div>
            <p className="detail-meta-label">Repository</p>
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="detail-meta-value"
              style={{ color: 'var(--accent-gold)', textDecoration: 'underline' }}
            >
              View on GitHub ↗
            </a>
          </div>
        </div>

        <div className="detail-body">
          <div className="detail-main">
            <div>
              <h2 className="detail-section-title">Overview</h2>
              <p className="detail-paragraph">{project.overview}</p>
            </div>
            <div>
              <h2 className="detail-section-title">Key Engineering Highlights</h2>
              <ul className="about-info-list" style={{ gap: '12px' }}>
                {project.highlights.map((item) => (
                  <li key={item} className="detail-paragraph">
                    • {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <aside className="detail-sidebar">
            <h2 className="detail-section-title">Tech Stack</h2>
            <div className="tech-pill-list">
              {project.techStack.map((tech) => (
                <span key={tech} className="tech-pill">
                  {tech}
                </span>
              ))}
            </div>
            {project.liveUrl && (
              <div style={{ marginTop: '16px' }}>
                <AnimatedButton label="Live Demo" href={project.liveUrl} external />
              </div>
            )}
          </aside>
        </div>
      </SectionShell>
    </main>
  );
}
