import React from 'react';
import { motion } from 'framer-motion';

export const TextRevealScroll = ({ text, className = '', highlightWord = '' }) => {
  const words = text.split(' ');

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.1
      }
    }
  };

  const wordVariants = {
    hidden: { y: '100%', opacity: 0 },
    visible: {
      y: '0%',
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1]
      }
    }
  };

  return (
    <motion.h2
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: false, amount: 0.3 }}
      className={`font-serif tracking-tight flex flex-wrap gap-x-2.5 gap-y-1 justify-center ${className}`}
    >
      {words.map((word, idx) => {
        const isHighlighted = highlightWord && word.toLowerCase().includes(highlightWord.toLowerCase());

        return (
          <span key={idx} className="overflow-hidden inline-block py-0.5">
            <motion.span
              variants={wordVariants}
              className={`inline-block ${
                isHighlighted
                  ? 'font-semibold text-gano-brown italic underline decoration-gold-400/50 decoration-wavy underline-offset-8 drop-shadow-sm'
                  : 'text-luxury-black font-light'
              }`}
            >
              {word}
            </motion.span>
          </span>
        );
      })}
    </motion.h2>
  );
};

export default TextRevealScroll;
