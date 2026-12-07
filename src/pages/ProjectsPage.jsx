import { useEffect } from 'react';
import { projects } from '../data/projects';
import ProjectCard from '../components/ProjectCard';
import SectionShell from '../components/SectionShell';
import ContactSection from '../components/ContactSection';

export default function ProjectsPage({ onCursorEnter, onCursorLeave }) {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main>
      <section className="archive-hero" aria-labelledby="archive-heading">
        <SectionShell>
          <h1 id="archive-heading" className="section-display-heading">
            Engineering &amp; Craft
          </h1>
          <div className="works-grid">
            {projects.map((project) => (
              <ProjectCard
                key={project.slug}
                project={project}
                onCursorEnter={onCursorEnter}
                onCursorLeave={onCursorLeave}
              />
            ))}
          </div>
        </SectionShell>
      </section>
      <ContactSection />
    </main>
  );
}
