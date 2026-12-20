/**
 * AnimatedStatsBar — Dark Cinematic Edition v2
 *
 * Mejoras:
 * - Fondo oscuro con glassmorphism y border dorado
 * - Ícono en contenedor con glow del color accent
 * - Número con efecto "count-up" + unidad en superíndice
 * - Separadores verticales con gradiente animado
 * - Hover: card se levanta con glow y la línea inferior crece
 * - Label con badge de etiqueta en pequeño
 * - Corner accents en el container
 */
import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const DEFAULT_STATS = [
  { value: 70,  suffix: '+', label: 'Países con presencia',     icon: '🌎', sub: 'Distribución Global' },
  { value: 25,  suffix: '+', label: 'Años de experiencia',       icon: '🏆', sub: 'Trayectoria Probada'  },
  { value: 200, suffix: '+', label: 'Fitonutrientes activos',    icon: '🍄', sub: 'Ganoderma Lucidum'   },
  { value: 7,   suffix: '',  label: 'Días del reto de bienestar',icon: '⭐', sub: 'Transformación Real'  },
];

export default function AnimatedStatsBar({ stats = DEFAULT_STATS, accentColor = '#D4A342', darkBg = false }) {
  const containerRef = useRef(null);
  const statRefs     = useRef([]);
  const numberRefs   = useRef([]);
  const iconRefs     = useRef([]);

  useEffect(() => {
    if (!containerRef.current) return;

    const ctx = gsap.context(() => {
      // ── 1. Stagger reveal ─────────────────────────────────────────────
      if (statRefs.current.length > 0) {
        gsap.set(statRefs.current, { autoAlpha: 0, y: 55, scale: 0.88 });
        gsap.to(statRefs.current, {
          autoAlpha: 1, y: 0, scale: 1,
          duration: 1.0, ease: 'back.out(1.4)',
          stagger: 0.14,
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        });
      }

      // ── 2. Icon pop with elastic spring ────────────────────────────────
      if (iconRefs.current.length > 0) {
        gsap.set(iconRefs.current, { scale: 0, rotation: -20 });
        gsap.to(iconRefs.current, {
          scale: 1, rotation: 0,
          duration: 0.8, ease: 'back.out(2)',
          stagger: 0.14, delay: 0.2,
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        });
      }

      // ── 3. Count-up ───────────────────────────────────────────────────
      numberRefs.current.forEach((el, i) => {
        if (!el) return;
        const stat = stats[i];
        const obj = { value: 0 };
        gsap.to(obj, {
          value: stat.value,
          duration: 2.4, ease: 'power3.out',
          delay: i * 0.14,
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 80%',
            once: true,
          },
          onUpdate: () => {
            if (el) el.textContent = `${Math.round(obj.value).toLocaleString()}${stat.suffix || ''}`;
          },
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, [stats]);

  return (
    <div
      ref={containerRef}
      className="w-full relative overflow-hidden rounded-2xl"
      style={{
        background: darkBg
          ? 'linear-gradient(135deg, #0A0603 0%, #150B07 100%)'
          : 'linear-gradient(135deg, #0D0806 0%, #1A0E0A 100%)',
        border: `1px solid ${accentColor}22`,
        boxShadow: `0 0 0 1px ${accentColor}10, 0 24px 60px rgba(0,0,0,0.4)`,
      }}
    >
      {/* Corner accent lines */}
      <div className="absolute top-3 left-3 pointer-events-none" style={{ zIndex: 2 }}>
        <div style={{ width: 20, height: 1, background: accentColor, opacity: 0.6 }} />
        <div style={{ width: 1, height: 20, background: accentColor, opacity: 0.6, marginTop: -1 }} />
      </div>
      <div className="absolute top-3 right-3 pointer-events-none" style={{ zIndex: 2 }}>
        <div style={{ width: 20, height: 1, background: accentColor, opacity: 0.6, marginLeft: 'auto' }} />
        <div style={{ width: 1, height: 20, background: accentColor, opacity: 0.6, marginTop: -1, marginLeft: 'auto' }} />
      </div>

      {/* Radial glow background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(ellipse at 20% 50%, ${accentColor}0A 0%, transparent 55%), radial-gradient(ellipse at 80% 50%, ${accentColor}08 0%, transparent 55%)`,
        }}
      />

      {/* Stats grid */}
      <div className="relative grid grid-cols-2 md:grid-cols-4">
        {stats.map((stat, i) => (
          <div
            key={i}
            ref={(el) => { statRefs.current[i] = el; }}
            className="relative flex flex-col items-center justify-center p-8 md:p-10 text-center group cursor-default"
            style={{
              borderRight: i < stats.length - 1 ? `1px solid ${accentColor}12` : 'none',
              borderBottom: i < 2 ? `1px solid ${accentColor}12` : 'none',
            }}
          >
            {/* Hover glow */}
            <div
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-600 pointer-events-none"
              style={{ background: `radial-gradient(ellipse at center, ${accentColor}0D 0%, transparent 70%)` }}
            />

            {/* Icon with glassmorphism box */}
            <div
              ref={(el) => { iconRefs.current[i] = el; }}
              className="relative mb-5 text-3xl flex items-center justify-center rounded-2xl"
              style={{
                width: 60, height: 60,
                background: `${accentColor}14`,
                border: `1px solid ${accentColor}30`,
                boxShadow: `0 0 20px ${accentColor}15`,
              }}
            >
              {stat.icon}
              {/* Glow ring on hover */}
              <div
                className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ boxShadow: `0 0 20px ${accentColor}40` }}
              />
            </div>

            {/* Number */}
            <div className="mb-1.5">
              <span
                ref={(el) => { numberRefs.current[i] = el; }}
                className="font-serif font-black leading-none tabular-nums"
                style={{
                  fontSize: 'clamp(2.8rem, 5vw, 4rem)',
                  color: accentColor,
                  textShadow: `0 0 30px ${accentColor}40`,
                }}
              >
                0{stat.suffix || ''}
              </span>
            </div>

            {/* Label */}
            <p className="text-xs font-bold uppercase tracking-widest leading-snug mb-2 max-w-[110px]" style={{ color: 'rgba(255,255,255,0.55)' }}>
              {stat.label}
            </p>

            {/* Sub-label badge */}
            {stat.sub && (
              <span
                className="text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full"
                style={{ background: `${accentColor}18`, color: `${accentColor}BB`, border: `1px solid ${accentColor}25` }}
              >
                {stat.sub}
              </span>
            )}

            {/* Bottom slide line */}
            <div
              className="absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 w-0 group-hover:w-14 transition-all duration-500 rounded-full"
              style={{ background: `linear-gradient(90deg, transparent, ${accentColor}, transparent)` }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
