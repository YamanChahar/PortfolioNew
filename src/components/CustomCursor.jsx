import { useEffect, useRef, useState } from 'react';

export default function CustomCursor({ active }) {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const pos = useRef({ x: -100, y: -100 });
  const dotPos = useRef({ x: -100, y: -100 });
  const ringPos = useRef({ x: -100, y: -100 });
  const inHeroRef = useRef(false);

  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [inHero, setInHero] = useState(false);
  const [hoveringInteractive, setHoveringInteractive] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) {
      setEnabled(false);
      return;
    }
    setEnabled(true);

    let rafId = 0;
    let lastTime = performance.now();

    const onMove = (e) => {
      if (dotPos.current.x < -50) {
        dotPos.current = { x: e.clientX, y: e.clientY };
        ringPos.current = { x: e.clientX, y: e.clientY };
      }
      pos.current.x = e.clientX;
      pos.current.y = e.clientY;
      setVisible(true);

      const target = e.target;
      const insideHero = Boolean(target?.closest?.('#hero'));
      if (insideHero !== inHeroRef.current) {
        inHeroRef.current = insideHero;
        setInHero(insideHero);
      }

      const isInteractive = Boolean(
        !insideHero &&
          target?.closest?.('a, button, [role="button"]') &&
          !target?.closest?.('[data-cursor="project"]')
      );
      setHoveringInteractive(isInteractive);
    };

    const onLeave = () => setVisible(false);

    const animate = (now) => {
      const dt = Math.min((now - lastTime) / 16.6667, 2.5);
      lastTime = now;

      // Subtle smooth-follow for the dot (tight & fluid at any refresh rate)
      const dotLerp = 1 - Math.pow(1 - 0.42, dt);
      dotPos.current.x += (pos.current.x - dotPos.current.x) * dotLerp;
      dotPos.current.y += (pos.current.y - dotPos.current.y) * dotLerp;

      // Smoother trailing ring outside hero
      const ringLerp = 1 - Math.pow(1 - 0.16, dt);
      ringPos.current.x += (pos.current.x - ringPos.current.x) * ringLerp;
      ringPos.current.y += (pos.current.y - ringPos.current.y) * ringLerp;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${dotPos.current.x}px, ${dotPos.current.y}px, 0) translate(-50%, -50%)`;
      }

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringPos.current.x}px, ${ringPos.current.y}px, 0) translate(-50%, -50%)`;
      }

      rafId = window.requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    rafId = window.requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={dotRef}
        className={`cursor-dot ${visible ? 'is-visible' : ''} ${
          inHero ? 'is-hero-white' : ''
        } ${active ? 'is-hidden' : ''}`}
        aria-hidden="true"
      />
      <div
        ref={ringRef}
        className={`cursor-ring ${visible && !inHero ? 'is-visible' : ''} ${
          active ? 'is-project' : hoveringInteractive ? 'is-interactive' : ''
        }`}
        aria-hidden="true"
      >
        {active ? 'VIEW' : ''}
      </div>
    </>
  );
}
