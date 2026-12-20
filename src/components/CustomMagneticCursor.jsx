import React, { useEffect, useState, useRef } from 'react';
import { motion } from 'framer-motion';

export const CustomMagneticCursor = () => {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [isHovered, setIsHovered] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const trailCanvasRef = useRef(null);

  useEffect(() => {
    // Disable custom cursor on mobile
    if (window.innerWidth < 768) return;

    setIsVisible(true);

    const handleMouseMove = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });

      // Check if hovering interactive element
      const target = e.target;
      const isInteractive = target && typeof target.closest === 'function' ? target.closest('button, a, input, select, .glass-panel, [role="button"]') : false;
      setIsHovered(!!isInteractive);
    };

    const handleMouseDown = () => setIsClicking(true);
    const handleMouseUp = () => setIsClicking(false);

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, []);

  if (!isVisible) return null;

  return (
    <>
      {/* Outer Magnetic Ring */}
      <motion.div
        animate={{
          x: position.x - (isHovered ? 28 : 18),
          y: position.y - (isHovered ? 28 : 18),
          scale: isClicking ? 0.7 : isHovered ? 1.5 : 1,
          borderColor: isHovered ? '#D4A342' : '#C5A880'
        }}
        transition={{ type: 'spring', stiffness: 400, damping: 28 }}
        className="fixed top-0 left-0 w-9 h-9 rounded-full border-2 border-gold-400/80 pointer-events-none z-[999] backdrop-blur-[1px] shadow-[0_0_15px_rgba(212,163,66,0.5)]"
      />

      {/* Inner Glowing Core Dot */}
      <motion.div
        animate={{
          x: position.x - 4,
          y: position.y - 4,
          scale: isHovered ? 2 : 1
        }}
        transition={{ type: 'spring', stiffness: 800, damping: 35 }}
        className="fixed top-0 left-0 w-2 h-2 rounded-full bg-gano-red pointer-events-none z-[9999] shadow-[0_0_10px_rgba(211,47,47,0.9)]"
      />
    </>
  );
};

export default CustomMagneticCursor;
