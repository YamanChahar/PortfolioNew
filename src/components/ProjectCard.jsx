import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useReveal } from '../hooks/useReveal';
import ProjectMockup from './ProjectMockup';

export default function ProjectCard({ project, index = 0, onCursorEnter, onCursorLeave }) {
  const { ref, isVisible } = useReveal(0.1);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    if (!window.matchMedia('(pointer: fine)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setParallax({ x: nx * 6, y: ny * 5 });
  };

  const handleMouseLeave = () => {
    setParallax({ x: 0, y: 0 });
    onCursorLeave?.();
  };

  return (
    <Link
      ref={ref}
      to={`/projects/${project.slug}`}
      className={`project-card ${project.hideMedia ? 'project-card--text-only' : ''} reveal ${isVisible ? 'is-visible' : ''}`}
      style={{ transitionDelay: `${Math.min(index * 70, 280)}ms` }}
      data-cursor="project"
      onMouseEnter={onCursorEnter}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {!project.hideMedia && (
        <div className="project-card-media">
          <div
            className="project-card-visual"
            style={{
              transform: `translate3d(${parallax.x}px, ${parallax.y}px, 0)`,
            }}
          >
            <ProjectMockup project={project} />
          </div>
        </div>
      )}
      <div className="project-card-info">
        <div className="project-card-header">
          <h4 className="project-card-title">{project.title}</h4>
          <span className="project-card-year">
            {project.year} <span className="project-card-arrow" aria-hidden="true">↗</span>
          </span>
        </div>
        <p className="project-card-role">{project.role}</p>
        {project.hideMedia && <p className="project-card-summary">{project.summary}</p>}
      </div>
    </Link>
  );
}
