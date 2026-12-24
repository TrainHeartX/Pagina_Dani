/**
 * PresentacionCinematica v2 — EXPERIENCIA INMERSIVA NIVEL GTA VI
 *
 * ═══════════════════════════════════════════════════════════════
 * TÉCNICAS APLICADAS (extraídas de rockstargames.com/VI):
 * ═══════════════════════════════════════════════════════════════
 *
 * 1.  CURTAIN REVEAL — Cortina negra con logo que se desliza al montar
 * 2.  HERO PINNED + SCRUBBED — background scale 1.15→1 + brightness scrubbed
 * 3.  CLIP-PATH DIAGONAL PER-LINE — polygon reveal línea por línea
 * 4.  AUTOALPHA STAGGER — opacidad + visibilidad con stagger 0.12s
 * 5.  PARALLAX MULTICAPA — yPercent diferente por profundidad de capa
 * 6.  HORIZONTAL TICKER — gsap.to xPercent:-50, repeat:-1
 * 7.  GSAP TIMELINE por slide — trigger individual
 * 8.  COUNT-UP NUMÉRICO — gsap.to object con onUpdate
 * 9.  GRAIN/NOISE OVERLAY — pseudo-animación CSS para textura fílmica
 * 10. SPLIT TEXT WORD BY WORD — cada palabra como span animado
 * 11. CTA SHIMMER MAGNÉTICO — shimmer en hover + scale spring
 * 12. BRIGHTNESS FILTER SCRUBBED — como el overlay de GTA VI
 * 13. SCRUBBED FADE ENTRE ESCENAS — scroll-linked cross-fade
 * 14. NÚMERO DECORATIVO GIGANTE — watermark cinematográfico
 * 15. PROGRESS DOTS — indicador de posición dentro de la presentación
 */

import React, { useRef, useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Sparkles, ShieldCheck, Award, HeartPulse, Globe2, Droplet, Star, ArrowRight, CheckCircle2 } from 'lucide-react';
import CardStackingReto from './CardStackingReto';
import HorizontalScrollFeatures from './HorizontalScrollFeatures';
import HorizontalScrollShowcase from './HorizontalScrollShowcase';
import Spotlight3DCard from './Spotlight3DCards';
import GtaScrollmationSection from './GtaScrollmationSection';
import KineticSectionWrapper from './motion/KineticSectionWrapper';

gsap.registerPlugin(ScrollTrigger);

// ─────────────────────────────────────────────────────────────────────────────
// DATOS
// ─────────────────────────────────────────────────────────────────────────────
const TICKER_ES = [
  '🌎 70+ PAÍSES', '🍄 GANODERMA LUCIDUM', '⭐ 7 DÍAS DE RETO', '🏆 25 AÑOS DE EXCELENCIA',
  '💧 200+ FITONUTRIENTES', '☕ CAFÉ & TÉ PREMIUM', '🔥 TRANSFORMA TU VIDA', '✨ BIENESTAR REAL',
];
const TICKER_EN = [
  '🌎 70+ COUNTRIES', '🍄 GANODERMA LUCIDUM', '⭐ 7-DAY CHALLENGE', '🏆 25 YEARS OF EXCELLENCE',
  '💧 200+ PHYTONUTRIENTS', '☕ PREMIUM COFFEE & TEA', '🔥 TRANSFORM YOUR LIFE', '✨ REAL WELLNESS',
];

// Colores de acento por escena
const SCENE_ACCENTS = ['#D4A342', '#C5A880', '#D32F2F', '#D4A342'];

