/**
 * Immersive Motion Engine — ScrollReveal
 * Drop-in replacement for ScrollySection with CSS scroll-driven animations
 * + framer-motion fallback for unsupported browsers.
 *
 * Uses native CSS `animation-timeline: view()` when available (zero JS cost)
 * and falls back to framer-motion `whileInView` otherwise.
 */
import React, { useRef, useMemo } from 'react';
import { m, useScroll, useTransform } from 'framer-motion';
import { useMotionContext } from '../motion/MotionProvider';
import { SCROLL_VARIANTS, EASINGS, DURATIONS, SPRINGS } from '../motion/constants';

// Detect native CSS scroll-driven animation support
const supportsScrollTimeline = typeof CSS !== 'undefined' && CSS.supports?.('animation-timeline: view()');

// Map variant names to CSS utility classes
const CSS_CLASS_MAP = {
  fadeUp: 'scroll-fade-up',
  fadeScale: 'scroll-fade-scale',
  slideLeft: 'scroll-slide-left',
  slideRight: 'scroll-slide-right',
  clipReveal: 'scroll-clip-reveal',
  scaleRotate: 'scroll-scale-rotate',
};

/**
 * @param {Object} props
 * @param {React.ReactNode} props.children
 * @param {'fadeUp'|'fadeScale'|'slideLeft'|'slideRight'|'clipReveal'|'scaleRotate'} props.variant
 * @param {string} props.className
 * @param {string} props.id
 * @param {boolean} props.enableParallax - Enable parallax depth effect
 * @param {number} props.parallaxDepth - Parallax depth 0-1
 * @param {boolean} props.stagger - Enable stagger for children (CSS only)
 * @param {boolean} props.once - Only animate once (framer fallback only)
 * @param {number} props.delay - Delay in seconds (framer fallback only)
 * @param {'section'|'div'|'article'} props.as - HTML element type
 */
export const ScrollReveal = ({
  children,
  variant = 'fadeUp',
  className = '',
  id = '',
  enableParallax = false,
  parallaxDepth = 0.3,
  stagger = false,
  once = true,
  delay = 0,
  as = 'section',
}) => {
  const containerRef = useRef(null);
  const { prefersReducedMotion, isMobile } = useMotionContext();

  // Parallax transforms (framer-motion based, always available)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const shouldParallax = enableParallax && !isMobile && !prefersReducedMotion;
  const parallaxY = useTransform(
    scrollYProgress,
    [0, 1],
    shouldParallax ? [parallaxDepth * 80, -parallaxDepth * 80] : [0, 0]
  );
  const parallaxScale = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    shouldParallax ? [1 - parallaxDepth * 0.05, 1, 1 - parallaxDepth * 0.05] : [1, 1, 1]
  );

  // Decide rendering strategy
  const useNativeCSS = supportsScrollTimeline && !prefersReducedMotion;

  // Build CSS classes for native path
  const cssClasses = useMemo(() => {
    if (!useNativeCSS) return className;
    const variantClass = CSS_CLASS_MAP[variant] || CSS_CLASS_MAP.fadeUp;
    const staggerClass = stagger ? 'scroll-stagger' : '';
    return `${variantClass} ${staggerClass} ${className}`.trim();
  }, [useNativeCSS, variant, stagger, className]);

  // Framer-motion variants for fallback path
  const framerVariants = SCROLL_VARIANTS[variant] || SCROLL_VARIANTS.fadeUp;
  const Tag = as === 'article' ? 'article' : as === 'div' ? 'div' : 'section';
  const MotionTag = m[Tag] || m.section;

  if (prefersReducedMotion) {
    // No animation at all
    return (
      <Tag ref={containerRef} id={id} className={`relative ${className}`}>
        {children}
      </Tag>
    );
  }

  if (useNativeCSS) {
    // ─── Native CSS Scroll-Driven Path ─────────────────────────────────
    return (
      <Tag ref={containerRef} id={id} className={`relative ${cssClasses}`}>
        {shouldParallax ? (
          <m.div
            style={{ y: parallaxY, scale: parallaxScale }}
            className="will-change-transform"
          >
            {children}
          </m.div>
        ) : (
          children
        )}
      </Tag>
    );
  }

  // ─── Framer-Motion Fallback Path ──────────────────────────────────────
  return (
    <Tag ref={containerRef} id={id} className={`relative overflow-hidden ${className}`}>
      <MotionTag
        initial="hidden"
        whileInView="visible"
        viewport={{ once: isMobile ? true : once, amount: isMobile ? 0.05 : 0.15 }}
        variants={framerVariants}
        transition={{
          duration: isMobile ? 0.4 : DURATIONS.slow,
          ease: EASINGS.outExpo,
          delay: isMobile ? Math.min(delay, 0.1) : delay,
        }}
        style={shouldParallax ? { y: parallaxY, scale: parallaxScale } : {}}
        className="will-change-transform"
      >
        {children}
      </MotionTag>
    </Tag>
  );
};

/**
 * ScrollRevealCard — Individual card with scroll reveal + hover effects.
 * Drop-in replacement for ScrollyCard.
 */
export const ScrollRevealCard = ({
  children,
  className = '',
  delay = 0,
  variant = 'fadeUp',
}) => {
  const { prefersReducedMotion, isMobile } = useMotionContext();
  const framerVariants = SCROLL_VARIANTS[variant] || SCROLL_VARIANTS.fadeUp;

  if (prefersReducedMotion) {
    return <div className={`organic-card-hover ${className}`}>{children}</div>;
  }

  return (
    <m.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: isMobile ? 0.05 : 0.15 }}
      variants={framerVariants}
      transition={{
        duration: isMobile ? 0.35 : DURATIONS.normal,
        delay: isMobile ? Math.min(delay, 0.1) : delay,
        ease: EASINGS.outExpo,
      }}
      whileHover={isMobile ? {} : {
        y: -6,
        scale: 1.015,
        transition: { type: 'spring', ...SPRINGS.snappy },
      }}
      className={`organic-card-hover will-change-transform ${className}`}
    >
      {children}
    </m.div>
  );
};

export default ScrollReveal;
