/**
 * Awwwards Cinematic — ScrollBackground (Dark Espresso & Brushed Gold Volumetric Edition)
 */
import React from 'react';
import { m, useScroll, useTransform } from 'framer-motion';
import { useMotionContext } from '../motion/MotionProvider';

export const ScrollBackground = () => {
  const { scrollYProgress } = useScroll();
  const { prefersReducedMotion } = useMotionContext();

  // Deep luxury espresso & obsidian transitions across Acts
  const backgroundColor = useTransform(
    scrollYProgress,
    [0, 0.2, 0.4, 0.6, 0.8, 1],
    [
      '#050301', // Act I: Genesis Obsidian
      '#0B0503', // Act II: Elixir Espresso
      '#110704', // Act III: 3D Biotech Lab
      '#080402', // Act IV: Luxury Showroom
      '#120805', // Act V: Empire & ROI
      '#040201', // Finale
    ]
  );

  const blob1Y = useTransform(scrollYProgress, [0, 1], prefersReducedMotion ? [0, 0] : [0, -240]);
  const blob1X = useTransform(scrollYProgress, [0, 1], prefersReducedMotion ? [0, 0] : [0, -80]);
  const blob1Rotate = useTransform(scrollYProgress, [0, 1], prefersReducedMotion ? [0, 0] : [0, 60]);
  const blob1Opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.22, 0.45, 0.4, 0.2]);

  const blob2Y = useTransform(scrollYProgress, [0, 1], prefersReducedMotion ? [0, 0] : [0, 280]);
  const blob2Opacity = useTransform(scrollYProgress, [0, 0.4, 0.8, 1], [0.18, 0.42, 0.38, 0.18]);

  const blob3Y = useTransform(scrollYProgress, [0, 1], prefersReducedMotion ? [0, 0] : [120, -180]);
  const blob3X = useTransform(scrollYProgress, [0, 1], prefersReducedMotion ? [0, 0] : [0, 100]);
  const blob3Opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.12, 0.32, 0.12]);

  return (
    <m.div
      style={{ backgroundColor }}
      className="fixed inset-0 pointer-events-none -z-10 overflow-hidden"
    >
      {/* Volumetric Reishi Crimson Halo */}
      <m.div
        style={{ y: blob1Y, x: blob1X, rotate: blob1Rotate, opacity: blob1Opacity }}
        className="absolute -top-36 -right-36 w-[38rem] h-[38rem] rounded-full bg-gradient-to-br from-[#D32F2F]/18 via-[#5C2518]/12 to-transparent blur-3xl"
      />

      {/* Volumetric Brushed Gold Halo */}
      <m.div
        style={{ y: blob2Y, opacity: blob2Opacity }}
        className="absolute top-1/3 -left-36 w-[42rem] h-[42rem] rounded-full bg-gradient-to-tr from-[#D4A342]/16 via-[#C5A880]/10 to-transparent blur-3xl"
      />

      {/* Center Warm Espresso Glow */}
      <m.div
        style={{ y: blob3Y, x: blob3X, opacity: blob3Opacity }}
        className="absolute bottom-10 right-1/4 w-[30rem] h-[30rem] rounded-full bg-gradient-to-bl from-[#D4A342]/12 via-[#5C2518]/15 to-transparent blur-3xl"
      />

      {/* Fine Architectural Grid Overlay */}
      <div
        className="absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(212,163,66,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(212,163,66,0.6) 1px, transparent 1px)',
          backgroundSize: '80px 80px',
        }}
      />
    </m.div>
  );
};

export default ScrollBackground;
