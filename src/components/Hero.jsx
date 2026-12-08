import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { profile } from '../data/profile';
import { projects } from '../data/projects';
import ProjectMockup from './ProjectMockup';
import SectionShell from './SectionShell';

function Sparkle({ className = '' }) {
  return (
    <svg
      className={`hero-sparkle ${className}`}
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M18 0C19.8 12.6 23.4 16.2 36 18C23.4 19.8 19.8 23.4 18 36C16.2 23.4 12.6 19.8 0 18C12.6 16.2 16.2 12.6 18 0Z"
        fill="currentColor"
      />
    </svg>
  );
}

const TRAIL_POOL = [
  { slug: 'movie-explorer', rotate: -5.5, scale: 0.96, arcSign: -1 },
  { slug: 'medistock', rotate: 4.5, scale: 0.91, arcSign: 1 },
  { slug: 'agriyield', rotate: -3, scale: 0.94, arcSign: -1 },
  { slug: 'pulsedocs-studio', rotate: 5.5, scale: 0.89, arcSign: 1 },
  { slug: 'edgegate-proxy', rotate: -4, scale: 0.92, arcSign: -1 },
  { slug: 'campus-os', rotate: 3.5, scale: 0.9, arcSign: 1 },
];

const SPAWN_DISTANCE_PX = 90;
const SPAWN_COOLDOWN_MS = 65;
const ENTER_MS = 240;
const HOLD_MS = 420;
const EXIT_MS = 440;
const TOTAL_LIFE_MS = ENTER_MS + HOLD_MS + EXIT_MS;

const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);
const easeInOutQuad = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

