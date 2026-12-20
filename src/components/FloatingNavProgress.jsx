import React, { useState, useEffect } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Sparkles, Compass } from 'lucide-react';

export const FloatingNavProgress = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 25 });
  const [scrollPercent, setScrollPercent] = useState(0);
  const [activeSection, setActiveSection] = useState('Portada');

  useEffect(() => {
    return scrollYProgress.on('change', (v) => {
      setScrollPercent(Math.round(v * 100));

      if (v < 0.2) setActiveSection('Portada');
      else if (v < 0.45) setActiveSection('Reto 7 Días');
      else if (v < 0.7) setActiveSection('Guía Salud');
      else setActiveSection('Catálogo');
    });
  }, [scrollYProgress]);

  return (
    <div className="fixed top-0 left-0 right-0 z-50 pointer-events-none">
      {/* Top Thin Glowing Progress Line */}
      <motion.div
        style={{ scaleX }}
        className="h-1 bg-gradient-to-r from-gano-red via-gold-400 to-gano-brown origin-left w-full shadow-[0_0_12px_rgba(212,163,66,0.8)]"
      />

      {/* Floating Glass Pill Bar */}
      <div className="max-w-7xl mx-auto px-4 pt-3 flex justify-between items-center pointer-events-auto">



      </div>
    </div>
  );
};

export default FloatingNavProgress;
