/**
 * Immersive Motion Engine — ImmersiveNav
 * Morphing navigation bar that transforms from expanded header to floating pill.
 * Features glassmorphism, section dot indicators, and integrated scroll progress.
 *
 * Replaces FloatingNavProgress with a full navigation experience.
 */
import React, { useState, useEffect, useMemo } from 'react';
import { m, useScroll, useSpring, useTransform, AnimatePresence } from 'framer-motion';
import { Sparkles, Compass } from 'lucide-react';
import { useMotionContext } from '../motion/MotionProvider';
import { SPRINGS, EASINGS, DURATIONS } from '../motion/constants';

const SCROLL_THRESHOLD = 0.03; // 3% scroll triggers compact mode

export const ImmersiveNav = ({
  sections = [
    { id: 'hero', label: 'Portada' },
    { id: 'reto', label: 'Reto 7 Días' },
    { id: 'guia', label: 'Guía Salud' },
    { id: 'catalogo', label: 'Catálogo' },
  ],
}) => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 25 });
  const { scrollState, activeSection, prefersReducedMotion } = useMotionContext();
  const [isCompact, setIsCompact] = useState(false);
  const [scrollPercent, setScrollPercent] = useState(0);

  // Track scroll for compact mode
  useEffect(() => {
    return scrollYProgress.on('change', (v) => {
      setScrollPercent(Math.round(v * 100));
      setIsCompact(v > SCROLL_THRESHOLD);
    });
  }, [scrollYProgress]);

  // Backdrop blur intensity varies with scroll velocity
  const blurIntensity = useTransform(
    scrollYProgress,
    [0, 0.1, 1],
    [8, 16, 20]
  );

  // Find active section index for dot indicator
  const activeSectionIdx = useMemo(() => {
    const idx = sections.findIndex(s => s.id === activeSection);
    return idx >= 0 ? idx : 0;
  }, [activeSection, sections]);

  // Get the active section label
  const activeSectionLabel = sections[activeSectionIdx]?.label || 'Portada';

  return (
    <div className="fixed top-0 left-0 right-0 z-50 pointer-events-none">
      {/* ── Top Progress Bar (always visible) ──────────────────────────── */}
      <m.div
        style={{ scaleX }}
        className="h-[3px] bg-gradient-to-r from-gano-red via-gold-400 to-gano-brown origin-left w-full"
      >
        {/* Glow overlay on the progress bar */}
        <div className="absolute inset-0 bg-gradient-to-r from-gano-red/60 via-gold-400/80 to-gano-brown/60 blur-[6px]" />
      </m.div>

      {/* ── Floating Navigation Pill ──────────────────────────────────── */}
      <div className="max-w-7xl mx-auto px-4 pt-3 flex justify-between items-center pointer-events-auto">



      </div>
    </div>
  );
};

export default ImmersiveNav;
