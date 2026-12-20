/**
 * Immersive Motion Engine — useMagneticElement
 * Reusable magnetic attraction effect for interactive elements.
 * Auto-disables on touch devices and reduced-motion.
 */
import { useRef, useState, useCallback, useEffect } from 'react';
import { useMotionContext } from './MotionProvider';

/**
 * @param {Object} options
 * @param {number} options.strength - Attraction strength (0-1), default 0.3
 * @param {number} options.radius - Detection radius in px, default 150
 * @param {number} options.damping - Return-to-center damping, default 0.15
 * @returns {{ ref, magneticStyle, isAttracted }}
 */
export const useMagneticElement = ({
  strength = 0.3,
  radius = 150,
  damping = 0.15,
} = {}) => {
  const ref = useRef(null);
  const rafRef = useRef(null);
  const currentPos = useRef({ x: 0, y: 0 });
  const targetPos = useRef({ x: 0, y: 0 });
  const { isMobile, prefersReducedMotion } = useMotionContext();

  const [magneticStyle, setMagneticStyle] = useState({ transform: 'translate3d(0, 0, 0)' });
  const [isAttracted, setIsAttracted] = useState(false);

  const disabled = isMobile || prefersReducedMotion;

  const lerp = (a, b, t) => a + (b - a) * t;

  const animate = useCallback(() => {
    currentPos.current.x = lerp(currentPos.current.x, targetPos.current.x, damping);
    currentPos.current.y = lerp(currentPos.current.y, targetPos.current.y, damping);

    setMagneticStyle({
      transform: `translate3d(${currentPos.current.x.toFixed(2)}px, ${currentPos.current.y.toFixed(2)}px, 0)`,
    });

    // Stop animating when close enough to target
    const dx = Math.abs(currentPos.current.x - targetPos.current.x);
    const dy = Math.abs(currentPos.current.y - targetPos.current.y);
    if (dx > 0.1 || dy > 0.1) {
      rafRef.current = requestAnimationFrame(animate);
    }
  }, [damping]);

  useEffect(() => {
    if (disabled || !ref.current) return;

    const el = ref.current;

    const handleMouseMove = (e) => {
      const rect = el.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const dx = e.clientX - centerX;
      const dy = e.clientY - centerY;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist < radius) {
        targetPos.current = {
          x: dx * strength,
          y: dy * strength,
        };
        setIsAttracted(true);
      } else {
        targetPos.current = { x: 0, y: 0 };
        setIsAttracted(false);
      }

      if (!rafRef.current) {
        rafRef.current = requestAnimationFrame(animate);
      }
    };

    const handleMouseLeave = () => {
      targetPos.current = { x: 0, y: 0 };
      setIsAttracted(false);
      if (!rafRef.current) {
        rafRef.current = requestAnimationFrame(animate);
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    el.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      el.removeEventListener('mouseleave', handleMouseLeave);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [disabled, strength, radius, animate]);

  return { ref, magneticStyle, isAttracted };
};

export default useMagneticElement;
