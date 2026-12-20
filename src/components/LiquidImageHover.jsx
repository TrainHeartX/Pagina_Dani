import React, { useState } from 'react';
import { m } from 'framer-motion';
import { useMotionContext } from '../motion/MotionProvider';
import { SPRINGS } from '../motion/constants';

export const LiquidImageHover = ({ src, alt, className = '' }) => {
  const [isHovered, setIsHovered] = useState(false);
  const { prefersReducedMotion } = useMotionContext();

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`relative overflow-hidden rounded-2xl group ${className}`}
    >
      <m.img
        src={src}
        alt={alt}
        animate={
          isHovered && !prefersReducedMotion
            ? {
                scale: 1.07,
                filter: [
                  'contrast(100%) brightness(100%) saturate(100%)',
                  'contrast(115%) brightness(108%) saturate(110%) hue-rotate(4deg)',
                  'contrast(106%) brightness(103%) saturate(105%)'
                ]
              }
            : { scale: 1, filter: 'contrast(100%) brightness(100%) saturate(100%)' }
        }
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="w-full h-full object-cover will-change-transform gpu-accelerated"
      />

      {/* Ripple & Specular Liquid Wave Overlay */}
      {isHovered && !prefersReducedMotion && (
        <>
          <m.div
            initial={{ opacity: 0, scale: 0.75 }}
            animate={{ opacity: [0.4, 0], scale: [0.75, 1.85] }}
            transition={{ duration: 1.1, repeat: Infinity, ease: 'easeOut' }}
            className="absolute inset-0 bg-gradient-to-tr from-gold-400/25 via-white/10 to-gano-red/20 pointer-events-none rounded-2xl mix-blend-overlay"
          />
          <m.div
            initial={{ opacity: 0, x: '-100%' }}
            animate={{ opacity: [0, 0.35, 0], x: ['-100%', '100%'] }}
            transition={{ duration: 1.2, repeat: Infinity, repeatDelay: 0.5, ease: 'easeInOut' }}
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent pointer-events-none skew-x-12"
          />
        </>
      )}
    </div>
  );
};

export default LiquidImageHover;

