/**
 * AwwwardsSceneTransition — Multi-Column Shutter Wipe + Title Interstitial
 * Inspired by Awwwards Site of the Day winners (Lusion / Unseen Studio / Monopo).
 * 5 vertical obsidian-gold panels sweep across the screen with staggered physics
 * while displaying the Roman Numeral and Chapter Title in the center.
 */
import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { CINEMA_ACTS } from './chaptersConfig';
import { playShutterTransitionSound } from '../../services/spatialAudioEngine';

export default function AwwwardsSceneTransition({ triggerKey, activeActId = 'genesis', language = 'es' }) {
  const containerRef = useRef(null);
  const colsRef = useRef([]);
  const centerBadgeRef = useRef(null);
  const isFirstRender = useRef(true);
  const [displayAct, setDisplayAct] = useState(() => CINEMA_ACTS[0]);

  useEffect(() => {
    const found = CINEMA_ACTS.find((a) => a.id === activeActId) || CINEMA_ACTS[0];
    setDisplayAct(found);

    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    if (!containerRef.current) return;
    playShutterTransitionSound();

    const container = containerRef.current;
    const cols = colsRef.current.filter(Boolean);
    const badge = centerBadgeRef.current;

    gsap.killTweensOf([container, ...cols, badge]);
    gsap.set(container, { display: 'flex' });
    gsap.set(cols, { scaleY: 0, transformOrigin: 'bottom center' });
    if (badge) {
      gsap.set(badge, { autoAlpha: 0, y: 24, scale: 0.92 });
    }

    const tl = gsap.timeline({
      onComplete: () => {
        gsap.set(container, { display: 'none' });
      },
    });

    // 1. Staggered shutter columns rise from bottom
    tl.to(cols, {
      scaleY: 1,
      duration: 0.42,
      ease: 'power4.inOut',
      stagger: 0.045,
    })
      // 2. Reveal Chapter Title Badge in center
      .to(
        badge,
        {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          duration: 0.28,
          ease: 'power3.out',
        },
        '-=0.18'
      )
      // 3. Fade out badge and lift shutter columns from top
      .to(
        badge,
        {
          autoAlpha: 0,
          y: -20,
          scale: 0.96,
          duration: 0.22,
          ease: 'power2.in',
        },
        '+=0.18'
      )
      .set(cols, { transformOrigin: 'top center' })
      .to(
        cols,
        {
          scaleY: 0,
          duration: 0.48,
          ease: 'power4.inOut',
          stagger: 0.04,
        },
        '-=0.08'
      );
  }, [triggerKey, activeActId]);

  const copy = displayAct[language] || displayAct.es;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="fixed inset-0 z-[9995] hidden pointer-events-none overflow-hidden"
    >
      {/* 5 Vertical Shutter Panels */}
      {[0, 1, 2, 3, 4].map((idx) => (
        <div
          key={idx}
          ref={(el) => {
            colsRef.current[idx] = el;
          }}
          className="relative flex-1 h-full will-change-transform"
          style={{
            background:
              idx % 2 === 0
                ? 'linear-gradient(180deg, #050301 0%, #0E0704 50%, #050301 100%)'
                : 'linear-gradient(180deg, #090503 0%, #160B06 50%, #070302 100%)',
            borderRight: idx < 4 ? '1px solid rgba(212, 163, 66, 0.14)' : 'none',
          }}
        >
          {/* Subtle vertical gold thread glow */}
          <div
            className="absolute inset-x-0 top-0 h-1"
            style={{
              background: `linear-gradient(90deg, transparent, ${displayAct.accent}, transparent)`,
            }}
          />
        </div>
      ))}

      {/* Center Interstitial Chapter Card */}
      <div
        ref={centerBadgeRef}
        className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 z-10"
      >
        <div
          className="px-4 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-[0.35em] mb-4 border"
          style={{
            color: displayAct.accent,
            borderColor: `${displayAct.accent}55`,
            background: 'rgba(10, 5, 3, 0.85)',
            boxShadow: `0 0 30px ${displayAct.accent}30`,
          }}
        >
          {displayAct.roman} // {displayAct.timecode}
        </div>

        <h2
          className="font-serif font-black tracking-tight text-white drop-shadow-[0_8px_30px_rgba(0,0,0,0.9)]"
          style={{ fontSize: 'clamp(2.2rem, 5vw, 4.2rem)' }}
        >
          {copy.title}
        </h2>

        <p className="mt-2 text-xs sm:text-sm font-light tracking-[0.2em] uppercase text-[#C5A880]">
          {copy.subtitle}
        </p>

        <div className="mt-6 flex items-center gap-3">
          <div className="w-16 h-px" style={{ background: `linear-gradient(90deg, transparent, ${displayAct.accent})` }} />
          <div className="w-2 h-2 rotate-45" style={{ background: displayAct.accent }} />
          <div className="w-16 h-px" style={{ background: `linear-gradient(270deg, transparent, ${displayAct.accent})` }} />
        </div>
      </div>
    </div>
  );
}
