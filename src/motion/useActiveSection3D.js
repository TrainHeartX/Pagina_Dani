import { useState, useEffect, useRef } from 'react';

export function useActiveSection3D() {
  const [activeSection, setActiveSection] = useState('hero');
  const [globalScrollProgress, setGlobalScrollProgress] = useState(0);
  const rafRef = useRef(null);
  const lastProgress = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      if (rafRef.current) return;

      rafRef.current = requestAnimationFrame(() => {
        rafRef.current = null;
        const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
        if (totalScroll > 0) {
          const newProgress = Math.min(1, Math.max(0, window.scrollY / totalScroll));
          // Only trigger state update if progress shifted by more than 1% to avoid main-thread thrashing
          if (Math.abs(newProgress - lastProgress.current) >= 0.01) {
            lastProgress.current = newProgress;
            setGlobalScrollProgress(newProgress);
          }
        }
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    // IntersectionObserver to detect which section is currently in view
    const sectionElements = document.querySelectorAll('[data-section-3d]');
    if (sectionElements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const sectionId = entry.target.getAttribute('data-section-3d');
            if (sectionId) {
              setActiveSection((prev) => (prev !== sectionId ? sectionId : prev));
            }
          }
        });
      },
      { threshold: 0.35 }
    );

    sectionElements.forEach((el) => observer.observe(el));

    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      observer.disconnect();
    };
  }, []);

  return { activeSection, globalScrollProgress };
}
