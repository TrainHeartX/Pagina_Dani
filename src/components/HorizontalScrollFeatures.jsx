/**
 * HorizontalScrollFeatures — Pinned Horizontal Scroll with Native CSS Sticky
 *
 * Sincronizado al scroll vertical del usuario:
 * - Al hacer scroll vertical, las tarjetas se desplazan hacia la derecha.
 * - Al llegar a la 7ª tarjeta (final), la página continúa bajando de forma natural.
 * - Basado en CSS `position: sticky` + Framer Motion `useScroll` para 0% fallos visuales.
 */
import React, { useRef, useState, useEffect } from 'react';
import { m, useScroll, useTransform } from 'framer-motion';
import { Zap, Shield, Leaf, Coffee, Users, Star, Globe, Sparkles } from 'lucide-react';

const FEATURES = [
  {
    num: '01',
    icon: Coffee,
    color: '#D4A342',
    title: 'Café Ganoderma',
    sub: 'El primer sorbo que cambia todo',
    desc: 'Nuestra fórmula exclusiva combina café arábica premium con 6 variedades de Ganoderma Lucidum para una experiencia única de bienestar.',
    tag: '3-in-1 Orgánico',
  },
  {
    num: '02',
    icon: Zap,
    color: '#D32F2F',
    title: 'Energía Limpia',
    sub: 'Sin crashes, sin ansiedad',
    desc: 'A diferencia del café común, nuestra fórmula enriquecida con Reishi regula los niveles de cortisol para una energía sostenida durante todo el día.',
    tag: 'Adaptogénico',
  },
  {
    num: '03',
    icon: Shield,
    color: '#1565C0',
    title: 'Sistema Inmune',
    sub: 'Defensa natural reforzada',
    desc: 'Los polisacáridos beta-glucanos del Ganoderma Lucidum activan las células NK y modulan la respuesta inmune para una protección óptima.',
    tag: 'Beta-Glucanos',
  },
  {
    num: '04',
    icon: Leaf,
    color: '#2E7D32',
    title: 'Bienestar Total',
    sub: 'Digestión y equilibrio',
    desc: 'Con más de 200 fitonutrientes activos, nuestros productos apoyan la salud digestiva, hepática y el equilibrio del microbioma intestinal.',
    tag: '+200 Fitonutrientes',
  },
  {
    num: '05',
    icon: Users,
    color: '#7B1FA2',
    title: 'Comunidad Global',
    sub: '+70 países unidos',
    desc: 'Únete a una red de distribuidores independientes en más de 70 países que comparten la misión de llevar bienestar a cada familia del mundo.',
    tag: '70+ Países',
  },
  {
    num: '06',
    icon: Star,
    color: '#D4A342',
    title: 'Reto de 7 Días',
    sub: 'Resultados comprobados',
    desc: 'Miles de participantes han experimentado mejoras tangibles en energía, sueño y bienestar general en tan solo 7 días del reto.',
    tag: '7 Días',
  },
  {
    num: '07',
    icon: Globe,
    color: '#00838F',
    title: 'Oportunidad de Negocio',
    sub: 'Ingresos residuales reales',
    desc: 'Construye un negocio sostenible con alcance global. Sistema probado, mentoring personalizado y plan de compensación transparente.',
    tag: 'Distribuidor Independiente',
  },
];

