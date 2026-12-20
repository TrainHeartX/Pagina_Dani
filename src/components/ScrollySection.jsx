import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export const ScrollySection = ({
  children,
  className = '',
  id = '',
  stickyContent = null,
  enableParallax = true
}) => {
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start']
  });

  // GTA VI Style Scroll-linked Transformations (Inertial zoom + Y-parallax)
  const scale = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.94, 1.04, 1.04, 0.96]);
  const opacity = useTransform(scrollYProgress, [0, 0.15, 0.85, 1], [0.4, 1, 1, 0.6]);
  const translateY = useTransform(scrollYProgress, [0, 0.4, 0.8, 1], [50, 0, 0, -40]);

  return (
    <section
      ref={containerRef}
      id={id}
      className={`relative py-12 md:py-20 overflow-hidden ${className}`}
    >
      {stickyContent && (
        <div className="sticky top-20 z-10 mb-8 pointer-events-none">
          {stickyContent}
        </div>
      )}

      <motion.div
        style={enableParallax ? { scale, opacity, y: translateY } : {}}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="will-change-transform"
      >
        {children}
      </motion.div>
    </section>
  );
};

export const ScrollyCard = ({ children, className = '', delay = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 35, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: false, amount: 0.2 }}
      transition={{
        duration: 0.6,
        delay,
        ease: [0.16, 1, 0.3, 1]
      }}
      whileHover={{
        y: -6,
        scale: 1.015,
        transition: { duration: 0.3, ease: 'easeOut' }
      }}
      className={`organic-card-hover will-change-transform ${className}`}
    >
      {children}
    </motion.div>
  );
};

export default ScrollySection;
