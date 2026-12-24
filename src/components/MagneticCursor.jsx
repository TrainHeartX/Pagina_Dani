/**
 * Immersive Motion Engine — MagneticCursor (GTA VI Edition)
 * 
 * Upgrade: cursor principal ahora usa GSAP quickTo — el mismo sistema
 * exacto que usa rockstargames.com/VI para el cursor suavizado:
 *   const xTo = gsap.quickTo(cursor, "x", { duration: 0.35, ease: "power3.out" })
 * 
 * Features:
 * - GSAP quickTo para seguimiento ultrasuave del cursor principal
 * - Trail con RAF+lerp (más eficiente para múltiples puntos)
 * - Context-aware labels (Ver, Agregar, Arrastrar)
 * - mix-blend-mode: difference for universal visibility
 * - Auto-hide on mobile/touch and input elements
 */
import React, { useEffect, useState, useRef, useCallback } from 'react';
import { m, AnimatePresence } from 'framer-motion';
import { useMotionContext } from '../motion/MotionProvider';
import { SPRINGS, CURSOR } from '../motion/constants';
import gsap from 'gsap';

// Context detection map
const CONTEXT_MAP = {
  'button, [role="button"], .ime-button': { label: 'Ver', scale: 1.6 },
  'a[href]': { label: 'Abrir', scale: 1.4 },
  '.add-to-cart, [data-cursor="cart"]': { label: 'Agregar', scale: 1.5 },
  '[draggable], [data-cursor="drag"]': { label: 'Arrastrar', scale: 1.3 },
  'img, [data-cursor="image"]': { label: 'Ampliar', scale: 1.8 },
};

const lerp = (a, b, t) => a + (b - a) * t;