export default function HorizontalScrollFeatures({ language = 'es' }) {
  const targetRef = useRef(null);
  const trackRef = useRef(null);
  const [scrollRange, setScrollRange] = useState(0);

  useEffect(() => {
    const updateRange = () => {
      if (trackRef.current && targetRef.current) {
        const totalTrackWidth = trackRef.current.scrollWidth;
        const viewportWidth = targetRef.current.clientWidth || window.innerWidth;
        setScrollRange(Math.max(0, totalTrackWidth - viewportWidth + 100));
      }
    };

    updateRange();
    const timer = setTimeout(updateRange, 300);
    window.addEventListener('resize', updateRange);

    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', updateRange);
    };
  }, []);

  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ['start start', 'end end'],
  });

  const x = useTransform(scrollYProgress, [0, 1], [0, -scrollRange]);
  const progressWidth = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);
  const cardIndex = useTransform(scrollYProgress, [0, 1], [1, FEATURES.length]);

  return (
    <section
      ref={targetRef}
      className="relative"
      style={{ height: `${scrollRange + window.innerHeight * 1.2}px` }}
    >
      {/* Sticky Viewport Container */}
      <div className="sticky top-0 h-screen overflow-hidden flex flex-col justify-between py-10 bg-gradient-to-b from-[#0B0604] via-[#120906] to-[#0B0604] border-y border-gold-500/20 shadow-2xl">
        {/* Background Ambient Orbs */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-0 right-1/4 w-96 h-96 rounded-full bg-gold-500/5 blur-3xl" />
          <div className="absolute bottom-0 left-1/4 w-96 h-96 rounded-full bg-gano-red/5 blur-3xl" />
        </div>

        {/* Header with Section Title & Counter */}
        <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex items-end justify-between gap-6 pb-2 border-b border-gold-500/20">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest bg-gold-500/10 text-gold-400 border border-gold-500/30">
              <Sparkles className="w-3.5 h-3.5 text-gold-400 animate-pulse" />
              <span>{language === 'es' ? '✦ Beneficios Clave' : '✦ Key Benefits'}</span>
            </div>
            <h2 className="font-serif text-2xl sm:text-4xl font-black text-white tracking-wide leading-tight">
              {language === 'es' ? (
                <>Por Qué <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-400 via-[#D4A342] to-gold-500 italic">Gano Excel</span></>
              ) : (
                <>Why <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-400 via-[#D4A342] to-gold-500 italic">Gano Excel</span></>
              )}
            </h2>
          </div>

          {/* Indicator */}
          <div className="flex items-center gap-3">
            <span className="text-xs text-gold-400/80 uppercase font-mono tracking-widest">
              {language === 'es' ? 'Desliza hacia abajo ↓' : 'Scroll down ↓'}
            </span>
          </div>
        </div>

        {/* Pinned Horizontal Track Driven by Vertical Scroll */}
        <div className="relative w-full overflow-hidden my-auto py-4">
          <m.div
            ref={trackRef}
            style={{ x }}
            className="flex items-stretch gap-6 pl-6 sm:pl-12 md:pl-[320px] pr-24 w-max"
          >
            {FEATURES.map((f, i) => {
              const Icon = f.icon;
              return (
                <div
                  key={i}
                  className="flex-shrink-0 w-[290px] sm:w-[340px] rounded-3xl p-7 relative overflow-hidden bg-gradient-to-b from-[#180E0A]/95 to-[#0E0704]/98 border border-gold-500/25 shadow-2xl flex flex-col justify-between group transition-transform duration-300 hover:-translate-y-2"
                >
                  {/* Watermark number */}
                  <div
                    className="absolute -right-2 -bottom-2 font-serif font-black text-8xl select-none pointer-events-none opacity-5 group-hover:opacity-10 transition-opacity"
                    style={{ color: f.color }}
                  >
                    {f.num}
                  </div>

                  {/* Top accent line */}
                  <div
                    className="absolute top-0 left-0 right-0 h-1"
                    style={{ background: `linear-gradient(90deg, ${f.color}, transparent)` }}
                  />

                  <div className="space-y-4 relative z-10">
                    {/* Icon */}
                    <div
                      className="w-14 h-14 rounded-2xl flex items-center justify-center border shadow-lg group-hover:scale-110 transition-transform duration-300"
                      style={{
                        background: `${f.color}15`,
                        borderColor: `${f.color}40`,
                      }}
                    >
                      <Icon className="w-7 h-7" style={{ color: f.color }} />
                    </div>

                    <div>
                      <span className="text-[9px] font-black uppercase tracking-[0.3em] block mb-1 text-gold-400/80">
                        BENEFICIO {f.num}
                      </span>
                      <h3 className="font-serif text-2xl font-black text-white leading-tight">
                        {f.title}
                      </h3>
                      <span className="text-xs font-bold block mt-0.5" style={{ color: f.color }}>
                        {f.sub}
                      </span>
                    </div>

                    <p className="text-xs text-zinc-300 leading-relaxed font-medium">
                      {f.desc}
                    </p>
                  </div>

                  {/* Tag Pill */}
                  <div className="pt-5 mt-4 border-t border-gold-500/15 relative z-10">
                    <span
                      className="inline-block text-[10px] font-black uppercase tracking-wider px-3 py-1 rounded-full border"
                      style={{
                        background: `${f.color}15`,
                        borderColor: `${f.color}35`,
                        color: f.color,
                      }}
                    >
                      {f.tag}
                    </span>
                  </div>
                </div>
              );
            })}
          </m.div>
        </div>

        {/* Bottom Progress Bar */}
        <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="w-full h-1.5 rounded-full bg-[#1F110B] border border-gold-500/20 overflow-hidden">
            <m.div
              className="h-full bg-gradient-to-r from-gold-500 via-gano-red to-gold-400 rounded-full"
              style={{ width: progressWidth }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
