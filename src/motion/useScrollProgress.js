/**
 * Immersive Motion Engine — useScrollProgress
 * Normalized scroll progress hook with direction and velocity tracking.
 * Uses useMotionValueEvent to avoid unnecessary re-renders.
 */
import { useRef, useCallback, useState } from 'react';
import { useScroll, useMotionValueEvent } from 'framer-motion';

/**
 * @param {Object} options - Optional scroll target and offset
 * @param {React.RefObject} options.target - Target element ref
 * @param {string[]} options.offset - Scroll offset pair, e.g. ['start end', 'end start']
 * @returns {{ progress, direction, velocity, scrollYProgress }}
 */
export const useScrollProgress = (options = {}) => {
  const { scrollYProgress } = useScroll(options);
  const prevProgress = useRef(0);
  const [state, setState] = useState({
    progress: 0,
    direction: 'down',
    velocity: 0,
  });

  useMotionValueEvent(scrollYProgress, 'change', useCallback((latest) => {
    const dir = latest > prevProgress.current ? 'down' : 'up';
    const vel = Math.abs(latest - prevProgress.current) * 1000;
    prevProgress.current = latest;

    setState({
      progress: latest,
      direction: dir,
      velocity: Math.min(vel, 100),
    });
  }, []));

  return {
    ...state,
    scrollYProgress,
  };
};

export default useScrollProgress;