// ─────────────────────────────────────────────────────────────────────────────
// HELPER: Split text en spans por palabra (para stagger word-by-word)
// ─────────────────────────────────────────────────────────────────────────────
function WordSplit({ text, className = '' }) {
  return (
    <span className={`word-split-container ${className}`} aria-label={text}>
      {text.split(' ').map((word, i) => (
        <span
          key={i}
          className="word-split-word"
          style={{
            display: 'inline-block',
            overflow: 'hidden',
            marginRight: '0.25em',
          }}
        >
          <span
            className="word-split-inner"
            style={{ display: 'inline-block', visibility: 'hidden' }}
          >
            {word}
          </span>
        </span>
      ))}
    </span>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// HELPER: Noise grain overlay para textura fílmica
// ─────────────────────────────────────────────────────────────────────────────
function FilmGrain({ opacity = 0.04 }) {
  return (
    <div
      className="absolute inset-0 pointer-events-none z-10 hidden md:block"
      style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E")`,
        backgroundSize: '150px 150px',
        opacity,
        mixBlendMode: 'overlay',
        animation: 'filmGrainAnim 0.12s steps(1) infinite',
      }}
    />
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// HELPER: Progress dots de navegación
// ─────────────────────────────────────────────────────────────────────────────
function ProgressDots({ total, active }) {
  return (
    <div className="hidden lg:flex fixed right-6 top-1/2 -translate-y-1/2 z-40 flex-col gap-3 pointer-events-none">
      {Array.from({ length: total }).map((_, i) => (
        <div
          key={i}
          className="transition-all duration-500"
          style={{
            width: i === active ? '24px' : '6px',
            height: '6px',
            borderRadius: '3px',
            background: i === active ? '#D4A342' : 'rgba(255,255,255,0.3)',
            boxShadow: i === active ? '0 0 10px rgba(212,163,66,0.6)' : 'none',
          }}
        />
      ))}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// COMPONENTE PRINCIPAL
// ─────────────────────────────────────────────────────────────────────────────
export default function PresentacionCinematica({
  language = 'es',
  onNavigate,
  uiTranslations = {},
  products = [],
  onAddToCart,
}) {
  const TICKER = language === 'es' ? TICKER_ES : TICKER_EN;

  const sectionRef       = useRef(null);
  const curtainRef       = useRef(null);
  const curtainTextRef   = useRef(null);
  // Hero refs
  const heroRef          = useRef(null);
  const heroBgRef        = useRef(null);
  const heroOverlayRef   = useRef(null);
  const heroTagRef       = useRef(null);
  const heroLinesRef     = useRef([]);
  const heroSubRef       = useRef(null);
  const heroCtaRef       = useRef(null);
  const heroScrollRef    = useRef(null);
  // Ticker
  const tickerInnerRef   = useRef(null);
  // Slides
  const slide1Ref = useRef(null);
  const slide2Ref = useRef(null);
  const slide3Ref = useRef(null);
  const slide4Ref = useRef(null);
  // Stats
  const statsRef         = useRef(null);
  const cardRefs         = useRef([]);
  const numberRefs       = useRef([]);

  const [activeScene, setActiveScene] = useState(0);

  // ── UNIFIED MASTER CINEMATIC TIMELINE & SCROLL ENGINE ─────────────────────
  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      // ── MASTER INTRO TIMELINE (Curtain + Hero Synchronized) ───────────────
      const introTl = gsap.timeline();

      if (curtainRef.current && curtainTextRef.current) {
        // 1. Reveal curtain branding with smooth gold elegance
        introTl.fromTo(curtainTextRef.current,
          { autoAlpha: 0, scale: 0.92, y: 30 },
          { autoAlpha: 1, scale: 1, y: 0, duration: 0.8, ease: 'power3.out' },
          0.1
        )
        // 2. Pause and then graceful exit of the splash logo
        .to(curtainTextRef.current,
          { autoAlpha: 0, y: -20, scale: 0.96, duration: 0.5, ease: 'power2.in' },
          1.4
        )
        // 3. Smooth curtain wipe upwards revealing the hero
        .to(curtainRef.current, {
          yPercent: -100,
          duration: 0.95,
          ease: 'power4.inOut',
          onComplete: () => {
            if (curtainRef.current) curtainRef.current.style.display = 'none';
          }
        }, 1.7);
      }

      // 4. Hero entrance starts in perfect harmony as the curtain starts lifting
      const heroStartTime = curtainRef.current ? 1.8 : 0.2;

      // Tagline
      if (heroTagRef.current) {
        introTl.fromTo(heroTagRef.current,
          { autoAlpha: 0, y: -20, letterSpacing: '0.45em' },
          { autoAlpha: 1, y: 0, letterSpacing: '0.28em', duration: 0.8, ease: 'power3.out' },
          heroStartTime
        );
      }

      // Title lines with clip-path reveal
      if (heroLinesRef.current.length) {
        introTl.fromTo(heroLinesRef.current,
          { autoAlpha: 0, y: 60, clipPath: 'polygon(0 100%, 100% 100%, 100% 100%, 0 100%)' },
          {
            autoAlpha: 1, y: 0,
            clipPath: 'polygon(0 0%, 100% 0%, 100% 100%, 0 100%)',
            duration: 1.0, ease: 'power3.out', stagger: 0.15,
          },
          heroStartTime + 0.15
        );
      }

      // Subtitle word-by-word
      if (heroSubRef.current) {
        const words = heroSubRef.current.querySelectorAll('.word-split-inner');
        introTl.fromTo(words,
          { autoAlpha: 0, y: 18 },
          { autoAlpha: 1, y: 0, duration: 0.6, ease: 'power3.out', stagger: 0.03 },
          heroStartTime + 0.5
        );
      }

      // CTA button
      if (heroCtaRef.current) {
        introTl.fromTo(heroCtaRef.current,
          { autoAlpha: 0, y: 25, scale: 0.9 },
          { autoAlpha: 1, y: 0, scale: 1, duration: 0.7, ease: 'back.out(1.6)' },
          heroStartTime + 0.85
        );
      }

      // Scroll indicator
      if (heroScrollRef.current) {
        introTl.fromTo(heroScrollRef.current,
          { autoAlpha: 0 },
          { autoAlpha: 1, duration: 0.8, ease: 'power2.out' },
          heroStartTime + 1.1
        );
        gsap.to(heroScrollRef.current, {
          y: 8, duration: 1.2, ease: 'power2.inOut',
          yoyo: true, repeat: -1, delay: heroStartTime + 1.4,
        });
      }

      // ── HERO SCROLL: background zoom + brightness scrubbed ────────────────
      if (heroBgRef.current) {
        gsap.fromTo(heroBgRef.current,
          { scale: 1.18, filter: 'brightness(0.35) saturate(0.5)' },
          { scale: 1.0, filter: 'brightness(0.85) saturate(1.15)',
            ease: 'none',
            scrollTrigger: {
              trigger: heroRef.current,
              start: 'top top',
              end: '+=900',
              scrub: 0.1,
              invalidateOnRefresh: true,
            },
          }
        );
      }

      // Hero overlay opacity scrubbed
      if (heroOverlayRef.current) {
        gsap.fromTo(heroOverlayRef.current,
          { opacity: 0.2 },
          { opacity: 0.82, ease: 'none',
            scrollTrigger: {
              trigger: heroRef.current,
              start: 'top top', end: '+=700', scrub: 0.1,
            },
          }
        );
      }

      // ── TICKER ────────────────────────────────────────────────────────────
      if (tickerInnerRef.current) {
        const el = tickerInnerRef.current;
        el.innerHTML = el.innerHTML + el.innerHTML;
        gsap.to(el, { xPercent: -50, ease: 'none', duration: 28, repeat: -1 });
      }

      // ── SCENE TRACKER — update active dot on scroll ──────────────────────
      [heroRef, slide1Ref, slide2Ref, slide3Ref, statsRef].forEach((ref, i) => {
        if (!ref.current) return;
        ScrollTrigger.create({
          trigger: ref.current,
          start: 'top center',
          end: 'bottom center',
          onEnter: () => setActiveScene(i),
          onEnterBack: () => setActiveScene(i),
        });
      });

      // ── SLIDE FACTORY ─────────────────────────────────────────────────────
      const animateSlide = (slideRef, direction = 'left') => {
        if (!slideRef.current) return;
        const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
        const slide = slideRef.current;
        const bgEl       = slide.querySelector('.slide-bg');
        const tagEl      = slide.querySelector('.slide-tag');
        const titleLines = slide.querySelectorAll('.slide-title-line');
        const subEl      = slide.querySelector('.slide-sub');
        const statEl     = slide.querySelector('.slide-stat');
        const numEl      = statEl?.querySelector('.stat-num');
        const ctaEl      = slide.querySelector('.slide-cta');
        const decorEl    = slide.querySelector('.slide-decor-num');
        const lineEl     = slide.querySelector('.slide-accent-line');

        const effActions = isMobile ? 'play none none none' : 'play none none reverse';
        const effStart = isMobile ? 'top 92%' : 'top 82%';

        // Background clip-path reveal + zoom
        if (bgEl) {
          gsap.fromTo(bgEl,
            { clipPath: isMobile ? 'none' : 'polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)', scale: isMobile ? 1.05 : 1.12, opacity: isMobile ? 0 : 1 },
            { clipPath: isMobile ? 'none' : 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)', scale: 1.0, opacity: 1,
              duration: isMobile ? 0.5 : 1.6, ease: 'power3.out',
              scrollTrigger: { trigger: slide, start: isMobile ? 'top 92%' : 'top 88%', toggleActions: effActions, once: isMobile }
            }
          );
          // Parallax bg
          if (!isMobile) {
            gsap.to(bgEl, {
              yPercent: -18, ease: 'none',
              scrollTrigger: {
                trigger: slide, start: 'top bottom', end: 'bottom top',
                scrub: 0.1, invalidateOnRefresh: true,
              },
            });
          }
        }

        // Accent line width expand
        if (lineEl) {
          gsap.fromTo(lineEl,
            { scaleX: 0, transformOrigin: direction === 'left' ? 'left' : 'right' },
            { scaleX: 1, duration: isMobile ? 0.4 : 0.8, ease: 'power2.out',
              scrollTrigger: { trigger: slide, start: effStart, toggleActions: effActions, once: isMobile }
            }
          );
        }

        // Tag fade-slide
        if (tagEl) {
          gsap.fromTo(tagEl,
            { autoAlpha: 0, x: direction === 'left' ? -20 : 20 },
            { autoAlpha: 1, x: 0, duration: isMobile ? 0.4 : 0.7, ease: 'power3.out',
              scrollTrigger: { trigger: slide, start: effStart, toggleActions: effActions, once: isMobile }
            }
          );
        }

        // Title lines — clip-path diagonal
        if (titleLines.length) {
          gsap.fromTo(titleLines,
            { autoAlpha: 0, y: isMobile ? 30 : 60, clipPath: isMobile ? 'none' : 'polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)' },
            { autoAlpha: 1, y: 0, clipPath: isMobile ? 'none' : 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
              duration: isMobile ? 0.45 : 1.0, ease: 'power3.out', stagger: isMobile ? 0.05 : 0.14,
              scrollTrigger: { trigger: slide, start: effStart, toggleActions: effActions, once: isMobile }
            }
          );
        }

        // Subtitle words
        if (subEl) {
          const words = subEl.querySelectorAll('.word-split-inner');
          if (words.length && !isMobile) {
            gsap.fromTo(words,
              { autoAlpha: 0, y: 18 },
              { autoAlpha: 1, y: 0, duration: 0.6, ease: 'power3.out', stagger: 0.03,
                scrollTrigger: { trigger: slide, start: 'top 74%', toggleActions: 'play none none reverse' }
              }
            );
          } else {
            gsap.fromTo(subEl,
              { autoAlpha: 0, y: isMobile ? 15 : 24 },
              { autoAlpha: 1, y: 0, duration: isMobile ? 0.4 : 0.8, ease: 'power3.out',
                scrollTrigger: { trigger: slide, start: effStart, toggleActions: effActions, once: isMobile }
              }
            );
          }
        }

        // Stat — scale pop + count-up (soporta múltiples números)
        if (statEl) {
          const numEls = statEl.querySelectorAll('.stat-num');
          gsap.fromTo(statEl,
            { autoAlpha: 0, scale: isMobile ? 0.9 : 0.75, y: isMobile ? 15 : 30 },
            { autoAlpha: 1, scale: 1, y: 0, duration: isMobile ? 0.5 : 0.9, ease: 'back.out(1.8)',
              scrollTrigger: { trigger: slide, start: effStart, once: true,
                onEnter: () => {
                  numEls.forEach((numEl) => {
                    const target = parseInt(numEl.dataset.target || '0');
                    const suffix = numEl.dataset.suffix || '';
                    const obj = { v: 0 };
                    gsap.to(obj, {
                      v: target, duration: isMobile ? 1.2 : 2.2, ease: 'power2.out',
                      onUpdate: () => { numEl.textContent = `${Math.round(obj.v)}${suffix}`; },
                    });
                  });
                },
              },
            }
          );
        }

        // CTA
        if (ctaEl) {
          gsap.fromTo(ctaEl,
            { autoAlpha: 0, y: isMobile ? 15 : 20, scale: 0.92 },
            { autoAlpha: 1, y: 0, scale: 1, duration: isMobile ? 0.4 : 0.7, ease: 'back.out(1.4)',
              scrollTrigger: { trigger: slide, start: effStart, toggleActions: effActions, once: isMobile }
            }
          );
        }

        // Decorative number
        if (decorEl) {
          gsap.fromTo(decorEl,
            { autoAlpha: 0, x: direction === 'left' ? 30 : -30 },
            { autoAlpha: 1, x: 0, duration: isMobile ? 0.6 : 1.6, ease: 'power2.out',
              scrollTrigger: { trigger: slide, start: isMobile ? 'top 95%' : 'top 90%', toggleActions: effActions, once: isMobile }
            }
          );
        }
      };

      animateSlide(slide1Ref, 'left');
      animateSlide(slide2Ref, 'right');
      animateSlide(slide3Ref, 'left');
      animateSlide(slide4Ref, 'right');

      // ── STATS GRID ────────────────────────────────────────────────────────
      if (statsRef.current) {
        const cards = statsRef.current.querySelectorAll('.stat-card');
        gsap.set(cards, { autoAlpha: 0, y: 60, scale: 0.88 });
        ScrollTrigger.create({
          trigger: statsRef.current,
          start: 'top 80%',
          once: true,
          onEnter: () => {
            gsap.to(cards, {
              autoAlpha: 1, y: 0, scale: 1,
              duration: 0.9, ease: 'back.out(1.5)', stagger: 0.1,
            });
            // Count-ups inside cards
            cards.forEach((card, i) => {
              const num = card.querySelector('.card-num');
              if (!num) return;
              const target = parseInt(num.dataset.target || '0');
              const suffix = num.dataset.suffix || '';
              const obj = { v: 0 };
              gsap.to(obj, {
                v: target, duration: 2.4, ease: 'power2.out', delay: i * 0.1,
                onUpdate: () => { num.textContent = `${Math.round(obj.v).toLocaleString()}${suffix}`; },
              });
            });
          },
        });
      }

    }, sectionRef);
    return () => ctx.revert();
  }, []);

  // ─────────────────────────────────────────────────────────────────────────
  // JSX
  // ─────────────────────────────────────────────────────────────────────────
  const accent = '#D4A342';

  return (
    <div ref={sectionRef} className="w-full" style={{ background: '#030201' }}>

      {/* ── Film grain global keyframe ──────────────────────────────────── */}
      <style>{`
        @keyframes filmGrainAnim {
          0%   { transform: translate(0, 0); }
          20%  { transform: translate(-3%, -3%); }
          40%  { transform: translate(3%, 2%); }
          60%  { transform: translate(-2%, 3%); }
          80%  { transform: translate(2%, -2%); }
          100% { transform: translate(0, 0); }
        }
        .gta-shimmer-btn::before {
          content: '';
          position: absolute;
          top: 0; left: -100%;
          width: 100%; height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.18), transparent);
          transition: left 0.55s ease;
        }
        .gta-shimmer-btn:hover::before { left: 100%; }
        .gta-shimmer-btn:hover { transform: translateY(-3px) scale(1.03); }
        .gta-shimmer-btn:active { transform: scale(0.97); transition-duration: 0.1s; }
        .hero-char { display: inline-block; }
      `}</style>

      {/* ═══ PROGRESS DOTS ════════════════════════════════════════════════ */}
      <ProgressDots total={5} active={activeScene} />

      {/* ═══ CURTAIN INTRO (Elegante, Serio y Minimalista) ═════════════════ */}
      <div
        ref={curtainRef}
        className="fixed inset-0 z-[9999] flex items-center justify-center pointer-events-none overflow-hidden"
        style={{ background: '#030201' }}
      >
        <FilmGrain opacity={0.06} />
        {/* Glow de fondo para el telón */}
        <div className="absolute w-[600px] h-[600px] rounded-full bg-[radial-gradient(circle_at_center,rgba(212,163,66,0.14),transparent_65%)] pointer-events-none" />

        <div ref={curtainTextRef} className="relative z-10 text-center select-none" style={{ visibility: 'hidden' }}>
          <div className="text-[11px] font-extrabold uppercase tracking-[0.45em] mb-4 text-[#D4A342] drop-shadow-[0_0_12px_rgba(212,163,66,0.4)]">
            ANDERSON BALLEN · DISTRIBUIDOR OFICIAL
          </div>
          <h1 className="font-serif font-black text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-gold-400 to-yellow-100 leading-none tracking-tight drop-shadow-[0_4px_25px_rgba(0,0,0,0.9)]"
            style={{ fontSize: 'clamp(2.8rem, 7.5vw, 5.5rem)' }}>
            Gano Excel
          </h1>
          <div className="flex items-center gap-4 mt-6 justify-center">
            <div className="h-px w-20" style={{ background: 'linear-gradient(90deg, transparent, #D4A342)' }} />
            <div className="w-2 h-2 rounded-full bg-[#D4A342] shadow-[0_0_10px_#D4A342]" />
            <div className="h-px w-20" style={{ background: 'linear-gradient(270deg, transparent, #D4A342)' }} />
          </div>
        </div>
      </div>

      {/* ═══ ESCENA 1: HERO FULLSCREEN ════════════════════════════════════
          Scale 1.18→1.0 + brightness 0.35→0.85 scrubbed con scroll
          Título con clip-path line-by-line
          CTA con shimmer + scale spring
          ══════════════════════════════════════════════════════════════ */}
      <div
        ref={heroRef}
        className="relative w-full overflow-hidden flex items-center md:items-end min-h-[85vh] md:min-h-screen md:h-screen"
        style={{ background: '#030201' }}
      >
        <FilmGrain opacity={0.045} />

        {/* Fondo parallax zoom */}
        <div
          ref={heroBgRef}
          className="absolute inset-0 will-change-transform"
          style={{ transformOrigin: 'center center' }}
        >
          <img
            src="./coffee_bg.png"
            alt="Gano Excel Café & Ganoderma Lucidum"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Overlay gradiente vertical */}
        <div
          ref={heroOverlayRef}
          className="absolute inset-0"
          style={{ background: 'linear-gradient(180deg, rgba(3,2,1,0.60) 0%, rgba(3,2,1,0.20) 35%, rgba(3,2,1,0.95) 100%)' }}
        />
        {/* Vignette radial */}
        <div className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse at center, transparent 25%, rgba(0,0,0,0.75) 100%)' }} />

        {/* Ambient golden aura behind text */}
        <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[700px] h-[700px] bg-[radial-gradient(circle_at_center,rgba(212,163,66,0.09),transparent_65%)] pointer-events-none" />

        {/* Lateral gradient (branding bar) */}
        <div className="absolute left-0 top-0 h-full w-1.5 z-20" style={{ background: `linear-gradient(180deg, ${accent}, #C48B36)` }} />

        {/* Content */}
        <div className="relative z-10 w-full max-w-5xl px-6 sm:px-8 md:px-16 lg:px-20 pt-16 md:pt-20 pb-12 md:pb-20">

          {/* Tagline */}
          <div ref={heroTagRef} className="flex items-center gap-3 mb-6" style={{ visibility: 'hidden' }}>
            <div className="h-px w-12" style={{ background: accent }} />
            <span className="text-[11px] font-black uppercase text-[#D4A342] tracking-[0.28em] drop-shadow-[0_0_8px_rgba(212,163,66,0.3)]">
              {language === 'es' ? 'GANO EXCEL · 25 AÑOS DE EXCELENCIA' : 'GANO EXCEL · 25 YEARS OF EXCELLENCE'}
            </span>
          </div>

          {/* Título con clip-path por línea */}
          <h2 className="font-serif leading-[1.05] mb-6 drop-shadow-[0_4px_20px_rgba(0,0,0,0.9)]" style={{ fontSize: 'clamp(2.4rem, 5.5vw, 5.2rem)', fontWeight: 900 }}>
            {(language === 'es'
              ? ['Nueva', 'Economía', 'Network']
              : ['New', 'Economy', 'Network']
            ).map((line, i) => (
              <div key={i} className="overflow-hidden leading-[1.08]">
                <div
                  ref={el => { heroLinesRef.current[i] = el; }}
                  style={{ display: 'block', visibility: 'hidden' }}
                >
                  {i === 1 ? (
                    <span style={{
                      background: `linear-gradient(135deg, ${accent} 0%, #F0D080 50%, #C48B36 100%)`,
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                    }}>{line}</span>
                  ) : (
                    <span className="text-white">{line}</span>
                  )}
                </div>
              </div>
            ))}
          </h2>

          {/* Subtítulo word-by-word */}
          <div ref={heroSubRef} className="mb-10 max-w-xl">
            <WordSplit
              text={language === 'es'
                ? 'Presente en más de 70 países. 25 años de investigación. El Ganoderma Lucidum que transforma vidas.'
                : 'Present in over 70 countries. 25 years of research. Ganoderma Lucidum that transforms lives.'
              }
              className="text-lg text-white/65 leading-relaxed font-light"
            />
          </div>

          {/* CTA */}
          <div ref={heroCtaRef} style={{ visibility: 'hidden' }}>
            {onNavigate && (
              <button
                className="gta-shimmer-btn relative overflow-hidden inline-flex items-center gap-3 px-10 py-4 rounded-xl font-extrabold uppercase text-sm tracking-wider cursor-pointer transition-all duration-300"
                style={{
                  background: `linear-gradient(135deg, ${accent} 0%, #C48B36 100%)`,
                  color: '#1E0F0B',
                  boxShadow: `0 20px 50px rgba(212,163,66,0.35)`,
                }}
                onClick={() => onNavigate('reto')}
              >
                <span>{language === 'es' ? 'Ver el Reto de 7 Días' : 'See the 7-Day Challenge'}</span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </button>
            )}
          </div>
        </div>

        {/* Scroll indicator */}
        <div
          ref={heroScrollRef}
          className="absolute bottom-10 right-10 z-10 flex flex-col items-center gap-2"
          style={{ visibility: 'hidden' }}
        >
          <span className="text-[9px] font-black uppercase tracking-[0.35em] text-white/35">Scroll</span>
          <div className="relative w-px h-16 overflow-hidden" style={{ background: 'rgba(255,255,255,0.1)' }}>
            <div className="absolute top-0 left-0 w-full h-8 rounded-full"
              style={{ background: `linear-gradient(180deg, ${accent}, transparent)` }} />
          </div>
        </div>

        {/* Badge top-right */}
        <div className="absolute top-8 right-8 z-20">
          <div className="px-4 py-2 rounded-full"
            style={{ background: 'rgba(212,163,66,0.12)', border: '1px solid rgba(212,163,66,0.3)', backdropFilter: 'blur(12px)' }}>
            <span className="text-[10px] font-black uppercase tracking-widest" style={{ color: accent }}>
              {language === 'es' ? '70+ Países' : '70+ Countries'}
            </span>
          </div>
        </div>
      </div>

      {/* ═══ TICKER DORADO ════════════════════════════════════════════════ */}
      <div className="w-full overflow-hidden py-4 border-y relative"
        style={{ background: accent, borderColor: '#C48B36' }}>
        <div ref={tickerInnerRef} className="flex items-center whitespace-nowrap">
          {TICKER.map((item, i) => (
            <span key={i} className="inline-flex items-center gap-5 px-7 text-[13px] font-black uppercase tracking-[0.13em]"
              style={{ color: '#1E0F0B' }}>
              {item}<span style={{ color: 'rgba(30,15,11,0.4)' }}>◆</span>
            </span>
          ))}
        </div>
      </div>

      {/* ═══ SLIDE 1: GANODERMA — Split Left ═════════════════════════════
          Fondo: clip-path reveal de abajo + parallax zoom
          Contenido: tag → líneas → WordSplit → stat counter
          ══════════════════════════════════════════════════════════════ */}
      <div
        ref={slide1Ref}
        className="relative w-full overflow-hidden flex items-center"
        style={{ minHeight: '100vh', background: '#080502' }}
      >
        <FilmGrain opacity={0.04} />
        <div className="slide-bg absolute inset-0 will-change-transform"
          style={{ clipPath: 'polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)' }}>
          <img src="https://images.unsplash.com/photo-1498837167922-ddd27525d352?w=1200&auto=format&fit=crop&q=88"
            alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0"
            style={{ background: 'linear-gradient(90deg, rgba(8,5,2,0.97) 38%, rgba(8,5,2,0.3) 100%)' }} />
        </div>

        {/* Content Container (Split Grid en desktop) */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 lg:px-16 py-20 pb-36 flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-16">
          
          {/* Columna Izquierda: Información y Título Monumental */}
          <div className="w-full lg:w-1/2">
            <div className="slide-accent-line h-0.5 w-20 mb-8"
              style={{ background: `linear-gradient(90deg, #C5A880, transparent)` }} />

            <span className="slide-tag block text-[11px] font-black uppercase mb-6"
              style={{ color: '#C5A880', letterSpacing: '0.3em', visibility: 'hidden' }}>
              {language === 'es' ? 'EL REY DE LOS SUPERALIMENTOS' : 'THE KING OF SUPERFOODS'}
            </span>

            <h3 className="font-serif mb-8 leading-[1.0]" style={{ fontSize: 'clamp(2.5rem, 6vw, 5.5rem)', fontWeight: 900 }}>
              {(language === 'es' ? ['Ganoderma', 'Lucidum'] : ['Ganoderma', 'Lucidum']).map((line, i) => (
                <div key={i} className="overflow-hidden">
                  <div className="slide-title-line block text-white" style={{ visibility: 'hidden' }}>
                    {i === 0 ? line : (
                      <span style={{ background: 'linear-gradient(135deg, #C5A880, #D4A342)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                        {line}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </h3>

            <div className="slide-sub mb-8">
              <WordSplit
                text={language === 'es'
                  ? 'El superalimento más potente de la naturaleza: extracto 100% soluble que desintoxica, nutre y renueva cada célula con una concentración antioxidante inigualable.'
                  : 'Nature\'s most powerful superfood: a 100% soluble extract that detoxifies, nourishes and renews every cell with unparalleled antioxidant concentration.'
                }
                className="text-base md:text-lg text-white/70 leading-relaxed font-light"
              />
            </div>

            {/* Dúo de Métricas Principales */}
            <div className="slide-stat flex flex-wrap items-end gap-8 md:gap-12" style={{ visibility: 'hidden' }}>
              <div className="inline-flex items-end gap-3">
                <span className="stat-num font-serif font-black leading-none drop-shadow-[0_0_25px_rgba(197,168,128,0.4)]" data-target="200" data-suffix="+"
                  style={{ fontSize: 'clamp(3.5rem, 7vw, 5.5rem)', color: '#C5A880' }}>
                  0+
                </span>
                <span className="text-xs font-black uppercase tracking-widest text-white/60 mb-3">
                  {language === 'es' ? 'Fitonutrientes' : 'Phytonutrients'}
                </span>
              </div>

              <div className="inline-flex items-end gap-3">
                <span className="stat-num font-serif font-black leading-none drop-shadow-[0_0_25px_rgba(212,163,66,0.6)]" data-target="150" data-suffix="+"
                  style={{ fontSize: 'clamp(3.5rem, 7vw, 5.5rem)', color: '#D4A342' }}>
                  0+
                </span>
                <span className="text-xs font-black uppercase tracking-widest text-white/60 mb-3">
                  {language === 'es' ? 'Antioxidantes' : 'Antioxidants'}
                </span>
              </div>
            </div>
          </div>

          {/* Columna Derecha: Matriz de Poder Antioxidante Comparada */}
          <div className="w-full lg:w-1/2 max-w-lg">
            <div className="relative p-6 md:p-8 rounded-3xl bg-black/55 border border-[#C5A880]/30 backdrop-blur-xl shadow-[0_25px_60px_rgba(0,0,0,0.85)] transition-all duration-500 hover:border-amber-400/50">
              {/* Badge de cabecera */}
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/10">
                <div className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-amber-300">
                  <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
                  {language === 'es' ? 'Poder Antioxidante Comparado' : 'Antioxidant Power Comparison'}
                </div>
                <span className="text-[10px] text-white/40 font-mono">VS ALIMENTOS</span>
              </div>

              {/* Barras Comparativas */}
              <div className="space-y-4">
                {/* Tomate */}
                <div>
                  <div className="flex justify-between text-xs font-medium text-white/70 mb-1">
                    <span className="flex items-center gap-1.5"><span>🍅</span> Tomate</span>
                    <span className="text-white/50 font-mono">7 Antioxidantes</span>
                  </div>
                  <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full bg-red-500/50 rounded-full" style={{ width: '7%' }} />
                  </div>
                </div>

                {/* Naranja */}
                <div>
                  <div className="flex justify-between text-xs font-medium text-white/70 mb-1">
                    <span className="flex items-center gap-1.5"><span>🍊</span> Naranja</span>
                    <span className="text-white/50 font-mono">8 Antioxidantes</span>
                  </div>
                  <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full bg-amber-500/50 rounded-full" style={{ width: '8%' }} />
                  </div>
                </div>

                {/* Brócoli */}
                <div>
                  <div className="flex justify-between text-xs font-medium text-white/70 mb-1">
                    <span className="flex items-center gap-1.5"><span>🥦</span> Brócoli</span>
                    <span className="text-white/50 font-mono">10 Antioxidantes</span>
                  </div>
                  <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-500/50 rounded-full" style={{ width: '10%' }} />
                  </div>
                </div>

                {/* Té Verde */}
                <div>
                  <div className="flex justify-between text-xs font-medium text-white/70 mb-1">
                    <span className="flex items-center gap-1.5"><span>🍵</span> Té Verde</span>
                    <span className="text-white/50 font-mono">14 Antioxidantes</span>
                  </div>
                  <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full bg-teal-500/60 rounded-full" style={{ width: '14%' }} />
                  </div>
                </div>

                {/* GANODERMA LUCIDUM (El Rey) */}
                <div className="pt-2">
                  <div className="flex justify-between text-xs font-black text-amber-300 mb-1.5">
                    <span className="flex items-center gap-1.5"><span className="text-base">🍄</span> GANODERMA LUCIDUM</span>
                    <span className="text-amber-400 font-mono font-black text-sm">150+ ANTIOXIDANTES</span>
                  </div>
                  <div className="relative h-4 w-full bg-black/60 rounded-full overflow-hidden border border-amber-400/40 p-0.5 shadow-[0_0_15px_rgba(212,163,66,0.3)]">
                    <div className="h-full w-full rounded-full bg-gradient-to-r from-amber-500 via-amber-300 to-yellow-200 gold-aura-pulse relative overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/60 to-transparent"
                        style={{ animation: 'goldBeam 2.5s infinite linear' }} />
                    </div>
                  </div>
                  <div className="flex justify-between items-center mt-2 text-[10px] text-amber-200/70 font-mono">
                    <span>👑 15x MÁS POTENTE</span>
                    <span>+200 FITONUTRIENTES ACTIVOS</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Barra animada de Comparativa Nutricional con Alimentos Cotidianos */}
        <div className="absolute bottom-0 left-0 right-0 z-20 overflow-hidden py-3 bg-[#080502]/85 backdrop-blur-md border-t border-[#C5A880]/20">
          <div className="flex items-center gap-8 whitespace-nowrap text-[11px] md:text-xs font-bold uppercase tracking-wider text-white/75"
            style={{ animation: 'tickerScroll 26s linear infinite' }}>
            <span className="flex items-center gap-2">
              <span className="text-base">🍅</span> <span>Tomate:</span> <strong className="text-amber-200">7 Antioxidantes</strong>
            </span>
            <span className="text-[#C5A880]/35">◆</span>
            <span className="flex items-center gap-2">
              <span className="text-base">🥦</span> <span>Brócoli:</span> <strong className="text-amber-200">10 Antioxidantes</strong>
            </span>
            <span className="text-[#C5A880]/35">◆</span>
            <span className="flex items-center gap-2">
              <span className="text-base">🍊</span> <span>Naranja:</span> <strong className="text-amber-200">8 Antioxidantes</strong>
            </span>
            <span className="text-[#C5A880]/35">◆</span>
            <span className="flex items-center gap-2">
              <span className="text-base">🍵</span> <span>Té Verde:</span> <strong className="text-amber-200">14 Antioxidantes</strong>
            </span>
            <span className="text-[#C5A880]/35">◆</span>
            <span className="flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r from-amber-500/20 to-amber-600/30 border border-amber-400/40 text-amber-300 font-black">
              <span className="text-base">🍄</span> <span>GANODERMA LUCIDUM:</span> <strong>150+ ANTIOXIDANTES · 200+ FITONUTRIENTES</strong>
            </span>
            <span className="text-[#C5A880]/35">◆</span>
            {/* Repetición continua */}
            <span className="flex items-center gap-2">
              <span className="text-base">🍅</span> <span>Tomate:</span> <strong className="text-amber-200">7 Antioxidantes</strong>
            </span>
            <span className="text-[#C5A880]/35">◆</span>
            <span className="flex items-center gap-2">
              <span className="text-base">🥦</span> <span>Brócoli:</span> <strong className="text-amber-200">10 Antioxidantes</strong>
            </span>
            <span className="text-[#C5A880]/35">◆</span>
            <span className="flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r from-amber-500/20 to-amber-600/30 border border-amber-400/40 text-amber-300 font-black">
              <span className="text-base">🍄</span> <span>GANODERMA LUCIDUM:</span> <strong>150+ ANTIOXIDANTES · 200+ FITONUTRIENTES</strong>
            </span>
          </div>
        </div>

        {/* Decorative number */}
        <div className="slide-decor-num absolute bottom-12 right-6 select-none pointer-events-none" style={{ visibility: 'hidden' }}>
          <span className="font-serif font-black leading-none"
            style={{ fontSize: 'clamp(8rem, 18vw, 20rem)', color: 'rgba(197,168,128,0.04)', WebkitTextStroke: '1px rgba(197,168,128,0.05)' }}>
            01
          </span>
        </div>
      </div>

      {/* Separador diagonal GTA VI */}
      <DiagonalSeparator from="#080502" to="#0D0805" direction="down" />

      {/* ═══ SLIDE 2: OPORTUNIDAD & NETWORK MARKETING — Split Right ══════════ */}
      <div
        ref={slide2Ref}
        className="relative w-full overflow-hidden flex items-center justify-end"
        style={{ minHeight: '100vh', background: '#0D0805' }}
      >
        <FilmGrain opacity={0.04} />
        <div className="slide-bg absolute inset-0 will-change-transform"
          style={{ clipPath: 'polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)' }}>
          <img src="./duplicacion_network_luminosa.jpg"
            alt="SHARE - Compartir - Red de Mercadeo" 
            className="w-full h-full object-cover object-center brightness-105 contrast-105 saturate-105" />
          {/* Viñeta sutil en base para transición suave sin tapar la imagen */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0D0805]/60 via-transparent to-transparent pointer-events-none" />
        </div>

        {/* Content Right con mejor contraste en móvil */}
        <div className="relative z-10 px-4 sm:px-6 md:px-12 lg:px-16 py-16 md:py-24 max-w-2xl text-right">
          <div className="p-5 sm:p-6 md:p-8 rounded-3xl bg-black/55 md:bg-black/35 backdrop-blur-sm border border-white/15 shadow-[0_20px_50px_rgba(0,0,0,0.85)]">
            <div className="slide-accent-line h-0.5 w-20 mb-6 ml-auto"
              style={{ background: 'linear-gradient(270deg, #D32F2F, transparent)' }} />

            <span className="slide-tag block text-[11px] font-black uppercase mb-4 text-right"
              style={{ color: '#D32F2F', letterSpacing: '0.3em', visibility: 'hidden' }}>
              {language === 'es' ? 'PRODUCTOS CREADOS PARA SER COMPARTIDOS' : 'PRODUCTS MADE TO BE SHARED'}
            </span>

            <h3 className="font-serif mb-6 leading-[1.0] drop-shadow-[0_4px_16px_rgba(0,0,0,0.9)]" style={{ fontSize: 'clamp(2.5rem, 6vw, 5.5rem)', fontWeight: 900 }}>
              {(language === 'es' ? ['SHARE', 'Compartir'] : ['SHARE', 'Share']).map((line, i) => (
                <div key={i} className="overflow-hidden">
                  <div className="slide-title-line block text-white text-right" style={{ visibility: 'hidden' }}>
                    {i === 1 ? (
                      <span style={{ background: 'linear-gradient(135deg, #D32F2F, #FF7070)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                        {line}
                      </span>
                    ) : (
                      <span className="tracking-widest font-black text-white/95">
                        {line}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </h3>

            <div className="slide-sub mb-8 ml-auto drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]">
              <WordSplit
                text={language === 'es'
                  ? 'Nuestra misión es enriquecer vidas, llevando salud y prosperidad a cada familia al compartir bienestar con Ganoderma Lucidum. Bajo la filosofía de "Enriquecer al mundo, una persona a la vez", conectas personas y construyes una red sólida y duplicable de líderes.'
                  : 'Our mission is to enrich lives and spread health and prosperity to every family by sharing wellness infused with Ganoderma Lucidum. Following the philosophy of "Enriching the world, one person at a time", you build a solid, duplicable network of leaders.'
                }
                className="text-base md:text-lg text-white/90 leading-relaxed font-light"
              />
            </div>

            <div className="slide-stat inline-flex items-end gap-3 justify-end" style={{ visibility: 'hidden' }}>
              <span className="text-xs font-black uppercase tracking-widest text-white/70 mb-4">
                {language === 'es' ? 'Duplicable' : 'Duplicable'}
              </span>
              <span className="stat-num font-serif font-black leading-none drop-shadow-[0_0_20px_rgba(211,47,47,0.5)]" data-target="100" data-suffix="%"
                style={{ fontSize: 'clamp(4rem, 8vw, 6rem)', color: '#D32F2F' }}>
                0%
              </span>
            </div>
          </div>
        </div>

        {/* Decorative number */}
        <div className="slide-decor-num absolute bottom-6 left-6 select-none pointer-events-none" style={{ visibility: 'hidden' }}>
          <span className="font-serif font-black leading-none"
            style={{ fontSize: 'clamp(8rem, 18vw, 20rem)', color: 'rgba(211,47,47,0.04)', WebkitTextStroke: '1px rgba(211,47,47,0.05)' }}>
            02
          </span>
        </div>
      </div>

      <DiagonalSeparator from="#0D0805" to="#070402" direction="up" />

      {/* ═══ SLIDE 3: CAFÉ Y TÉ — Split Left ════════════════════════════ */}
      <div
        ref={slide3Ref}
        className="relative w-full overflow-hidden flex items-center"
        style={{ minHeight: '100vh', background: '#070402' }}
      >
        <FilmGrain opacity={0.04} />
        <div className="slide-bg absolute inset-0 will-change-transform"
          style={{ clipPath: 'polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)' }}>
          <img src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1200&auto=format&fit=crop&q=88"
            alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0"
            style={{ background: 'linear-gradient(90deg, rgba(7,4,2,0.97) 40%, rgba(7,4,2,0.2) 100%)' }} />
        </div>

        <div className="relative z-10 px-8 md:px-16 lg:px-24 py-24 max-w-2xl">
          <div className="slide-accent-line h-0.5 w-20 mb-8"
            style={{ background: `linear-gradient(90deg, ${accent}, transparent)` }} />

          <span className="slide-tag block text-[11px] font-black uppercase mb-6"
            style={{ color: accent, letterSpacing: '0.3em', visibility: 'hidden' }}>
            {language === 'es' ? 'BEBIDAS GOURMET' : 'GOURMET BEVERAGES'}
          </span>

          <h3 className="font-serif mb-8 leading-[1.0]" style={{ fontSize: 'clamp(2.5rem, 6vw, 5.5rem)', fontWeight: 900 }}>
            {(language === 'es' ? ['Café & Té', 'Enriquecido'] : ['Enriched', 'Coffee & Tea']).map((line, i) => (
              <div key={i} className="overflow-hidden">
                <div className="slide-title-line block text-white" style={{ visibility: 'hidden' }}>
                  {i === 1 ? (
                    <span style={{ background: `linear-gradient(135deg, ${accent}, #F0D080)`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                      {line}
                    </span>
                  ) : line}
                </div>
              </div>
            ))}
          </h3>

          <div className="slide-sub mb-10">
            <WordSplit
              text={language === 'es'
                ? 'Toda la tradición del café que amas, potenciada con los beneficios únicos del Ganoderma Lucidum. El bienestar en cada sorbo.'
                : 'All the tradition of the coffee you love, powered by the unique benefits of Ganoderma Lucidum. Wellness in every sip.'
              }
              className="text-base md:text-lg text-white/58 leading-relaxed font-light"
            />
          </div>

          <div className="slide-stat inline-flex items-end gap-3" style={{ visibility: 'hidden' }}>
            <span className="stat-num font-serif font-black leading-none" data-target="20" data-suffix="+"
              style={{ fontSize: 'clamp(4rem, 8vw, 6rem)', color: accent }}>
              0+
            </span>
            <span className="text-xs font-black uppercase tracking-widest text-white/45 mb-4">
              {language === 'es' ? 'Productos' : 'Products'}
            </span>
          </div>
        </div>

        <div className="slide-decor-num absolute bottom-6 right-6 select-none pointer-events-none" style={{ visibility: 'hidden' }}>
          <span className="font-serif font-black leading-none"
            style={{ fontSize: 'clamp(8rem, 18vw, 20rem)', color: `rgba(212,163,66,0.04)`, WebkitTextStroke: `1px rgba(212,163,66,0.05)` }}>
            03
          </span>
        </div>
      </div>

      <DiagonalSeparator from="#070402" to="#050301" direction="down" />

      {/* ═══ SLIDE 4: EL RETO — Fullscreen CTA ═══════════════════════════ */}
      <div
        ref={slide4Ref}
        className="relative w-full overflow-hidden flex items-center justify-center text-center"
        style={{ minHeight: '100vh', background: '#050301' }}
      >
        <FilmGrain opacity={0.05} />
        <div className="slide-bg absolute inset-0 will-change-transform"
          style={{ clipPath: 'polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)' }}>
          <img src="./coffee_bg.png"
            alt="El Desafío Gano Excel" className="w-full h-full object-cover opacity-40" />
          <div className="absolute inset-0" style={{ background: 'rgba(5,3,1,0.85)' }} />
        </div>
        <div className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse at center, transparent 15%, rgba(0,0,0,0.82) 100%)' }} />

        <div className="relative z-10 flex flex-col items-center justify-center px-5 sm:px-8 py-20 sm:py-24 max-w-3xl w-full">
          <div className="slide-accent-line h-px w-32 mb-8 mx-auto"
            style={{ background: `linear-gradient(90deg, transparent, ${accent}, transparent)` }} />

          <span className="slide-tag block text-[11px] font-black uppercase mb-8"
            style={{ color: accent, letterSpacing: '0.4em', visibility: 'hidden' }}>
            {language === 'es' ? 'EL DESAFÍO' : 'THE CHALLENGE'}
          </span>

          <h3 className="font-serif mb-8 leading-[1.05]" style={{ fontSize: 'clamp(2.2rem, 7vw, 6.2rem)', fontWeight: 900 }}>
            {(language === 'es' ? ['7 Días Para', 'Sentir La', 'Diferencia'] : ['7 Days To', 'Feel The', 'Difference']).map((line, i) => (
              <div key={i} className="overflow-hidden">
                <div className="slide-title-line block text-white" style={{ visibility: 'hidden' }}>
                  {i === 1 ? (
                    <span style={{ background: `linear-gradient(135deg, ${accent} 0%, #F0D080 50%, #C48B36 100%)`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                      {line}
                    </span>
                  ) : line}
                </div>
              </div>
            ))}
          </h3>

          <div className="slide-sub mb-12 max-w-xl mx-auto">
            <WordSplit
              text={language === 'es'
                ? 'No te pedimos que creas. Te desafiamos a comprobarlo. 7 días. Una transformación real y medible.'
                : "We don't ask you to believe. We dare you to prove it. 7 days. A real and measurable transformation."
              }
              className="text-lg text-white/60 leading-relaxed font-light"
            />
          </div>

          {onNavigate && (
            <button
              className="slide-cta gta-shimmer-btn relative overflow-hidden inline-flex items-center justify-center gap-3 px-6 sm:px-12 py-4 sm:py-5 rounded-xl font-black uppercase text-xs sm:text-sm tracking-wider cursor-pointer transition-all duration-300 max-w-full"
              style={{
                background: `linear-gradient(135deg, ${accent} 0%, #C48B36 100%)`,
                color: '#1E0F0B',
                boxShadow: `0 20px 60px rgba(212,163,66,0.4)`,
                visibility: 'hidden',
              }}
              onClick={() => onNavigate('reto')}
            >
              🔥 {language === 'es' ? 'Comenzar el Reto Ahora' : 'Start the Challenge Now'}
            </button>
          )}
        </div>

        <div className="slide-decor-num absolute bottom-6 right-6 select-none pointer-events-none" style={{ visibility: 'hidden' }}>
          <span className="font-serif font-black leading-none"
            style={{ fontSize: 'clamp(8rem, 18vw, 20rem)', color: `rgba(212,163,66,0.04)`, WebkitTextStroke: `1px rgba(212,163,66,0.05)` }}>
            04
          </span>
        </div>
      </div>

      {/* ═══ ESCENA CINEMÁTICA 5: EL RETO DE LOS 7 DÍAS ══════════════════════ */}
      <div id="reto-cinematico" className="relative w-full py-20 bg-[#060301] border-t border-b border-gold-500/10">
        <FilmGrain opacity={0.035} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <CardStackingReto
            uiTranslations={uiTranslations}
            language={language}
          />
        </div>
      </div>

      {/* ═══ ESCENA CINEMÁTICA 6: POR QUÉ GANO EXCEL & TARJETAS DESTACADAS ═════ */}
      <div className="relative w-full px-6 md:px-12 lg:px-20 py-28 overflow-hidden" style={{ background: '#040201' }}>
        <FilmGrain opacity={0.04} />

        {/* Radial ambient glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[radial-gradient(circle_at_center,rgba(212,163,66,0.08),transparent_70%)] pointer-events-none" />

        <div className="relative z-10 max-w-6xl mx-auto">
          <KineticSectionWrapper variant="clipDiagonal" duration={1.1}>
            <div className="text-center max-w-3xl mx-auto mb-16">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold-500/10 border border-gold-500/30 text-gold-400 text-xs font-bold uppercase tracking-widest mb-4">
                <Award className="w-3.5 h-3.5 text-gold-400" />
                <span>{language === 'es' ? 'Liderazgo Global en Salud' : 'Global Leadership in Health'}</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-black text-white leading-tight mb-6">
                {language === 'es' ? '¿Por Qué Elegir ' : 'Why Choose '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-300 via-gold-400 to-gold-600">Gano Excel</span>?
              </h2>
              <p className="text-white/70 text-base md:text-lg font-light leading-relaxed">
                {language === 'es'
                  ? 'Más de 25 años de innovación biotecnológica transformando el Ganoderma Lucidum en nutrición celular soluble de consumo diario.'
                  : 'Over 25 years of biotechnological innovation converting Ganoderma Lucidum into daily soluble cellular nutrition.'}
              </p>
            </div>
          </KineticSectionWrapper>

          {/* Tarjetas Spotlight 3D de los Pilares */}
          <KineticSectionWrapper variant="stagger" staggerDelay={0.1}>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  icon: ShieldCheck,
                  title: language === 'es' ? 'Cultivo 100% Orgánico' : '100% Organic Cultivation',
                  desc: language === 'es' ? 'La plantación orgánica de Ganoderma Lucidum más grande del mundo en Malasia sin químicos ni pesticidas.' : 'The world’s largest organic Ganoderma Lucidum plantation in Malaysia without chemicals.',
                  tag: language === 'es' ? 'Patente Exclusiva' : 'Exclusive Patent'
                },
                {
                  icon: Droplet,
                  title: language === 'es' ? 'Extracto Soluble Patentado' : 'Patented Soluble Extract',
                  desc: language === 'es' ? 'Combinación de las 6 mejores variedades de hongos medicinales con solubilidad en agua, aceite y alcohol.' : 'Combination of the top 6 medicinal mushroom strains soluble in water, oil, and alcohol.',
                  tag: language === 'es' ? 'Máxima Absorción' : 'Max Absorption'
                },
                {
                  icon: HeartPulse,
                  title: language === 'es' ? '200+ Fitonutrientes' : '200+ Phytonutrients',
                  desc: language === 'es' ? 'Más de 150 antioxidantes activos que neutralizan los radicales libres y apoyan la longevidad celular.' : 'Over 150 active antioxidants neutralizing free radicals and supporting cellular longevity.',
                  tag: language === 'es' ? 'Nutrición Celular' : 'Cellular Nutrition'
                },
                {
                  icon: Globe2,
                  title: language === 'es' ? 'Presencia en 70+ Países' : 'Presence in 70+ Countries',
                  desc: language === 'es' ? 'Red de distribución internacional con sedes oficiales y logística certificada en los 5 continentes.' : 'International distribution network with official headquarters across 5 continents.',
                  tag: language === 'es' ? 'Respaldo Global' : 'Global Support'
                },
                {
                  icon: Star,
                  title: language === 'es' ? 'Registro FDA e INVIMA' : 'FDA & INVIMA Certified',
                  desc: language === 'es' ? 'Cumplimiento estricto de las normas sanitarias internacionales, certificados Halal, Kosher y GMP.' : 'Strict compliance with international health standards, Halal, Kosher, and GMP certified.',
                  tag: language === 'es' ? 'Garantía Sanitaria' : 'Health Certification'
                },
                {
                  icon: Sparkles,
                  title: language === 'es' ? 'Consumo de Hábito Diario' : 'Daily Habit Integration',
                  desc: language === 'es' ? 'Integrado en bebidas de consumo diario como café de especialidad, té y chocolate sin alterar tu rutina.' : 'Infused in daily beverages like specialty coffee, tea, and chocolate effortless for routine.',
                  tag: language === 'es' ? 'Bienestar Orgánico' : 'Organic Wellness'
                },
              ].map((item, idx) => {
                const IconComp = item.icon;
                return (
                  <Spotlight3DCard
                    key={idx}
                    className="p-8 flex flex-col justify-between h-full bg-[#120B08]/80 border border-gold-500/20 hover:border-gold-500/50 rounded-2xl transition-all duration-300 group"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-6">
                        <div className="w-12 h-12 rounded-xl bg-gold-500/10 border border-gold-500/30 flex items-center justify-center text-gold-400 group-hover:scale-110 group-hover:bg-gold-500 group-hover:text-black transition-all duration-300">
                          <IconComp className="w-6 h-6" />
                        </div>
                        <span className="text-[10px] font-extrabold uppercase tracking-widest px-3 py-1 rounded-full bg-gold-500/10 text-gold-400 border border-gold-500/20">
                          {item.tag}
                        </span>
                      </div>
                      <h3 className="font-serif text-xl font-bold text-white mb-3 group-hover:text-gold-300 transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-white/60 text-sm font-light leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                    <div className="mt-6 pt-4 border-t border-white/5 flex items-center text-xs font-bold uppercase tracking-wider text-gold-400/80 group-hover:text-gold-300">
                      <span>{language === 'es' ? 'Saber más' : 'Learn more'}</span>
                      <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </Spotlight3DCard>
                );
              })}
            </div>
          </KineticSectionWrapper>
        </div>
      </div>

      {/* ═══ ESCENA CINEMÁTICA 7: EXPERIENCIA DE SCROLL HORIZONTAL ════════════ */}
      <div className="relative w-full bg-[#050301] py-12 border-t border-gold-500/10">
        <KineticSectionWrapper variant="stagger" staggerDelay={0.15}>
          <HorizontalScrollFeatures language={language} />
        </KineticSectionWrapper>

        {products && products.length > 0 && (
          <KineticSectionWrapper variant="fadeScale" duration={1.0}>
            <HorizontalScrollShowcase
              products={products}
              onAddToCart={onAddToCart}
              language={language}
            />
          </KineticSectionWrapper>
        )}
      </div>

      {/* ═══ ESCENA CINEMÁTICA 8: SCROLLMATION NARRATIVO DEL RETO DE 7 DÍAS ═════ */}
      <div className="relative w-full bg-[#040201] border-t border-gold-500/10">
        <GtaScrollmationSection
          stickyImages={['./reto_cafe_manana.jpg', './reto_cafe_manos.jpg']}
          title={language === 'es' ? 'El Reto de 7 Días' : 'The 7-Day Challenge'}
          subtitle={language === 'es' ? 'Una transformación real, día a día' : 'A real transformation, day by day'}
          accentColor="#D4A342"
          panels={[
            {
              day: 1,
              icon: '☀️',
              title: language === 'es' ? 'El Primer Sorbo' : 'The First Sip',
              description: language === 'es'
                ? 'Preparas tu primera taza de café enriquecido con Ganoderma Lucidum. El sabor es suave, familiar. Sientes curiosidad.'
                : 'You prepare your first cup of Ganoderma Lucidum-enriched coffee. The taste is smooth, familiar. You feel curious.',
              tags: language === 'es' ? ['Energía', 'Inicio', 'Café'] : ['Energy', 'Start', 'Coffee'],
            },
            {
              day: 2,
              icon: '💧',
              title: language === 'es' ? 'Tu Cuerpo Despierta' : 'Your Body Awakens',
              description: language === 'es'
                ? 'Notas un ligero aumento de energía sin el bajón habitual. La digestión empieza a mejorar. Tu mente está más clara.'
                : 'You notice a slight energy boost without the usual crash. Digestion starts improving. Your mind is clearer.',
              tags: language === 'es' ? ['Digestión', 'Claridad'] : ['Digestion', 'Clarity'],
            },
            {
              day: 3,
              icon: '🌿',
              title: language === 'es' ? 'Adaptación Profunda' : 'Deep Adaptation',
              description: language === 'es'
                ? 'El Ganoderma adapta tu sistema inmunológico. Los 200+ fitonutrientes activos trabajan en sincronía con tu organismo.'
                : 'Ganoderma adapts your immune system. 200+ active phytonutrients work in sync with your body.',
              tags: language === 'es' ? ['Sistema Inmune', '200+ Nutrientes'] : ['Immune System', '200+ Nutrients'],
            },
            {
              day: 4,
              icon: '⚡',
              title: language === 'es' ? 'Desintoxicación y Alcalinidad' : 'Detox & Alkalinity',
              description: language === 'es'
                ? 'Tu cuerpo elimina toxinas acumuladas de forma natural. Sientes ligereza corporal, mejor digestión y mayor claridad mental.'
                : 'Your body eliminates accumulated toxins naturally. You feel bodily lightness, better digestion and greater mental clarity.',
              tags: language === 'es' ? ['Desintoxicación', 'Alcalinidad', 'Enfoque'] : ['Detox', 'Alkalinity', 'Focus'],
            },
            {
              day: 5,
              icon: '🔥',
              title: language === 'es' ? 'Vitalidad Real' : 'Real Vitality',
              description: language === 'es'
                ? 'La energía es constante y limpia. Sin ansias, sin picos de azúcar. Tu rendimiento diario ha mejorado notablemente.'
                : 'Energy is consistent and clean. No jitters, no sugar spikes. Your daily performance has notably improved.',
              tags: language === 'es' ? ['Vitalidad', 'Rendimiento'] : ['Vitality', 'Performance'],
            },
            {
              day: 6,
              icon: '🌙',
              title: language === 'es' ? 'Sueño Reparador & Calma' : 'Restful Sleep & Calm',
              description: language === 'es'
                ? 'El estrés disminuye y descansas profundamente por las noches. Te despiertas con vitalidad natural y sin sensación de pesadez.'
                : 'Stress decreases and you rest deeply at night. You wake up with natural vitality and zero sluggishness.',
              tags: language === 'es' ? ['Descanso', 'Anti-estrés', 'Regeneración'] : ['Rest', 'Anti-Stress', 'Regeneration'],
            },
            {
              day: 7,
              icon: '🏆',
              title: language === 'es' ? '¡Transformación Comprobada!' : 'Proven Transformation!',
              description: language === 'es'
                ? 'Completaste el reto. Sientes la diferencia en tu energía, digestión, sueño y bienestar general. Esto es solo el comienzo de tu nuevo estilo de vida.'
                : 'You completed the challenge. You feel the difference in your energy, digestion, sleep, and overall wellness. This is just the beginning.',
              tags: language === 'es' ? ['Éxito', 'Bienestar', '7 Días'] : ['Success', 'Wellness', '7 Days'],
            },
          ]}
        />
      </div>

      {/* ═══ STATS GRID FINAL ════════════════════════════════════════════ */}
      <div
        ref={statsRef}
        className="relative w-full px-6 md:px-12 lg:px-20 py-28 overflow-hidden"
        style={{ background: '#050301' }}
      >
        <FilmGrain opacity={0.04} />

        {/* Fondo de café y hongos con parallax cinematográfico */}
        <div className="absolute inset-0 z-0 opacity-25">
          <img
            src="./coffee_bg.png"
            alt="Gano Excel Fondo"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0"
            style={{ background: 'linear-gradient(180deg, rgba(5,3,1,0.92) 0%, rgba(10,6,3,0.78) 50%, rgba(5,3,1,0.95) 100%)' }} />
        </div>

        {/* Vignette radial */}
        <div className="absolute inset-0 pointer-events-none z-0"
          style={{ background: 'radial-gradient(ellipse at center, transparent 20%, rgba(0,0,0,0.85) 100%)' }} />

        <div className="relative z-10 max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-20">
            <div className="flex items-center justify-center gap-5 mb-5">
              <div className="h-px flex-1 max-w-20" style={{ background: `linear-gradient(90deg, transparent, ${accent})` }} />
              <span className="text-[11px] font-black uppercase tracking-[0.35em]" style={{ color: accent }}>
                {language === 'es' ? 'La Magnitud' : 'The Magnitude'}
              </span>
              <div className="h-px flex-1 max-w-20" style={{ background: `linear-gradient(270deg, transparent, ${accent})` }} />
            </div>
            <h3 className="font-serif font-black text-white" style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)' }}>
              {language === 'es' ? 'En Números' : 'By The Numbers'}
            </h3>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 md:gap-6">
            {[
              { icon: '🌎', target: 70,   suffix: '+', label: language === 'es' ? 'Países' : 'Countries',       color: accent },
              { icon: '🏆', target: 25,   suffix: '+', label: language === 'es' ? 'Años' : 'Years',            color: '#C5A880' },
              { icon: '🍄', target: 200,  suffix: '+', label: language === 'es' ? 'Fitonutrientes' : 'Phytonutrients', color: accent },
              { icon: '⭐', target: 7,    suffix: '',  label: language === 'es' ? 'Días del Reto' : 'Challenge Days', color: '#C5A880' },
              { icon: '💼', target: 1000, suffix: 'K+', label: language === 'es' ? 'Distribuidores' : 'Distributors', color: accent },
              { icon: '☕', target: 20,   suffix: '+', label: language === 'es' ? 'Productos' : 'Products',     color: '#C5A880' },
            ].map((stat, i) => (
              <div
                key={i}
                className="stat-card relative flex flex-col items-center justify-center p-4 sm:p-6 md:p-8 rounded-2xl text-center group cursor-default backdrop-blur-md transition-all duration-500 overflow-hidden min-w-0"
                style={{
                  background: 'rgba(20, 12, 8, 0.65)',
                  border: '1px solid rgba(212,163,66,0.18)',
                  boxShadow: '0 12px 40px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.05)',
                  visibility: 'hidden',
                }}
              >
                {/* Hover glow background */}
                <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
                  style={{ background: `radial-gradient(ellipse at center, ${stat.color}20 0%, transparent 70%)` }} />
                {/* Corner accent */}
                <div className="absolute top-0 left-0 w-6 h-px rounded-tr" style={{ background: stat.color }} />
                <div className="absolute top-0 left-0 h-6 w-px rounded-bl" style={{ background: stat.color }} />

                <span className="text-3xl sm:text-4xl md:text-5xl mb-3 sm:mb-5 block" role="img">{stat.icon}</span>
                <span
                  className="card-num font-serif font-black leading-none mb-2 sm:mb-3 tabular-nums max-w-full"
                  data-target={stat.target}
                  data-suffix={stat.suffix}
                  style={{ fontSize: 'clamp(1.65rem, 4vw, 3.5rem)', color: stat.color }}
                >
                  0{stat.suffix}
                </span>
                <span className="text-[10px] sm:text-[11px] font-black uppercase tracking-[0.08em] sm:tracking-[0.15em] text-white/50 break-words max-w-full">
                  {stat.label}
                </span>

                {/* Bottom hover line */}
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 w-0 group-hover:w-12 rounded-full transition-all duration-500"
                  style={{ background: stat.color }} />
              </div>
            ))}
          </div>

          {/* Footer CTA */}
          {onNavigate && (
            <div className="text-center mt-20">
              <button
                className="gta-shimmer-btn relative overflow-hidden inline-flex items-center gap-3 px-10 py-4 rounded-xl font-black uppercase text-sm tracking-wider cursor-pointer transition-all duration-300"
                style={{
                  background: 'transparent',
                  color: accent,
                  border: `1px solid ${accent}`,
                  boxShadow: `0 0 30px rgba(212,163,66,0.15) inset`,
                }}
                onClick={() => onNavigate('inicio')}
              >
                {language === 'es' ? 'Explorar la Plataforma' : 'Explore the Platform'}
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Separador diagonal tipo GTA VI
// ─────────────────────────────────────────────────────────────────────────────
function DiagonalSeparator({ from, to, direction = 'down' }) {
  return (
    <div className="relative w-full h-20 overflow-hidden" style={{ background: from }}>
      <div className="absolute inset-0" style={{
        background: to,
        clipPath: direction === 'down'
          ? 'polygon(0 60%, 100% 0%, 100% 100%, 0 100%)'
          : 'polygon(0 0%, 100% 60%, 100% 100%, 0 100%)',
      }} />
    </div>
  );
}
