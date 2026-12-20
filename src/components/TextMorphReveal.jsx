/**
 * Immersive Motion Engine — TextMorphReveal
 * Cinematic text reveal with scroll-linked clip-path masking.
 * Each word reveals with a golden gradient wipe effect.
 *
 * Replaces TextRevealScroll with a more immersive scroll-driven effect.
 */
import React, { useRef } from 'react';
import { m, useScroll, useTransform } from 'framer-motion';
import { useMotionContext } from '../motion/MotionProvider';
import { EASINGS, DURATIONS, SPRINGS } from '../motion/constants';

/**
 * Individual word that reveals based on scroll progress within its allocated range.
 */
const MorphWord = ({ word, scrollYProgress, startRange, endRange, isHighlighted }) => {
  // Map this word's reveal to its allocated scroll range
  const opacity = useTransform(scrollYProgress, [startRange, endRange], [0.15, 1]);
  const clipProgress = useTransform(scrollYProgress, [startRange, endRange], [100, 0]);
  const translateY = useTransform(scrollYProgress, [startRange, endRange], [8, 0]);

  // Golden gradient sweep position
  const gradientPos = useTransform(scrollYProgress, [startRange, endRange], [-100, 100]);

  return (
    <span className="overflow-hidden inline-block py-0.5 relative">
      <m.span
        style={{
          opacity,
          y: translateY,
          clipPath: `inset(0 ${clipProgress.get?.() || 0}% 0 0)`,
        }}
        className={`inline-block ${
          isHighlighted
            ? 'font-semibold text-gano-brown italic underline decoration-gold-400/50 decoration-wavy underline-offset-8 drop-shadow-sm'
            : 'text-luxury-black font-light'
        }`}
      >
        {word}
      </m.span>

      {/* Golden gradient sweep overlay */}
      {isHighlighted && (
        <m.div
          style={{ x: gradientPos }}
          className="absolute inset-0 bg-gradient-to-r from-transparent via-gold-400/20 to-transparent pointer-events-none"
        />
      )}
    </span>
  );
};

/**
 * @param {Object} props
 * @param {string} props.text - Text to reveal
 * @param {string} props.className - Additional classes
 * @param {string} props.highlightWord - Word to highlight with special styling
 * @param {boolean} props.scrollLinked - Use scroll-linked reveal (true) or whileInView stagger (false)
 */
export const TextMorphReveal = ({
  text,
  className = '',
  highlightWord = '',
  scrollLinked = true,
}) => {
  const containerRef = useRef(null);
  const { prefersReducedMotion } = useMotionContext();
  const words = text.split(' ');

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 85%', 'end 40%'],
  });

  // ─── Reduced Motion: Show everything instantly ────────────────────────
  if (prefersReducedMotion) {
    return (
      <h2 className={`font-serif tracking-tight flex flex-wrap gap-x-2.5 gap-y-1 justify-center ${className}`}>
        {words.map((word, idx) => {
          const isHighlighted = highlightWord && word.toLowerCase().includes(highlightWord.toLowerCase());
          return (
            <span key={idx} className={isHighlighted
              ? 'font-semibold text-gano-brown italic'
              : 'text-luxury-black font-light'
            }>
              {word}
            </span>
          );
        })}
      </h2>
    );
  }

  // ─── Scroll-Linked Reveal ─────────────────────────────────────────────
  if (scrollLinked) {
    return (
      <h2
        ref={containerRef}
        className={`font-serif tracking-tight flex flex-wrap gap-x-2.5 gap-y-1 justify-center ${className}`}
      >
        {words.map((word, idx) => {
          const isHighlighted = highlightWord && word.toLowerCase().includes(highlightWord.toLowerCase());
          // Distribute each word across the scroll range
          const wordStart = idx / words.length;
          const wordEnd = (idx + 1.5) / words.length; // Overlap for smoother reveal

          return (
            <MorphWord
              key={idx}
              word={word}
              scrollYProgress={scrollYProgress}
              startRange={Math.min(wordStart, 0.95)}
              endRange={Math.min(wordEnd, 1)}
              isHighlighted={isHighlighted}
            />
          );
        })}
      </h2>
    );
  }

  // ─── Stagger Fallback ─────────────────────────────────────────────────
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08, delayChildren: 0.1 },
    },
  };

  const wordVariants = {
    hidden: { y: '100%', opacity: 0, filter: 'blur(4px)' },
    visible: {
      y: '0%',
      opacity: 1,
      filter: 'blur(0px)',
      transition: { duration: DURATIONS.normal, ease: EASINGS.outExpo },
    },
  };

  return (
    <m.h2
      ref={containerRef}
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      className={`font-serif tracking-tight flex flex-wrap gap-x-2.5 gap-y-1 justify-center ${className}`}
    >
      {words.map((word, idx) => {
        const isHighlighted = highlightWord && word.toLowerCase().includes(highlightWord.toLowerCase());
        return (
          <span key={idx} className="overflow-hidden inline-block py-0.5">
            <m.span
              variants={wordVariants}
              className={`inline-block ${
                isHighlighted
                  ? 'font-semibold text-gano-brown italic underline decoration-gold-400/50 decoration-wavy underline-offset-8 drop-shadow-sm'
                  : 'text-luxury-black font-light'
              }`}
            >
              {word}
            </m.span>
          </span>
        );
      })}
    </m.h2>
  );
};

export default TextMorphReveal;
