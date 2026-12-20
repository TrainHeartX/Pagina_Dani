import React, { useEffect } from 'react';

export const LenisSmoothScroll = ({ children }) => {
  useEffect(() => {
    // Add global smooth scroll behavior to html element safely
    document.documentElement.style.scrollBehavior = 'smooth';

    return () => {
      document.documentElement.style.scrollBehavior = 'auto';
    };
  }, []);

  return <>{children}</>;
};

export default LenisSmoothScroll;
