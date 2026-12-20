/**
 * Immersive Motion Engine — MotionProvider
 * Global context providing reduced-motion detection, scroll state,
 * active section tracking, and LazyMotion optimization.
 */
import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import { LazyMotion, domAnimation, useReducedMotion, useScroll, useMotionValueEvent } from 'framer-motion';
import { BREAKPOINTS } from './constants';

const MotionContext = createContext(null);

export const useMotionContext = () => {
  const ctx = useContext(MotionContext);
  if (!ctx) throw new Error('useMotionContext must be used within <MotionProvider>');
  return ctx;
};

export const MotionProvider = ({ children, sections = [] }) => {
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();

  const [scrollState, setScrollState] = useState({
    progress: 0,
    direction: 'down',
    velocity: 0,
  });
  const [activeSection, setActiveSection] = useState(sections[0] || 'hero');
  const [viewportSize, setViewportSize] = useState({ width: 0, height: 0 });
  const [isMobile, setIsMobile] = useState(false);
  const [isTablet, setIsTablet] = useState(false);

  // ─── Scroll Tracking ──────────────────────────────────────────────────
  const prevProgress = React.useRef(0);

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const direction = latest > prevProgress.current ? 'down' : 'up';
    const progressPct = Math.round(latest * 100);
    const velocity = Math.abs(latest - prevProgress.current) * 1000;
    prevProgress.current = latest;

    setScrollState((prev) => {
      if (prev.direction === direction && prev.progress === progressPct) return prev;
      return {
        progress: progressPct,
        direction,
        velocity: Math.min(velocity, 100),
      };
    });
  });

  // ─── Section Observer ─────────────────────────────────────────────────
  useEffect(() => {
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveSection(visible[0].target.id || visible[0].target.dataset.section || 'unknown');
        }
      },
      { threshold: [0.2, 0.5, 0.8], rootMargin: '-10% 0px -10% 0px' }
    );

    sections.forEach((sectionId) => {
      const el = document.getElementById(sectionId);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [sections]);

  // ─── Viewport Tracking ────────────────────────────────────────────────
  useEffect(() => {
    const update = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      setViewportSize({ width: w, height: h });
      setIsMobile(w < BREAKPOINTS.md);
      setIsTablet(w >= BREAKPOINTS.md && w < BREAKPOINTS.lg);
    };

    update();
    window.addEventListener('resize', update, { passive: true });
    return () => window.removeEventListener('resize', update);
  }, []);

  // ─── Register Section (imperative) ────────────────────────────────────
  const registerSection = useCallback((id) => {
    // Sections are registered via props; this is a no-op hook for future extension
  }, []);

  const value = useMemo(() => ({
    prefersReducedMotion: !!prefersReducedMotion,
    scrollState,
    activeSection,
    viewportSize,
    isMobile,
    isTablet,
    registerSection,
    scrollYProgress,
  }), [prefersReducedMotion, scrollState, activeSection, viewportSize, isMobile, isTablet, registerSection, scrollYProgress]);

  return (
    <MotionContext.Provider value={value}>
      <LazyMotion features={domAnimation} strict>
        {children}
      </LazyMotion>
    </MotionContext.Provider>
  );
};

export default MotionProvider;
