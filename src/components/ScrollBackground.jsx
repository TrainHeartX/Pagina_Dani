/**
 * Immersive Motion Engine — ScrollBackground (Enhanced)
 * Upgraded with:
 * - Multiple gradient mesh radials with independent movement
 * - Noise texture overlay (via CSS class)
 * - Smoother cubic color transitions
 * - Organic blob shapes with parallax
 */
import React from 'react';
import { m, useScroll, useTransform } from 'framer-motion';
import { useMotionContext } from '../motion/MotionProvider';

export const ScrollBackground = () => {
  const { scrollYProgress } = useScroll();
  const { prefersReducedMotion } = useMotionContext();

  // Smooth color transitions across sections
  const backgroundColor = useTransform(
    scrollYProgress,
    [0, 0.2, 0.4, 0.6, 0.8, 1],
    [
      '#FAF6F0', // Gano Cream (Hero)
      '#F7F0E5', // Warm transition
      '#F4EBE1', // Warm Terracotta Light (Reto 7 Días)
      '#EFE3D8', // Rich Espresso Light (Catálogo)
      '#F8F3EC', // Warm Sand (Oportunidad)
      '#FAF6F0', // Back to Gano Cream
    ]
  );

  // ─── Gradient Mesh — Multiple Floating Radials ──────────────────────
  // Blob 1: Top-right — warm red glow
  const blob1Y = useTransform(scrollYProgress, [0, 1], prefersReducedMotion ? [0, 0] : [0, -200]);
  const blob1X = useTransform(scrollYProgress, [0, 1], prefersReducedMotion ? [0, 0] : [0, -60]);
  const blob1Rotate = useTransform(scrollYProgress, [0, 1], prefersReducedMotion ? [0, 0] : [0, 45]);
  const blob1Opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.2, 0.5, 0.5, 0.2]);

  // Blob 2: Bottom-left — gold accent
  const blob2Y = useTransform(scrollYProgress, [0, 1], prefersReducedMotion ? [0, 0] : [0, 250]);
  const blob2Opacity = useTransform(scrollYProgress, [0, 0.4, 0.8, 1], [0.15, 0.45, 0.45, 0.15]);

  // Blob 3: Center-right — subtle brown (new)
  const blob3Y = useTransform(scrollYProgress, [0, 1], prefersReducedMotion ? [0, 0] : [100, -150]);
  const blob3X = useTransform(scrollYProgress, [0, 1], prefersReducedMotion ? [0, 0] : [0, 80]);
  const blob3Opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.1, 0.35, 0.1]);

  // Blob 4: Top-left — very subtle cream (new)
  const blob4Y = useTransform(scrollYProgress, [0, 1], prefersReducedMotion ? [0, 0] : [0, -120]);
  const blob4Scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1.1, 0.9]);
  const blob4Opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.3, 0.5, 0.5, 0.3]);

  return (
    <m.div
      style={{ backgroundColor }}
      className="fixed inset-0 pointer-events-none -z-10 overflow-hidden noise-texture"
    >
      {/* Blob 1: Top-right warm red */}
      <m.div
        style={{
          y: blob1Y,
          x: blob1X,
          rotate: blob1Rotate,
          opacity: blob1Opacity,
        }}
        className="absolute -top-32 -right-32 w-[28rem] h-[28rem] rounded-full bg-gradient-to-br from-[#D32F2F]/12 via-[#5C2518]/6 to-transparent blur-3xl"
      />

      {/* Blob 2: Bottom-left gold */}
      <m.div
        style={{
          y: blob2Y,
          opacity: blob2Opacity,
        }}
        className="absolute top-1/2 -left-32 w-[32rem] h-[32rem] rounded-full bg-gradient-to-tr from-[#C5A880]/18 via-[#D4A342]/8 to-transparent blur-3xl"
      />

      {/* Blob 3: Center-right brown (NEW) */}
      <m.div
        style={{
          y: blob3Y,
          x: blob3X,
          opacity: blob3Opacity,
        }}
        className="absolute top-1/3 right-1/4 w-[22rem] h-[22rem] rounded-full bg-gradient-to-bl from-[#5C2518]/8 via-[#C5A880]/5 to-transparent blur-3xl"
      />

      {/* Blob 4: Top-left cream (NEW) */}
      <m.div
        style={{
          y: blob4Y,
          scale: blob4Scale,
          opacity: blob4Opacity,
        }}
        className="absolute -top-20 -left-20 w-[24rem] h-[24rem] rounded-full bg-gradient-to-br from-[#FAF6F0]/40 via-[#F4EBE1]/20 to-transparent blur-3xl"
      />

      {/* Subtle organic dot grid overlay */}
      <div 
        className="absolute inset-0 opacity-[0.02] bg-[radial-gradient(#5C2518_1px,transparent_1px)] [background-size:32px_32px]" 
      />
    </m.div>
  );
};

export default ScrollBackground;
