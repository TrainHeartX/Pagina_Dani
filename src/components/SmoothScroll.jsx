/**
 * Immersive Motion Engine — SmoothScroll
 * Lightweight smooth scroll wrapper using native CSS + enhanced anchor scrolling.
 * Replaces LenisSmoothScroll with proper offset-aware navigation.
 */
import React, { useEffect, useCallback } from 'react';

const NAV_HEIGHT = 72; // Height of the sticky navigation bar in pixels

export const SmoothScroll = ({ children, navHeight = NAV_HEIGHT }) => {
  // ─── Enhanced Anchor Scrolling ──────────────────────────────────────────
  // Intercepts anchor clicks and scrolls with proper offset for fixed nav
  const handleAnchorClick = useCallback((e) => {
    const anchor = e.target.closest('a[href^="#"]');
    if (!anchor) return;

    const targetId = anchor.getAttribute('href')?.slice(1);
    if (!targetId) return;

    const targetEl = document.getElementById(targetId);
    if (!targetEl) return;

    e.preventDefault();
    const targetY = targetEl.getBoundingClientRect().top + window.scrollY - navHeight;

    window.scrollTo({
      top: targetY,
      behavior: 'smooth',
    });
  }, [navHeight]);

  useEffect(() => {
    // Apply smooth scroll behavior
    document.documentElement.style.scrollBehavior = 'smooth';

    // Listen for anchor clicks
    document.addEventListener('click', handleAnchorClick, { passive: false });

    return () => {
      document.documentElement.style.scrollBehavior = 'auto';
      document.removeEventListener('click', handleAnchorClick);
    };
  }, [handleAnchorClick]);

  return <>{children}</>;
};

/**
 * Programmatic smooth scroll helper function.
 * @param {string} targetId - ID of the target element
 * @param {number} offset - Offset from the top in px
 */
export const scrollToSection = (targetId, offset = NAV_HEIGHT) => {
  const el = document.getElementById(targetId);
  if (!el) return;

  const targetY = el.getBoundingClientRect().top + window.scrollY - offset;
  window.scrollTo({
    top: targetY,
    behavior: 'smooth',
  });
};

export default SmoothScroll;