export const MagneticCursor = () => {
  const { isMobile, prefersReducedMotion } = useMotionContext();
  const [isVisible, setIsVisible] = useState(false);
  const [cursorState, setCursorState] = useState({
    x: -100, y: -100,
    isHovered: false,
    isClicking: false,
    label: '',
    scale: 1,
  });

  // Trail positions
  const [trail, setTrail] = useState(() =>
    Array.from({ length: CURSOR.trailLength }, () => ({ x: -100, y: -100 }))
  );

  // GSAP quickTo refs — sistema exacto de GTA VI
  const outerRingRef = useRef(null);
  const innerCoreRef = useRef(null);
  const xToOuter = useRef(null);
  const yToOuter = useRef(null);
  const xToInner = useRef(null);
  const yToInner = useRef(null);

  // Trail & state refs
  const mousePos = useRef({ x: -100, y: -100 });
  const trailPositions = useRef(
    Array.from({ length: CURSOR.trailLength }, () => ({ x: -100, y: -100 }))
  );
  const rafRef = useRef(null);
  const isHoveredRef = useRef(false);
  const labelRef = useRef('');
  const scaleRef = useRef(1);

  const disabled = isMobile || prefersReducedMotion;

  // ─── Detect Interactive Context ─────────────────────────────────────
  const detectContext = useCallback((target) => {
    if (!target || typeof target.closest !== 'function') return { label: '', scale: 1 };

    // Check if hovering over input/textarea — hide cursor
    if (target.closest('input, textarea, select, [contenteditable]')) {
      return { label: '', scale: 0.5, hide: true };
    }

    for (const [selector, ctx] of Object.entries(CONTEXT_MAP)) {
      if (target.closest(selector)) {
        return ctx;
      }
    }

    // Check for generic glass-panel interactives
    if (target.closest('.glass-panel, .organic-card-hover')) {
      return { label: '', scale: 1.3 };
    }

    return { label: '', scale: 1 };
  }, []);

  // ─── Inicializar GSAP quickTo (sistema GTA VI) ───────────────────
  const initGsapQuickTo = useCallback(() => {
    if (!outerRingRef.current || !innerCoreRef.current) return;
    // Outer ring: más lento, como si tuviera inercia (0.5s)
    xToOuter.current = gsap.quickTo(outerRingRef.current, 'x', { duration: 0.5, ease: 'power3.out' });
    yToOuter.current = gsap.quickTo(outerRingRef.current, 'y', { duration: 0.5, ease: 'power3.out' });
    // Inner core: más rápido, sigue casi instantáneo (0.15s)
    xToInner.current = gsap.quickTo(innerCoreRef.current, 'x', { duration: 0.15, ease: 'power3.out' });
    yToInner.current = gsap.quickTo(innerCoreRef.current, 'y', { duration: 0.15, ease: 'power3.out' });
  }, []);

  // ─── RAF Animation Loop (solo para el trail) ─────────────────────
  const animate = useCallback(() => {
    // Update trail — each point follows mouse with decay
    trailPositions.current.forEach((point, i) => {
      const target = i === 0
        ? mousePos.current
        : trailPositions.current[i - 1];
      const dampFactor = 0.14 - i * 0.013;
      point.x = lerp(point.x, target.x, dampFactor);
      point.y = lerp(point.y, target.y, dampFactor);
    });
    setTrail(trailPositions.current.map((p) => ({ x: p.x, y: p.y })));
    rafRef.current = requestAnimationFrame(animate);
  }, []);

  // ─── Event Listeners ──────────────────────────────────────────────
  useEffect(() => {
    if (disabled) return;

    // Only show on devices with fine pointer
    if (typeof window !== 'undefined' && !window.matchMedia('(pointer: fine)').matches) return;

    // Show cursor only after the first real mouse movement (avoids frozen ring at 0,0)
    let hasMoved = false;
    requestAnimationFrame(() => initGsapQuickTo());

    const handleMouseMove = (e) => {
      if (!hasMoved) {
        hasMoved = true;
        setIsVisible(true);
        requestAnimationFrame(() => initGsapQuickTo());
      }
      mousePos.current = { x: e.clientX, y: e.clientY };

      // GSAP quickTo — mueve outer ring e inner core directamente al DOM
      const isHovered_ = isHoveredRef.current;
      const size = isHovered_ ? 28 : 18;
      xToOuter.current?.(e.clientX - size);
      yToOuter.current?.(e.clientY - size);
      xToInner.current?.(e.clientX - 4);
      yToInner.current?.(e.clientY - 4);

      const ctx = detectContext(e.target);
      isHoveredRef.current = !!ctx.label || ctx.scale > 1;
      labelRef.current = ctx.label || '';
      scaleRef.current = ctx.scale || 1;

      setCursorState((prev) => ({
        ...prev,
        x: e.clientX,
        y: e.clientY,
        isHovered: isHoveredRef.current,
        label: labelRef.current,
        scale: scaleRef.current,
      }));
    };

    const handleMouseDown = () => setCursorState((p) => ({ ...p, isClicking: true }));
    const handleMouseUp = () => setCursorState((p) => ({ ...p, isClicking: false }));
    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    // Trail RAF (solo para los puntos de rastro)
    rafRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [disabled, detectContext, animate, initGsapQuickTo]);

  if (!isVisible || disabled) return null;

  const { x, y, isHovered, isClicking, label, scale } = cursorState;

  return (
    <>
      {/* ── Trail Points (RAF-based) ──────────────────────────────────── */}
      {trail.map((point, i) => (
        <div
          key={i}
          className="fixed top-0 left-0 pointer-events-none z-[998] rounded-full"
          style={{
            transform: `translate3d(${point.x - 2}px, ${point.y - 2}px, 0)`,
            width: `${5 - i * 0.45}px`,
            height: `${5 - i * 0.45}px`,
            backgroundColor: `rgba(212, 163, 66, ${0.5 - i * 0.07})`,
            mixBlendMode: 'screen',
          }}
        />
      ))}

      {/* ── Outer Ring — movido por GSAP quickTo (sistema GTA VI) ──── */}
      <div
        ref={outerRingRef}
        className="fixed top-0 left-0 rounded-full border-[1.5px] pointer-events-none z-[999] gpu-accelerated"
        style={{
          width: isHovered ? '56px' : '36px',
          height: isHovered ? '56px' : '36px',
          borderColor: isHovered ? '#D4A342' : 'rgba(197, 168, 128, 0.65)',
          opacity: isVisible ? 1 : 0,
          boxShadow: isHovered ? '0 0 20px rgba(212, 163, 66, 0.5), 0 0 40px rgba(212, 163, 66, 0.2)' : 'none',
          mixBlendMode: 'difference',
          transform: isClicking ? 'scale(0.7)' : `scale(${scale})`,
          transition: 'width 0.3s ease, height 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease, transform 0.1s ease',
        }}
      />

      {/* ── Inner Core — movido por GSAP quickTo (más rápido) ─────── */}
      <div
        ref={innerCoreRef}
        className="fixed top-0 left-0 w-2 h-2 rounded-full pointer-events-none z-[9999] gpu-accelerated"
        style={{
          background: 'radial-gradient(circle, #E5C774 0%, #D4A342 100%)',
          transform: isClicking ? 'scale(2.5)' : isHovered ? 'scale(2)' : 'scale(1)',
          transition: 'transform 0.15s ease',
          mixBlendMode: 'screen',
          boxShadow: '0 0 8px rgba(212, 163, 66, 0.8)',
        }}
      />

      {/* ── Context Label ────────────────────────────────────────────── */}
      <AnimatePresence>
        {label && (
          <m.div
            initial={{ opacity: 0, scale: 0.7, y: 5 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.7, y: 5 }}
            transition={{ type: 'spring', ...SPRINGS.snappy }}
            className="fixed pointer-events-none z-[9999] text-[9px] font-bold uppercase tracking-widest text-white"
            style={{
              left: `${x + 22}px`,
              top: `${y + 22}px`,
              mixBlendMode: 'difference',
              letterSpacing: '0.15em',
            }}
          >
            {label}
          </m.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default MagneticCursor;
