import { useEffect, useRef, useState } from 'react';
import portraitImg from '../assets/yaman-portrait.jpg';

const BASE_STRING_HEIGHT = 110;

export default function HangingIdCard() {
  const assemblyRef = useRef(null);
  const stringRef = useRef(null);
  const cardRef = useRef(null);

  const [isDragging, setIsDragging] = useState(false);
  const [canAnimate, setCanAnimate] = useState(false);

  const dragState = useRef({
    active: false,
    startX: 0,
    startY: 0,
    pointerId: null,
  });

  // Spring physics state for stretch (x, y) & velocity (vx, vy)
  const spring = useRef({
    x: 0,
    y: 0,
    vx: 0,
    vy: 0,
    targetX: 0,
    targetY: 0,
  });

  const tilt = useRef({ rx: 0, ry: 0, targetRx: 0, targetRy: 0 });

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setCanAnimate(!reducedMotion);
  }, []);

  useEffect(() => {
    if (!canAnimate) return;

    const finePointer = window.matchMedia('(pointer: fine)').matches;
    let rafId = 0;

    const onWindowMove = (e) => {
      if (!finePointer || dragState.current.active) return;
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      tilt.current.targetRx = -ny * 8;
      tilt.current.targetRy = nx * 11;
    };

    const tick = () => {
      const s = spring.current;

      if (!dragState.current.active) {
        // Damped spring return when released
        const stiffness = 0.14;
        const damping = 0.78;
        const ax = (s.targetX - s.x) * stiffness;
        const ay = (s.targetY - s.y) * stiffness;
        s.vx = (s.vx + ax) * damping;
        s.vy = (s.vy + ay) * damping;
        s.x += s.vx;
        s.y += s.vy;
      }

      tilt.current.rx += (tilt.current.targetRx - tilt.current.rx) * 0.08;
      tilt.current.ry += (tilt.current.targetRy - tilt.current.ry) * 0.08;

      const baseH =
        window.innerWidth <= 809 ? 72 : window.innerWidth <= 1199 ? 90 : BASE_STRING_HEIGHT;
      const currentH = Math.max(36, baseH + s.y);
      const angleRad = Math.atan2(-s.x, currentH);
      const angleDeg = (angleRad * 180) / Math.PI;
      const stretchRatio = currentH / baseH;
      const stringScaleX = Math.max(0.65, Math.min(1.15, 1 / Math.sqrt(stretchRatio)));

      if (assemblyRef.current) {
        assemblyRef.current.style.transform = `rotate(${angleDeg.toFixed(2)}deg)`;
      }

      if (stringRef.current) {
        // Hypotenuse length keeps string connected cleanly during horizontal pull
        const hyp = Math.hypot(s.x, currentH);
        stringRef.current.style.height = `${hyp.toFixed(1)}px`;
        stringRef.current.style.transform = `scaleX(${stringScaleX.toFixed(3)})`;
      }

      if (cardRef.current) {
        cardRef.current.style.transform = `perspective(1200px) rotateX(${tilt.current.rx.toFixed(
          2
        )}deg) rotateY(${tilt.current.ry.toFixed(2)}deg)`;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    if (finePointer) {
      window.addEventListener('mousemove', onWindowMove, { passive: true });
    }
    rafId = window.requestAnimationFrame(tick);

    return () => {
      if (finePointer) {
        window.removeEventListener('mousemove', onWindowMove);
      }
      window.cancelAnimationFrame(rafId);
    };
  }, [canAnimate]);

  const handlePointerDown = (e) => {
    if (!canAnimate) return;
    e.preventDefault();
    e.currentTarget.setPointerCapture?.(e.pointerId);
    dragState.current = {
      active: true,
      startX: e.clientX - spring.current.x,
      startY: e.clientY - spring.current.y,
      pointerId: e.pointerId,
    };
    setIsDragging(true);
  };

  const handlePointerMove = (e) => {
    if (!dragState.current.active) return;
    const rawX = e.clientX - dragState.current.startX;
    const rawY = e.clientY - dragState.current.startY;

    // Elastic resistance as you pull further
    const clampedX = Math.max(-140, Math.min(140, rawX * 0.78));
    const clampedY = Math.max(-36, Math.min(240, rawY * 0.78));

    spring.current.x = clampedX;
    spring.current.y = clampedY;
    spring.current.vx = 0;
    spring.current.vy = 0;
  };

  const handlePointerUp = (e) => {
    if (!dragState.current.active) return;
    e.currentTarget.releasePointerCapture?.(e.pointerId);
    dragState.current.active = false;
    spring.current.targetX = 0;
    spring.current.targetY = 0;
    setIsDragging(false);
  };

  return (
    <div className="hanging-installation" aria-label="Stretchable Student ID Card">
      <div
        ref={assemblyRef}
        className={`hanging-assembly ${isDragging ? 'is-dragging' : ''}`}
      >
        {/* Stretchable thin white string */}
        <div ref={stringRef} className="lanyard-string" aria-hidden="true" />

        {/* Metallic connector & clip */}
        <div className="lanyard-hardware" aria-hidden="true">
          <div className="hardware-crimp" />
          <div className="hardware-ring" />
          <div className="hardware-clasp" />
        </div>

        {/* Grabbable black student ID card */}
        <article
          ref={cardRef}
          className={`id-card-body ${isDragging ? 'is-grabbed' : ''}`}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          title="Drag to stretch"
        >
          <div className="id-card-slot" aria-hidden="true" />

          <header className="id-card-header">
            <div className="id-card-inst">
              <span className="id-neon-dot" aria-hidden="true" />
              <span>GGSIPU</span>
            </div>
            <span className="id-status-badge">STUDENT</span>
          </header>

          <div className="id-card-photo-wrap">
            <img
              src={portraitImg}
              alt="Yaman Chahar — GGSIPU Computer Science Engineering"
              className="id-card-photo"
              loading="lazy"
              decoding="async"
              draggable={false}
            />
          </div>

          <div className="id-card-details">
            <h2 className="id-card-name">Yaman Chahar</h2>
            <p className="id-card-role">Software Engineer / Full-Stack Developer</p>

            <div className="id-card-meta-grid">
              <div>
                <span className="id-meta-label">DEPARTMENT</span>
                <span className="id-meta-value">Computer Science Engineering</span>
              </div>
              <div>
                <span className="id-meta-label">INSTITUTION</span>
                <span className="id-meta-value">GGSIPU</span>
              </div>
            </div>
          </div>

          <div className="id-card-barcode-row" aria-hidden="true">
            <svg className="id-barcode-svg" viewBox="0 0 220 34" fill="none">
              <rect x="0" y="0" width="3" height="34" fill="#E5E7EB" />
              <rect x="6" y="0" width="1.5" height="34" fill="#E5E7EB" />
              <rect x="11" y="0" width="4" height="34" fill="#E5E7EB" />
              <rect x="18" y="0" width="2" height="34" fill="#E5E7EB" />
              <rect x="23" y="0" width="5" height="34" fill="#E5E7EB" />
              <rect x="32" y="0" width="1.5" height="34" fill="#E5E7EB" />
              <rect x="37" y="0" width="3" height="34" fill="#E5E7EB" />
              <rect x="44" y="0" width="2" height="34" fill="#E5E7EB" />
              <rect x="50" y="0" width="4.5" height="34" fill="#E5E7EB" />
              <rect x="58" y="0" width="1.5" height="34" fill="#E5E7EB" />
              <rect x="63" y="0" width="3" height="34" fill="#E5E7EB" />
              <rect x="70" y="0" width="5" height="34" fill="#E5E7EB" />
              <rect x="78" y="0" width="2" height="34" fill="#E5E7EB" />
              <rect x="84" y="0" width="1.5" height="34" fill="#E5E7EB" />
              <rect x="89" y="0" width="4" height="34" fill="#E5E7EB" />
              <rect x="97" y="0" width="2.5" height="34" fill="#E5E7EB" />
              <rect x="103" y="0" width="1.5" height="34" fill="#E5E7EB" />
              <rect x="108" y="0" width="4.5" height="34" fill="#E5E7EB" />
              <rect x="116" y="0" width="2" height="34" fill="#E5E7EB" />
              <rect x="122" y="0" width="3.5" height="34" fill="#E5E7EB" />
              <rect x="129" y="0" width="1.5" height="34" fill="#E5E7EB" />
              <rect x="134" y="0" width="5" height="34" fill="#E5E7EB" />
              <rect x="143" y="0" width="2" height="34" fill="#E5E7EB" />
              <rect x="148" y="0" width="3" height="34" fill="#E5E7EB" />
              <rect x="155" y="0" width="1.5" height="34" fill="#E5E7EB" />
              <rect x="160" y="0" width="4" height="34" fill="#E5E7EB" />
              <rect x="168" y="0" width="2" height="34" fill="#E5E7EB" />
              <rect x="174" y="0" width="3.5" height="34" fill="#E5E7EB" />
              <rect x="181" y="0" width="1.5" height="34" fill="#E5E7EB" />
              <rect x="186" y="0" width="4.5" height="34" fill="#E5E7EB" />
              <rect x="194" y="0" width="2" height="34" fill="#E5E7EB" />
              <rect x="200" y="0" width="3" height="34" fill="#E5E7EB" />
              <rect x="207" y="0" width="1.5" height="34" fill="#E5E7EB" />
              <rect x="212" y="0" width="5" height="34" fill="#E5E7EB" />
            </svg>
            <span className="id-serial">GGSIPU-CSE-2026</span>
          </div>

          <footer className="id-card-green-strip">
            <span>VERIFIED // B.TECH CSE</span>
            <span>ID #01</span>
          </footer>
        </article>
      </div>
    </div>
  );
}
