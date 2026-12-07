import { projects } from '../data/projects';
import { useReveal } from '../hooks/useReveal';
import AnimatedButton from './AnimatedButton';
import ProjectCard from './ProjectCard';
import SectionShell from './SectionShell';

export default function WorksSection({ onCursorEnter, onCursorLeave }) {
  const { ref, isVisible } = useReveal(0.08);
  const featured = projects.filter((p) => p.featured);

  return (
    <section className="works-section" aria-labelledby="works-heading">
      <SectionShell>
        <div ref={ref} className={`reveal ${isVisible ? 'is-visible' : ''}`}>
          <h3 id="works-heading" className="section-display-heading">
            My Prowess
          </h3>

          <div className="works-grid works-grid--home">
            {featured.map((project, index) => (
              <ProjectCard
                key={project.slug}
                project={project}
                index={index}
                onCursorEnter={onCursorEnter}
                onCursorLeave={onCursorLeave}
              />
            ))}
          </div>

          <div className="works-cta-wrap">
            <AnimatedButton label="See More Of My Work" to="/projects" />
          </div>
        </div>
      </SectionShell>
    </section>
  );
}
