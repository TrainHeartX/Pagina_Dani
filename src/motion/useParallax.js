/**
 * Immersive Motion Engine — useParallax
 * Reusable parallax hook with configurable depth factor.
 * Auto-disables on mobile for performance.
 */
import { useRef } from 'react';
import { useScroll, useTransform } from 'framer-motion';
import { useMotionContext } from './MotionProvider';

/**
 * @param {Object} options
 * @param {number} options.depth - Parallax depth factor (-1 to 1). Positive = moves up, negative = moves down.
 * @param {string[]} options.offset - Scroll offset pair, default ['start end', 'end start']
 * @param {boolean} options.enableOnMobile - Force-enable on mobile (default: false)
 * @returns {{ ref, y, scale, opacity }}
 */
export const useParallax = ({
  depth = 0.5,
  offset = ['start end', 'end start'],
  enableOnMobile = false,
} = {}) => {
  const ref = useRef(null);
  const { isMobile, prefersReducedMotion } = useMotionContext();
  const disabled = (isMobile && !enableOnMobile) || prefersReducedMotion;

  const { scrollYProgress } = useScroll({
    target: ref,
    offset,
  });

  // Parallax Y displacement based on depth
  const range = depth * 150; // Max parallax displacement in px
  const y = useTransform(
    scrollYProgress,
    [0, 1],
    disabled ? [0, 0] : [range, -range]
  );

  // Subtle scale based on depth
  const scaleRange = Math.abs(depth) * 0.08;
  const scale = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    disabled ? [1, 1, 1] : [1 - scaleRange, 1, 1 - scaleRange]
  );

  // Opacity fade at edges
  const opacity = useTransform(
    scrollYProgress,
    [0, 0.15, 0.85, 1],
    disabled ? [1, 1, 1, 1] : [0.4, 1, 1, 0.4]
  );

  return { ref, y, scale, opacity };
};

export default useParallax;
