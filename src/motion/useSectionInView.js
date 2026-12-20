/**
 * Immersive Motion Engine — useSectionInView
 * Combines IntersectionObserver with framer-motion's useInView for
 * reliable section visibility detection and optional callback.
 */
import { useRef, useEffect, useState } from 'react';
import { useInView } from 'framer-motion';

/**
 * @param {Object} options
 * @param {number} options.threshold - Visibility threshold 0-1
 * @param {boolean} options.once - Only trigger once
 * @param {string} options.rootMargin - Root margin string
 * @param {Function} options.onEnter - Callback when section enters view
 * @param {Function} options.onExit - Callback when section exits view
 * @returns {{ ref, isInView, hasAnimated }}
 */
export const useSectionInView = ({
  threshold = 0.2,
  once = true,
  rootMargin = '-5% 0px -5% 0px',
  onEnter,
  onExit,
} = {}) => {
  const ref = useRef(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  const isInView = useInView(ref, {
    once,
    amount: threshold,
    margin: rootMargin,
  });

  useEffect(() => {
    if (isInView) {
      if (!hasAnimated) setHasAnimated(true);
      onEnter?.();
    } else {
      onExit?.();
    }
  }, [isInView]); // eslint-disable-line react-hooks/exhaustive-deps

  return { ref, isInView, hasAnimated };
};

export default useSectionInView;
