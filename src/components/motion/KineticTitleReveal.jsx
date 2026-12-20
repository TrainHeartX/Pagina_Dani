import React from 'react';
import { motion } from 'framer-motion';

export default function KineticTitleReveal({
  text = '',
  className = '',
  as = 'h2',
  staggerDelay = 0.06,
  gradientText = false
}) {
  if (!text) return null;

  const words = text.split(' ');

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: staggerDelay,
        delayChildren: 0.1
      }
    }
  };

  const wordVariants = {
    hidden: {
      opacity: 0,
      y: 40,
      filter: 'blur(12px)',
      scale: 0.9
    },
    visible: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      scale: 1,
      transition: {
        type: 'spring',
        damping: 18,
        stiffness: 120
      }
    }
  };

  const Tag = motion[as] || motion.h2;

  return (
    <Tag
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: false, amount: 0.3 }}
      className={`inline-flex flex-wrap gap-x-2 gap-y-1 ${className}`}
    >
      {words.map((word, idx) => (
        <motion.span
          key={idx}
          variants={wordVariants}
          className={`inline-block ${
            gradientText
              ? 'text-transparent bg-clip-text bg-gradient-to-r from-gold-200 via-amber-100 to-gold-400'
              : ''
          }`}
        >
          {word}
        </motion.span>
      ))}
    </Tag>
  );
}
