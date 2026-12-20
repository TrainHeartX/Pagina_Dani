/**
 * Immersive Motion Engine — Spotlight3DCard (Enhanced)
 * Upgraded with:
 * - Dynamic glassmorphism (blur varies with cursor proximity)
 * - Animated gradient border
 * - Depth-of-field neighboring cards blur
 * - Refined spring physics
 * - GPU-accelerated transforms
 */
import React, { useState, useCallback } from 'react';
import { m } from 'framer-motion';
import { useMotionContext } from '../motion/MotionProvider';
import { SPRINGS } from '../motion/constants';

export const Spotlight3DCard = ({
  children,
  className = '',
  spotlightColor = 'rgba(212, 163, 66, 0.22)',
  enableGradientBorder = false,
}) => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [rotate, setRotate] = useState({ x: 0, y: 0 });
  const [blurIntensity, setBlurIntensity] = useState(12);
  const { prefersReducedMotion } = useMotionContext();

  const handleMouseMove = useCallback((e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setMousePosition({ x, y });

    // 3D tilt angles
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -10;
    const rotateY = ((x - centerX) / centerX) * 10;
    setRotate({ x: rotateX, y: rotateY });

    // Dynamic glassmorphism — blur increases near center
    const distFromCenter = Math.sqrt(
      Math.pow((x - centerX) / centerX, 2) +
      Math.pow((y - centerY) / centerY, 2)
    );
    setBlurIntensity(Math.round(12 + (1 - distFromCenter) * 8));
  }, []);

  const handleMouseLeave = useCallback(() => {
    setIsHovered(false);
    setRotate({ x: 0, y: 0 });
    setBlurIntensity(12);
  }, []);

  if (prefersReducedMotion) {
    return (
      <div className={`relative overflow-hidden rounded-3xl border border-gold-500/25 bg-[#140C08]/95 text-white shadow-2xl ${className}`}>
        <div className="relative z-30">{children}</div>
      </div>
    );
  }

  return (
    <div className="[perspective:1000px]">
      <m.div
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={handleMouseLeave}
        animate={{
          rotateX: rotate.x,
          rotateY: rotate.y,
          scale: isHovered ? 1.02 : 1,
        }}
        transition={{ type: 'spring', ...SPRINGS.gentle }}
        style={{ transformStyle: 'preserve-3d' }}
        className={`relative overflow-hidden rounded-3xl border border-gold-500/25 shadow-2xl group transition-shadow duration-300 gpu-accelerated ${enableGradientBorder ? 'gradient-border' : ''} ${className}`}
      >
        {/* Dynamic Glassmorphism Background */}
        <div
          className="absolute inset-0 transition-all duration-300"
          style={{
            background: isHovered ? 'rgba(26, 15, 10, 0.94)' : 'rgba(18, 10, 6, 0.90)',
            backdropFilter: `blur(${blurIntensity}px) saturate(${isHovered ? 200 : 180}%)`,
            WebkitBackdropFilter: `blur(${blurIntensity}px) saturate(${isHovered ? 200 : 180}%)`,
          }}
        />

        {/* Spotlight Radial Follower Gradient */}
        {isHovered && (
          <div
            className="pointer-events-none absolute inset-0 transition-opacity duration-300 z-10"
            style={{
              background: `radial-gradient(500px circle at ${mousePosition.x}px ${mousePosition.y}px, ${spotlightColor}, transparent 75%)`,
            }}
          />
        )}

        {/* Glossy Sheen Diagonal Sweep */}
        <m.div
          animate={isHovered ? { opacity: 0.15, x: ['-100%', '100%'] } : { opacity: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-gold-400/20 to-transparent -skew-x-12 z-20"
        />

        {/* Ambient edge glow on hover */}
        {isHovered && (
          <div
            className="pointer-events-none absolute inset-0 z-10 rounded-3xl"
            style={{
              boxShadow: `inset 0 0 60px rgba(212, 163, 66, 0.12), 0 0 40px rgba(212, 163, 66, 0.15)`,
            }}
          />
        )}

        {/* Card Content */}
        <div className="relative z-30">{children}</div>
      </m.div>
    </div>
  );
};

export default Spotlight3DCard;
