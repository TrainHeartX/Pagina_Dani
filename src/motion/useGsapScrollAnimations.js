/**
 * useGsapScrollAnimations — Motor central de animaciones de scroll tipo GTA VI
 * 
 * Implementa los mismos patrones extraídos del sitio rockstargames.com/VI:
 *   • useParallaxScrub    — parallax multicapa (data-speed="0.97")
 *   • usePinnedSection    — sección fija mientras el contenido fluye
 *   • useClipPathReveal   — reveal diagonal con polygon clip-path
 *   • useAutoAlphaReveal  — fade in cinematográfico con autoAlpha
 *   • useScaleZoomScrub   — scale 1→1.1 sincronizado con scroll
 *   • useStaggerReveal    — entrada escalonada de hijos
 *   • useCountUp          — contadores numéricos animados
 *   • useQuickToMouseFollow — cursor suavizado con quickTo
 */
import { useEffect, useRef, useCallback } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Registrar plugin una sola vez
gsap.registerPlugin(ScrollTrigger);

// Curva de ease exacta usada por Rockstar GTA VI
const GTA_EASE = 'power3.out';
const GTA_EASE_SCRUB = 'none'; // scrub siempre usa none

// ─────────────────────────────────────────────────────────────────────────────
// 1. Parallax multicapa — equivale a data-speed="0.97" del DOM de GTA VI
// ─────────────────────────────────────────────────────────────────────────────
/**
 * @param {React.RefObject} ref — elemento a animar
 * @param {number} speed — 0 = sin parallax, 1 = velocidad completa (default 0.3)
 * @param {string} direction — 'y' | 'x'
 */
