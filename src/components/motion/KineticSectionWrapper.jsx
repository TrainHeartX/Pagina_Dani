/**
 * KineticSectionWrapper — GTA VI Edition v2
 *
 * Variantes GSAP disponibles:
 *   'default'        — slide-up + blur dissolve (GSAP)
 *   'clipDiagonal'   — clip-path polygon diagonal reveal
 *   'slideUp'        — autoAlpha + Y translate
 *   'fadeScale'      — opacity + scale 0.92 → 1
 *   'stagger'        — children con entrada escalonada
 *   'blurReveal'     — NUEVO: blur 20px → 0 + opacity
 *   'splitDiagonal'  — NUEVO: clip diagonal + slide lateral
 *   'parallaxBg'     — yPercent scrubbed en el fondo
 *   'rotateIn'       — NUEVO: rotateX 15° → 0 con perspectiva
 */
import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const EASE_GTA  = 'power3.out';
const EASE_EXPO = 'power4.out';

export default function KineticSectionWrapper({
  children,
  className = '',
  id = '',
  variant = 'default',
  delay = 0,
  duration = 1.1,
  staggerDelay = 0.12,
}) {
  const wrapperRef = useRef(null);

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;

    let ctx = gsap.context(() => {}, el);

    const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
    const effDuration = isMobile ? Math.min(duration, 0.45) : duration;
    const effStart = isMobile ? 'top 92%' : 'top 85%';
    const effActions = isMobile ? 'play none none none' : 'play none none reverse';

    // ── default: blur + slide ──────────────────────────────────────────────
    if (variant === 'default') {
      gsap.set(el, { autoAlpha: 0, y: isMobile ? 30 : 50, filter: isMobile ? 'none' : 'blur(8px)' });
      gsap.to(el, {
        autoAlpha: 1, y: 0, filter: isMobile ? 'none' : 'blur(0px)',
        duration: effDuration, ease: EASE_GTA, delay,
        scrollTrigger: {
          trigger: el, start: effStart,
          toggleActions: effActions,
          once: isMobile,
        },
      });
    }

    // ── clipDiagonal ───────────────────────────────────────────────────────
    else if (variant === 'clipDiagonal') {
      gsap.set(el, {
        clipPath: isMobile ? 'none' : 'polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)',
        autoAlpha: 0,
        y: isMobile ? 30 : 0,
      });
      gsap.to(el, {
        clipPath: isMobile ? 'none' : 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
        autoAlpha: 1, y: 0,
        duration: effDuration, ease: EASE_GTA, delay,
        scrollTrigger: {
          trigger: el, start: isMobile ? 'top 92%' : 'top 83%',
          toggleActions: effActions,
          once: isMobile,
        },
      });
    }

    // ── slideUp ───────────────────────────────────────────────────────────
    else if (variant === 'slideUp') {
      gsap.set(el, { autoAlpha: 0, y: isMobile ? 35 : 70 });
      gsap.to(el, {
        autoAlpha: 1, y: 0,
        duration: effDuration, ease: EASE_GTA, delay,
        scrollTrigger: {
          trigger: el, start: isMobile ? 'top 92%' : 'top 84%',
          toggleActions: effActions,
          once: isMobile,
        },
      });
    }

    // ── fadeScale ──────────────────────────────────────────────────────────
    else if (variant === 'fadeScale') {
      gsap.set(el, { autoAlpha: 0, scale: isMobile ? 0.96 : 0.90 });
      gsap.to(el, {
        autoAlpha: 1, scale: 1,
        duration: effDuration, ease: EASE_GTA, delay,
        scrollTrigger: {
          trigger: el, start: isMobile ? 'top 92%' : 'top 86%',
          toggleActions: effActions,
          once: isMobile,
        },
      });
    }

    // ── stagger ────────────────────────────────────────────────────────────
    else if (variant === 'stagger') {
      const children = el.children;
      gsap.set(children, { autoAlpha: 0, y: isMobile ? 25 : 48, scale: isMobile ? 0.98 : 0.94 });
      gsap.to(children, {
        autoAlpha: 1, y: 0, scale: 1,
        duration: effDuration, ease: 'back.out(1.4)',
        stagger: isMobile ? 0.05 : staggerDelay, delay,
        scrollTrigger: {
          trigger: el, start: isMobile ? 'top 92%' : 'top 82%',
          toggleActions: effActions,
          once: isMobile,
        },
      });
    }

    // ── blurReveal ─────────────────────────────────────────────────────────
    // Nuevo: empieza completamente borroso (blur 20px) y aparece nítido
    else if (variant === 'blurReveal') {
      gsap.set(el, { autoAlpha: 0, filter: isMobile ? 'none' : 'blur(20px)', scale: isMobile ? 0.98 : 1.04, y: isMobile ? 25 : 0 });
      gsap.to(el, {
        autoAlpha: 1, filter: isMobile ? 'none' : 'blur(0px)', scale: 1, y: 0,
        duration: effDuration, ease: EASE_EXPO, delay,
        scrollTrigger: {
          trigger: el, start: isMobile ? 'top 92%' : 'top 80%',
          toggleActions: effActions,
          once: isMobile,
        },
      });
    }

    // ── splitDiagonal ──────────────────────────────────────────────────────
    // Nuevo: clip-path diagonal + slide desde el lado
    else if (variant === 'splitDiagonal') {
      gsap.set(el, {
        clipPath: isMobile ? 'none' : 'polygon(10% 0%, 100% 0%, 90% 100%, 0% 100%)',
        autoAlpha: 0,
        x: isMobile ? -15 : -30,
      });
      gsap.to(el, {
        clipPath: isMobile ? 'none' : 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
        autoAlpha: 1, x: 0,
        duration: effDuration, ease: EASE_GTA, delay,
        scrollTrigger: {
          trigger: el, start: isMobile ? 'top 92%' : 'top 82%',
          toggleActions: effActions,
          once: isMobile,
        },
      });
    }

    // ── rotateIn ───────────────────────────────────────────────────────────
    // Nuevo: perspectiva 3D — rotateX 15° → 0
    else if (variant === 'rotateIn') {
      gsap.set(el, { autoAlpha: 0, rotateX: isMobile ? 0 : 15, y: isMobile ? 25 : 40, transformPerspective: 800 });
      gsap.to(el, {
        autoAlpha: 1, rotateX: 0, y: 0,
        duration: effDuration, ease: EASE_GTA, delay,
        scrollTrigger: {
          trigger: el, start: isMobile ? 'top 92%' : 'top 84%',
          toggleActions: effActions,
          once: isMobile,
        },
      });
    }

    // ── parallaxBg ─────────────────────────────────────────────────────────
    else if (variant === 'parallaxBg') {
      // Mueve el primer hijo (fondo) en paralelo
      const bg = el.querySelector('img, video, [data-parallax-bg]');
      if (bg) {
        gsap.to(bg, {
          yPercent: -20, ease: 'none',
          scrollTrigger: {
            trigger: el, start: 'top bottom', end: 'bottom top',
            scrub: 1.5, invalidateOnRefresh: true,
          },
        });
      }
    }

    return () => {
      ctx.revert();
      ScrollTrigger.getAll().forEach(t => {
        if (t.trigger === el) t.kill();
      });
    };
  }, [variant, delay, duration, staggerDelay]);

  return (
    <div
      ref={wrapperRef}
      id={id || undefined}
      className={className}
      style={{ willChange: 'transform, opacity' }}
    >
      {children}
    </div>
  );
}
