/**
 * Immersive Motion Engine — SectionTransition
 * Animated SVG wave dividers between sections with scroll-linked color blending.
 *
 * Creates organic transitions between sections with:
 * - SVG wave/curve shapes
 * - Color blending between adjacent sections
 * - Scroll-linked wave animation
 */
import React, { useRef } from 'react';
import { m, useScroll, useTransform } from 'framer-motion';
import { useMotionContext } from '../motion/MotionProvider';

/**
 * @param {Object} props
 * @param {string} props.topColor - Background color of the section above
 * @param {string} props.bottomColor - Background color of the section below
 * @param {'wave'|'curve'|'slant'|'mountain'} props.shape - Shape of the divider
 * @param {boolean} props.flip - Flip the shape vertically
 * @param {number} props.height - Height of the divider in px
 * @param {string} props.className - Additional classes
 */
export const SectionTransition = ({
  topColor = '#FAF6F0',
  bottomColor = '#F4EBE1',
  shape = 'wave',
  flip = false,
  height = 80,
  className = '',
}) => {
  const ref = useRef(null);
  const { prefersReducedMotion } = useMotionContext();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  // Subtle wave animation via scroll
  const waveOffset = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [0, 30]
  );

  const shapes = {
    organicWave: (
      <svg
        viewBox="0 0 1440 140"
        preserveAspectRatio="none"
        className="w-full block"
        style={{ height: `${height}px` }}
      >
        <path
          d="M0,40 C280,100 560,0 840,70 C1120,140 1300,30 1440,60 L1440,140 L0,140 Z"
          fill={bottomColor}
          opacity="0.3"
        />
        <path
          d="M0,60 C180,20 420,110 680,50 C940,-10 1200,90 1440,40 L1440,140 L0,140 Z"
          fill={bottomColor}
          opacity="0.6"
        />
        <path
          d="M0,80 C240,40 480,100 720,70 C960,40 1200,90 1440,70 L1440,140 L0,140 Z"
          fill={bottomColor}
        />
      </svg>
    ),
    wave: (
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className="w-full block"
        style={{ height: `${height}px` }}
      >
        <defs>
          <linearGradient id="wave-gradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={topColor} />
            <stop offset="100%" stopColor={bottomColor} />
          </linearGradient>
        </defs>
        <path
          d="M0,60 C180,20 360,100 540,60 C720,20 900,100 1080,60 C1260,20 1380,80 1440,60 L1440,120 L0,120 Z"
          fill={bottomColor}
        />
        <path
          d="M0,80 C240,40 480,100 720,70 C960,40 1200,90 1440,70 L1440,120 L0,120 Z"
          fill={bottomColor}
          opacity="0.5"
        />
      </svg>
    ),

    curve: (
      <svg
        viewBox="0 0 1440 80"
        preserveAspectRatio="none"
        className="w-full block"
        style={{ height: `${height}px` }}
      >
        <path
          d="M0,0 Q720,120 1440,0 L1440,80 L0,80 Z"
          fill={bottomColor}
        />
      </svg>
    ),

    slant: (
      <svg
        viewBox="0 0 1440 80"
        preserveAspectRatio="none"
        className="w-full block"
        style={{ height: `${height}px` }}
      >
        <polygon points="0,80 1440,0 1440,80" fill={bottomColor} />
      </svg>
    ),

    mountain: (
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className="w-full block"
        style={{ height: `${height}px` }}
      >
        <path
          d="M0,120 L0,80 Q360,0 720,60 Q1080,120 1440,40 L1440,120 Z"
          fill={bottomColor}
        />
        <path
          d="M0,120 L0,100 Q480,40 960,80 Q1200,100 1440,60 L1440,120 Z"
          fill={bottomColor}
          opacity="0.4"
        />
      </svg>
    ),
  };

  return (
    <m.div
      ref={ref}
      style={{
        y: waveOffset,
        backgroundColor: topColor,
      }}
      className={`relative w-full overflow-hidden -mt-1 -mb-1 gpu-accelerated will-change-transform ${flip ? 'rotate-180' : ''} ${className}`}
      aria-hidden="true"
    >
      {shapes[shape] || shapes.wave}
    </m.div>
  );
};

export default SectionTransition;