export function useParallaxScrub(ref, speed = 0.3, direction = 'y') {
  useEffect(() => {
    if (!ref.current) return;
    const el = ref.current;
    const distance = 120 * speed;

    const tween = gsap.fromTo(
      el,
      { [direction]: -distance },
      {
        [direction]: distance,
        ease: GTA_EASE_SCRUB,
        scrollTrigger: {
          trigger: el,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.1,
          invalidateOnRefresh: true,
        },
      }
    );

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [ref, speed, direction]);
}

// ─────────────────────────────────────────────────────────────────────────────
// 2. Sección Pinned + Zoom — exactamente como GTA VI "Scrollmation"
//    pin:true, pinSpacing:false, scrub:true, scale 1→1.1
// ─────────────────────────────────────────────────────────────────────────────
/**
 * @param {React.RefObject} pinRef      — elemento que se va a pinear
 * @param {React.RefObject} triggerRef  — trigger del scroll
 * @param {React.RefObject} endRef      — elemento donde termina el pin
 * @param {React.RefObject} imageRef    — imagen interior que hace zoom
 */
export function usePinnedSection(pinRef, triggerRef, endRef, imageRef) {
  useEffect(() => {
    if (!pinRef.current || !triggerRef.current) return;

    const ctx = gsap.context(() => {
      // Pin del contenedor
      ScrollTrigger.create({
        trigger: triggerRef.current,
        start: 'top top',
        end: () => `+=${endRef?.current?.offsetHeight || window.innerHeight * 3}`,
        pin: pinRef.current,
        pinSpacing: false,
        scrub: true,
        invalidateOnRefresh: true,
      });

      // Zoom de imagen al hacer scroll
      if (imageRef?.current) {
        gsap.fromTo(
          imageRef.current,
          { scale: 1 },
          {
            scale: 1.12,
            ease: GTA_EASE_SCRUB,
            scrollTrigger: {
              trigger: triggerRef.current,
              start: 'top top',
              end: () => `+=${endRef?.current?.offsetHeight || window.innerHeight * 2}`,
              scrub: 0.1,
              invalidateOnRefresh: true,
            },
          }
        );
      }
    });

    return () => ctx.revert();
  }, [pinRef, triggerRef, endRef, imageRef]);
}

// ─────────────────────────────────────────────────────────────────────────────
// 3. Clip-path diagonal reveal — exactamente como GTA VI
//    polygon(0% 0%, calc(100% - 4vh) 0%, 100% 100%, 0% 100%)
// ─────────────────────────────────────────────────────────────────────────────
export function useClipPathReveal(ref, { delay = 0, scrub = false } = {}) {
  useEffect(() => {
    if (!ref.current) return;
    const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;

    const el = ref.current;
    const tween = gsap.fromTo(
      el,
      {
        clipPath: isMobile ? 'none' : 'polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)',
        opacity: 0,
        y: isMobile ? 30 : 0,
      },
      {
        clipPath: isMobile ? 'none' : 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
        opacity: 1,
        y: 0,
        duration: scrub ? undefined : (isMobile ? 0.45 : 1.2),
        ease: scrub ? GTA_EASE_SCRUB : GTA_EASE,
        delay,
        scrollTrigger: {
          trigger: el,
          start: isMobile ? 'top 92%' : 'top 85%',
          end: scrub ? 'top 20%' : undefined,
          scrub: scrub ? 0.1 : false,
          toggleActions: scrub ? undefined : (isMobile ? 'play none none none' : 'play none none reverse'),
          once: isMobile ? true : false,
        },
      }
    );

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [ref, delay, scrub]);
}

// ─────────────────────────────────────────────────────────────────────────────
// 4. Diagonal clip reveal — el borde cortado diagonal de GTA VI
// ─────────────────────────────────────────────────────────────────────────────
export function useDiagonalReveal(ref, { delay = 0 } = {}) {
  useEffect(() => {
    if (!ref.current) return;
    const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;

    const el = ref.current;
    const tween = gsap.fromTo(
      el,
      { clipPath: isMobile ? 'none' : 'polygon(0% 0%, calc(100% - 8vw) 0%, 100% 100%, 0% 100%)', opacity: 0, x: isMobile ? -20 : -40 },
      {
        clipPath: isMobile ? 'none' : 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
        opacity: 1,
        x: 0,
        duration: isMobile ? 0.45 : 1.4,
        ease: GTA_EASE,
        delay,
        scrollTrigger: {
          trigger: el,
          start: isMobile ? 'top 92%' : 'top 80%',
          toggleActions: isMobile ? 'play none none none' : 'play none none reverse',
          once: isMobile ? true : false,
        },
      }
    );

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [ref, delay]);
}

// ─────────────────────────────────────────────────────────────────────────────
// 5. autoAlpha reveal (opacity + visibility) — estándar GTA VI
// ─────────────────────────────────────────────────────────────────────────────
export function useAutoAlphaReveal(ref, { y = 50, duration = 1.0, delay = 0, scrub = false } = {}) {
  useEffect(() => {
    if (!ref.current) return;
    const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;

    const el = ref.current;
    const tween = gsap.fromTo(
      el,
      { autoAlpha: 0, y: isMobile ? Math.min(y, 25) : y },
      {
        autoAlpha: 1,
        y: 0,
        duration: scrub ? undefined : (isMobile ? 0.4 : duration),
        ease: scrub ? GTA_EASE_SCRUB : GTA_EASE,
        delay,
        scrollTrigger: {
          trigger: el,
          start: isMobile ? 'top 92%' : 'top 85%',
          end: scrub ? 'top 20%' : undefined,
          scrub: scrub ? 0.1 : false,
          toggleActions: scrub ? undefined : (isMobile ? 'play none none none' : 'play none none reverse'),
          once: isMobile ? true : false,
        },
      }
    );

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [ref, y, duration, delay, scrub]);
}

// ─────────────────────────────────────────────────────────────────────────────
// 6. Scale Zoom Scrubbed — scale 1→1.1 sincronizado con scroll (GTA VI hero)
// ─────────────────────────────────────────────────────────────────────────────
export function useScaleZoomScrub(ref, { from = 1, to = 1.1 } = {}) {
  useEffect(() => {
    if (!ref.current) return;

    const tween = gsap.fromTo(
      ref.current,
      { scale: from },
      {
        scale: to,
        ease: GTA_EASE_SCRUB,
        scrollTrigger: {
          trigger: ref.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.1,
          invalidateOnRefresh: true,
        },
      }
    );

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [ref, from, to]);
}

// ─────────────────────────────────────────────────────────────────────────────
// 7. Stagger Reveal — entrada escalonada de hijos (GTA VI stagger)
// ─────────────────────────────────────────────────────────────────────────────
export function useStaggerReveal(containerRef, { stagger = 0.12, y = 40, delay = 0 } = {}) {
  useEffect(() => {
    if (!containerRef.current) return;
    const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;

    const children = containerRef.current.children;
    if (!children.length) return;

    gsap.set(children, { autoAlpha: 0, y: isMobile ? 20 : y });

    const tween = gsap.to(children, {
      autoAlpha: 1,
      y: 0,
      duration: isMobile ? 0.45 : 0.9,
      ease: GTA_EASE,
      stagger: isMobile ? 0.05 : stagger,
      delay,
      scrollTrigger: {
        trigger: containerRef.current,
        start: isMobile ? 'top 92%' : 'top 80%',
        toggleActions: isMobile ? 'play none none none' : 'play none none reverse',
        once: isMobile ? true : false,
      },
    });

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [containerRef, stagger, y, delay]);
}

// ─────────────────────────────────────────────────────────────────────────────
// 8. Count Up — contadores numéricos animados al scroll
// ─────────────────────────────────────────────────────────────────────────────
export function useCountUp(ref, targetValue, { duration = 2.0, prefix = '', suffix = '' } = {}) {
  useEffect(() => {
    if (!ref.current) return;

    const obj = { value: 0 };
    const el = ref.current;

    const tween = gsap.to(obj, {
      value: targetValue,
      duration,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 80%',
        once: true,
      },
      onUpdate: () => {
        el.textContent = `${prefix}${Math.round(obj.value).toLocaleString()}${suffix}`;
      },
    });

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [ref, targetValue, duration, prefix, suffix]);
}

// ─────────────────────────────────────────────────────────────────────────────
// 9. GSAP quickTo Cursor — el mismo sistema que usa GTA VI para el cursor
// ─────────────────────────────────────────────────────────────────────────────
export function useGsapCursor(cursorRef) {
  const xTo = useRef(null);
  const yTo = useRef(null);

  useEffect(() => {
    if (!cursorRef.current) return;

    // GSAP quickTo — el mismo patrón exacto del cursor de GTA VI
    xTo.current = gsap.quickTo(cursorRef.current, 'x', {
      duration: 0.35,
      ease: 'power3.out',
    });
    yTo.current = gsap.quickTo(cursorRef.current, 'y', {
      duration: 0.35,
      ease: 'power3.out',
    });

    const onMove = (e) => {
      xTo.current?.(e.clientX);
      yTo.current?.(e.clientY);
    };

    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, [cursorRef]);

  return { xTo, yTo };
}

// ─────────────────────────────────────────────────────────────────────────────
// 10. Timeline Scrubbed — timeline completa sincronizada con scroll
//     Para secuencias narrativas (el corazón del sistema GTA VI)
// ─────────────────────────────────────────────────────────────────────────────
export function useScrollTimeline(triggerRef, buildTimeline, deps = []) {
  useEffect(() => {
    if (!triggerRef.current) return;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: triggerRef.current,
        start: 'top top',
        end: `+=${window.innerHeight * 2}`,
        scrub: 1.5,
        pin: true,
        pinSpacing: true,
        invalidateOnRefresh: true,
      },
    });

    buildTimeline(tl, gsap);

    return () => {
      tl.scrollTrigger?.kill();
      tl.kill();
    };
  }, [triggerRef, ...deps]);
}

// Exportar gsap + ScrollTrigger para uso directo
export { gsap, ScrollTrigger };
export default {
  useParallaxScrub,
  usePinnedSection,
  useClipPathReveal,
  useDiagonalReveal,
  useAutoAlphaReveal,
  useScaleZoomScrub,
  useStaggerReveal,
  useCountUp,
  useGsapCursor,
  useScrollTimeline,
};
