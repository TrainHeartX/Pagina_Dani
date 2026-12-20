/**
 * Immersive Motion Engine — useMotionConfig
 * Central hook that returns animation configurations based on context.
 * Automatically reduces animations when prefersReducedMotion is active.
 */
import { useMemo } from 'react';
import { useMotionContext } from './MotionProvider';
import { SPRINGS, EASINGS, DURATIONS, STAGGERS, SCROLL_VARIANTS, VIEWPORT } from './constants';

/**
 * @returns {Object} Motion configuration presets
 */
export const useMotionConfig = () => {
  const { prefersReducedMotion, isMobile } = useMotionContext();

  return useMemo(() => {
    const reduced = prefersReducedMotion;

    // ─── Transition Presets ─────────────────────────────────────────────
    const transitions = {
      enter: reduced
        ? { duration: 0.01 }
        : { duration: DURATIONS.normal, ease: EASINGS.outExpo },

      exit: reduced
        ? { duration: 0.01 }
        : { duration: DURATIONS.fast, ease: EASINGS.inExpo },

      hover: reduced
        ? { duration: 0.01 }
        : { type: 'spring', ...SPRINGS.snappy },

      tap: reduced
        ? { duration: 0.01 }
        : { type: 'spring', ...SPRINGS.snappy },

      scroll: reduced
        ? { duration: 0.01 }
        : { duration: DURATIONS.slow, ease: EASINGS.outExpo },

      cinematic: reduced
        ? { duration: 0.01 }
        : { duration: DURATIONS.cinematic, ease: EASINGS.outCirc },

      spring: (preset = 'gentle') => reduced
        ? { duration: 0.01 }
        : { type: 'spring', ...SPRINGS[preset] },

      stagger: (preset = 'normal') => reduced
        ? { staggerChildren: 0 }
        : { staggerChildren: STAGGERS[preset] },
    };

    // ─── Variant Presets ────────────────────────────────────────────────
    const variants = reduced
      ? Object.fromEntries(
          Object.entries(SCROLL_VARIANTS).map(([key]) => [
            key,
            { hidden: { opacity: 1 }, visible: { opacity: 1 } },
          ])
        )
      : SCROLL_VARIANTS;

    // ─── Viewport Presets ───────────────────────────────────────────────
    const viewport = VIEWPORT;

    // ─── Interaction Presets ─────────────────────────────────────────────
    const interactions = {
      hoverScale: reduced ? {} : { scale: 1.03 },
      hoverLift: reduced ? {} : { y: -6, scale: 1.015 },
      tapScale: reduced ? {} : { scale: 0.97 },
      hoverGlow: reduced ? {} : {
        boxShadow: '0 20px 50px rgba(92, 37, 24, 0.12)',
        borderColor: 'rgba(92, 37, 24, 0.15)',
      },
    };

    return {
      transitions,
      variants,
      viewport,
      interactions,
      springs: SPRINGS,
      easings: EASINGS,
      durations: DURATIONS,
      staggers: STAGGERS,
      prefersReducedMotion: reduced,
      isMobile,
    };
  }, [prefersReducedMotion, isMobile]);
};

export default useMotionConfig;
