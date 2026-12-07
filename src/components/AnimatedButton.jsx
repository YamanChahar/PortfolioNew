import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function AnimatedButton({ label, to, href, external = false }) {
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.18;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.22;
    setOffset({ x: dx, y: dy });
  };

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  const style = {
    transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
  };

  const inner = (
    <>
      <span className="pill-cta-border" aria-hidden="true" />
      <span className="pill-cta-fill" aria-hidden="true" />
      <span className="pill-cta-text-mask">
        <span className="pill-cta-label pill-cta-label--primary">{label}</span>
        <span className="pill-cta-label pill-cta-label--hover" aria-hidden="true">
          {label}
        </span>
      </span>
    </>
  );

  if (to) {
    return (
      <Link
        to={to}
        className="pill-cta"
        style={style}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        {inner}
      </Link>
    );
  }

  return (
    <a
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      className="pill-cta"
      style={style}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {inner}
    </a>
  );
}