export default function Hero() {
  const [canHover, setCanHover] = useState(false);

  const heroRef = useRef(null);
  const cardRefs = useRef([]);
  const lastSpawnPos = useRef({ x: -9999, y: -9999 });
  const lastPointer = useRef({ x: 0, y: 0, time: 0 });
  const lastSpawnTime = useRef(0);
  const poolIndex = useRef(0);

  const slotStates = useRef(
    TRAIL_POOL.map((cfg) => ({
      active: false,
      bornAt: 0,
      exitAt: 0,
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      baseRotate: cfg.rotate,
      baseScale: cfg.scale,
      arcSign: cfg.arcSign,
    }))
  );

  const resolvedPool = TRAIL_POOL.map((cfg) => ({
    ...cfg,
    project: projects.find((p) => p.slug === cfg.slug) || projects[0],
  }));

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setCanHover(finePointer && !reducedMotion);
  }, []);

  useEffect(() => {
    if (!canHover) return;

    let rafId = 0;

    const animate = (now) => {
      slotStates.current.forEach((slot, i) => {
        const el = cardRefs.current[i];
        if (!el) return;

        if (!slot.active) {
          el.style.opacity = '0';
          return;
        }

        const age = now - slot.bornAt;
        if (age >= TOTAL_LIFE_MS) {
          slot.active = false;
          el.style.opacity = '0';
          return;
        }

        const lifeProgress = Math.min(age / TOTAL_LIFE_MS, 1);

        // Curved chain trajectory drift
        const driftX = slot.vx * lifeProgress * 42;
        const driftY =
          slot.vy * lifeProgress * 42 +
          Math.sin(lifeProgress * Math.PI) * 14 * slot.arcSign;

        let opacity = 0.94;
        let scaleFactor = 1;
        let settleY = 0;

        if (age < ENTER_MS) {
          const p = easeOutCubic(age / ENTER_MS);
          opacity = 0.94 * p;
          scaleFactor = 0.78 + 0.22 * p;
        } else if (age > ENTER_MS + HOLD_MS) {
          const exitElapsed = age - (ENTER_MS + HOLD_MS);
          const p = easeInOutQuad(Math.min(exitElapsed / EXIT_MS, 1));
          opacity = 0.94 * (1 - p);
          scaleFactor = 1 - 0.16 * p;
          settleY = 12 * p;
        }

        const finalX = slot.x + driftX;
        const finalY = slot.y + driftY + settleY;
        const finalScale = slot.baseScale * scaleFactor;
        const finalRotate = slot.baseRotate + lifeProgress * 2.5 * slot.arcSign;

        el.style.opacity = opacity.toFixed(3);
        el.style.transform = `translate3d(${finalX}px, ${finalY}px, 0) translate(-50%, -50%) rotate(${finalRotate.toFixed(2)}deg) scale(${finalScale.toFixed(3)})`;
      });

      rafId = window.requestAnimationFrame(animate);
    };

    rafId = window.requestAnimationFrame(animate);
    return () => window.cancelAnimationFrame(rafId);
  }, [canHover]);

  const getRelativeCoords = (e) => {
    const rect = heroRef.current?.getBoundingClientRect();
    if (!rect) return { x: e.clientX, y: e.clientY };
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
  };

  const handleHeroMove = (e) => {
    if (!canHover) return;
    const now = performance.now();
    const { x, y } = getRelativeCoords(e);

    const dt = Math.max(now - lastPointer.current.time, 8);
    const rawVx = (x - lastPointer.current.x) / dt;
    const rawVy = (y - lastPointer.current.y) / dt;
    lastPointer.current = { x, y, time: now };

    const dx = x - lastSpawnPos.current.x;
    const dy = y - lastSpawnPos.current.y;
    const dist = Math.hypot(dx, dy);

    if (dist >= SPAWN_DISTANCE_PX && now - lastSpawnTime.current >= SPAWN_COOLDOWN_MS) {
      lastSpawnPos.current = { x, y };
      lastSpawnTime.current = now;

      const idx = poolIndex.current % TRAIL_POOL.length;
      poolIndex.current += 1;

      const slot = slotStates.current[idx];
      slot.active = true;
      slot.bornAt = now;
      slot.x = x;
      slot.y = y;
      // Clamped velocity for gentle curved trajectory
      slot.vx = Math.max(-1.2, Math.min(1.2, rawVx));
      slot.vy = Math.max(-1.2, Math.min(1.2, rawVy));
    }
  };

  const handleHeroLeave = () => {
    lastSpawnPos.current = { x: -9999, y: -9999 };
    const now = performance.now();
    slotStates.current.forEach((slot) => {
      if (slot.active && now - slot.bornAt < ENTER_MS + HOLD_MS) {
        slot.bornAt = now - (ENTER_MS + HOLD_MS);
      }
    });
  };

  return (
    <section
      id="hero"
      ref={heroRef}
      className={`hero-section ${canHover ? 'has-custom-cursor' : ''}`}
      aria-label="Introduction"
      onMouseMove={handleHeroMove}
      onMouseLeave={handleHeroLeave}
    >
      {/* Ambient masked radial depth & subtle architectural grid */}
      <div className="hero-ambient-layer" aria-hidden="true">
        <div className="hero-radial-glow" />
        <div className="hero-grid-mask" />
        <div className="hero-orbit-ring" />
      </div>

      {/* Zero-rerender RAF-driven sequential curved image trail */}
      {canHover && (
        <div className="hero-trail-layer" aria-hidden="true">
          {resolvedPool.map(({ project }, index) => (
            <div
              key={`${project.slug}-${index}`}
              ref={(el) => {
                cardRefs.current[index] = el;
              }}
              className="hero-trail-card"
            >
              <ProjectMockup project={project} />
            </div>
          ))}
        </div>
      )}

      <SectionShell>
        <div className="hero-main">
          <div className="hero-wordmark-wrap">
            <h1
              className="hero-display-title"
              aria-label={`Intelligent by Design — ${profile.name}`}
            >
              <span className="hero-display-line">
                Intell
                <span className="sparkle-i">
                  ı
                  <Sparkle className="sparkle-dot sparkle-dot--gold" />
                </span>
                gent
              </span>
              <span className="hero-display-line">
                by Des
                <span className="sparkle-i">
                  ı
                  <Sparkle className="sparkle-dot sparkle-dot--white hero-sparkle-delay" />
                </span>
                gn
              </span>
            </h1>
          </div>

          <p className="hero-subtitle">{profile.heroSubtitle}</p>

          {/* Touch / mobile graceful static alternative */}
          <div className="hero-mobile-previews" aria-label="Featured projects quick links">
            {resolvedPool.slice(0, 3).map(({ project }) => (
              <Link
                key={project.slug}
                to={`/projects/${project.slug}`}
                className="hero-mobile-pill"
              >
                <span
                  className="hero-mobile-dot"
                  style={{ backgroundColor: project.accent }}
                  aria-hidden="true"
                />
                <span>{project.title.split(' — ')[0]}</span>
              </Link>
            ))}
          </div>

          <div className="hero-scroll-cue" aria-hidden="true">
            <span className="hero-scroll-line" />
          </div>
        </div>
      </SectionShell>
    </section>
  );
}
