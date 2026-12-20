/**
 * Hero3DShowcase — Enhanced Cinematic Edition
 *
 * Mejoras v3:
 * - Scanlines overlay sutil (líneas horizontales muy finas)
 * - Vignette radial reforzada
 * - Badge con pulso de onda radar
 * - Mejor jerarquía tipográfica del título
 * - Play button con ripple en hover
 * - Indicador de scroll animado
 * - Corner accent lines (como GTA VI)
 * - Etiqueta "LIVE" parpadeante
 * - Estadísticas inline con separadores
 */
import React, { useRef } from 'react';
import { m, useScroll, useTransform } from 'framer-motion';
import { Sparkles, ArrowRight, Users, ShieldCheck, Award, Zap, Play } from 'lucide-react';
import { useMotionContext } from '../motion/MotionProvider';
import { SPRINGS, EASINGS, DURATIONS, STAGGERS } from '../motion/constants';

const heroContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: STAGGERS.dramatic, delayChildren: 0.15 },
  },
};

const heroChildVariants = {
  hidden: { opacity: 0, y: 40, filter: 'blur(8px)' },
  visible: {
    opacity: 1, y: 0, filter: 'blur(0px)',
    transition: { duration: DURATIONS.slow, ease: EASINGS.outExpo },
  },
};

const badgeVariants = {
  hidden: { opacity: 0, scale: 0.75, y: 24 },
  visible: {
    opacity: 1, scale: 1, y: 0,
    transition: { type: 'spring', ...SPRINGS.bouncy },
  },
};

export const Hero3DShowcase = ({ uiTranslations, language, setSelectedCategory, setSelectedSeller, onOpenTrailer }) => {
  const containerRef = useRef(null);
  const { prefersReducedMotion } = useMotionContext();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const scale    = useTransform(scrollYProgress, [0, 0.8], prefersReducedMotion ? [1, 1] : [0.92, 1.05]);
  const rotateX  = useTransform(scrollYProgress, [0, 0.8], prefersReducedMotion ? [0, 0] : [12, 0]);
  const rotateY  = useTransform(scrollYProgress, [0, 0.8], prefersReducedMotion ? [0, 0] : [-8, 0]);
  const opacity  = useTransform(scrollYProgress, [0, 0.15, 0.75, 1], [0.85, 1, 1, 0.35]);
  const badge1Y  = useTransform(scrollYProgress, [0, 1], prefersReducedMotion ? [0, 0] : [0, -140]);
  const badge2Y  = useTransform(scrollYProgress, [0, 1], prefersReducedMotion ? [0, 0] : [0, 160]);
  const badge3Y  = useTransform(scrollYProgress, [0, 1], prefersReducedMotion ? [0, 0] : [0, -100]);
  const titleExitY = useTransform(scrollYProgress, [0.45, 1], prefersReducedMotion ? [0, 0] : [0, -55]);
  const imageExitY = useTransform(scrollYProgress, [0.45, 1], prefersReducedMotion ? [0, 0] : [0, -90]);
  const ctaExitY   = useTransform(scrollYProgress, [0.55, 1], prefersReducedMotion ? [0, 0] : [0, -32]);

  return (
    <m.div
      ref={containerRef}
      className="relative pt-6 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
      variants={prefersReducedMotion ? {} : heroContainerVariants}
      initial="hidden"
      animate="visible"
    >
      <m.div style={{ opacity }} className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

        {/* ── LEFT: Showcase Image ─────────────────────────────────────────── */}
        <m.div
          className="lg:col-span-6 relative [perspective:1200px]"
          variants={heroChildVariants}
          style={{ y: imageExitY }}
        >
          <m.div
            style={{ scale, rotateX, rotateY, transformStyle: 'preserve-3d' }}
            className="relative aspect-[4/3] rounded-3xl overflow-hidden group cursor-pointer gpu-accelerated"
            style={{
              scale, rotateX, rotateY, transformStyle: 'preserve-3d',
              border: '1px solid rgba(212,163,66,0.2)',
              boxShadow: '0 30px 80px -20px rgba(0,0,0,0.6), 0 0 0 1px rgba(212,163,66,0.06)',
            }}
          >
            {/* Corner accent lines — GTA VI style */}
            <div className="absolute top-3 left-3 z-20 pointer-events-none">
              <div className="w-8 h-px bg-[#D4A342]" /><div className="w-px h-8 bg-[#D4A342] -mt-px" />
            </div>
            <div className="absolute top-3 right-3 z-20 pointer-events-none">
              <div className="w-8 h-px bg-[#D4A342] ml-auto" /><div className="w-px h-8 bg-[#D4A342] -mt-px ml-auto" />
            </div>
            <div className="absolute bottom-3 left-3 z-20 pointer-events-none">
              <div className="w-px h-8 bg-[#D4A342]" /><div className="w-8 h-px bg-[#D4A342]" />
            </div>
            <div className="absolute bottom-3 right-3 z-20 pointer-events-none">
              <div className="w-px h-8 bg-[#D4A342] ml-auto" /><div className="w-8 h-px bg-[#D4A342] ml-auto" />
            </div>

            {/* Ambient Radial Spotlight */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(212,163,66,0.22),transparent_65%)] pointer-events-none z-10" />

            {/* Scanlines overlay */}
            <div
              className="absolute inset-0 z-10 pointer-events-none opacity-[0.04]"
              style={{
                backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,1) 2px, rgba(0,0,0,1) 4px)',
              }}
            />

            {/* Vignette */}
            <div className="absolute inset-0 z-10 pointer-events-none"
              style={{ background: 'radial-gradient(ellipse at center, transparent 30%, rgba(0,0,0,0.7) 100%)' }} />

            <img
              src="https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=900&auto=format&fit=crop&q=85"
              alt="Gano Excel Café Orgánico"
              className="w-full h-full object-cover opacity-75 group-hover:scale-105 transition-transform duration-1200 ease-out"
              style={{ transition: 'transform 1.2s cubic-bezier(0.16, 1, 0.3, 1)' }}
            />

            {/* Bottom caption overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A0603] via-[#0A0603]/50 to-transparent flex flex-col justify-end p-7 z-20">
              {/* Live badge */}
              <div className="flex items-center gap-2 mb-3">
                <div className="relative flex items-center gap-1.5 px-2.5 py-1 rounded-full"
                  style={{ background: 'rgba(212,163,66,0.15)', border: '1px solid rgba(212,163,66,0.35)' }}>
                  <div className="w-1.5 h-1.5 rounded-full bg-[#D4A342] animate-pulse" />
                  <span className="text-[9px] font-black uppercase tracking-[0.25em] text-[#D4A342]">
                    Ganoderma Lucidum
                  </span>
                </div>
              </div>
              <span className="text-xs uppercase tracking-widest text-[#D4A342] font-bold mb-1.5 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 animate-pulse" /> GanoCafé 3-in-1 Orgánico
              </span>
              <p className="text-sm text-zinc-300 font-serif leading-relaxed">
                El primer café saludable del mundo enriquecido con 6 variedades puras de Ganoderma Lucidum.
              </p>
            </div>

            {/* Play Button */}
            {onOpenTrailer && (
              <div
                onClick={(e) => { e.stopPropagation(); onOpenTrailer(); }}
                className="absolute inset-0 flex items-center justify-center bg-black/25 group-hover:bg-black/10 transition-colors z-30"
              >
                <div className="relative">
                  {/* Ripple */}
                  <div className="absolute inset-0 rounded-full bg-[#D4A342]/20 animate-ping" />
                  <div className="w-18 h-18 sm:w-20 sm:h-20 rounded-full p-0.5 group-hover:scale-110 transition-transform duration-300"
                    style={{ background: 'linear-gradient(135deg, #D4A342, #C48B36, #D32F2F)' }}>
                    <div className="w-full h-full rounded-full bg-[#0A0603]/90 flex items-center justify-center backdrop-blur-sm">
                      <Play className="w-8 h-8 text-[#D4A342] fill-current ml-1" />
                    </div>
                  </div>
                </div>
              </div>
            )}
          </m.div>

          {/* ── Floating Badges ──────────────────────────────────────────── */}
          <m.div style={{ y: badge1Y }} variants={badgeVariants}
            className="absolute -top-4 -left-4 z-20 hidden md:flex items-center gap-2.5 px-4 py-2.5 rounded-2xl text-xs font-bold"
            style={{ background: 'rgba(10,6,3,0.92)', border: '1px solid rgba(212,163,66,0.4)', backdropFilter: 'blur(16px)', boxShadow: '0 8px 32px rgba(0,0,0,0.5)' }}>
            <div className="p-1.5 rounded-lg" style={{ background: 'rgba(211,47,47,0.2)', border: '1px solid rgba(211,47,47,0.3)' }}>
              <Zap className="w-4 h-4 text-[#D4A342]" />
            </div>
            <span className="text-[#C5A880]">✦ Extracto 6 Hongos Reishi</span>
          </m.div>

          <m.div style={{ y: badge2Y }} variants={badgeVariants}
            className="absolute top-1/2 -right-6 z-20 hidden md:flex items-center gap-2.5 px-4 py-2.5 rounded-2xl text-xs font-bold"
            style={{ background: 'rgba(10,6,3,0.92)', border: '1px solid rgba(212,163,66,0.4)', backdropFilter: 'blur(16px)', boxShadow: '0 8px 32px rgba(0,0,0,0.5)' }}>
            <div className="p-1.5 rounded-lg" style={{ background: 'rgba(212,163,66,0.15)', border: '1px solid rgba(212,163,66,0.3)' }}>
              <Award className="w-4 h-4 text-[#D4A342]" />
            </div>
            <span className="text-white">✦ 200+ Fitonutrientes</span>
          </m.div>

          <m.div style={{ y: badge3Y }} variants={badgeVariants}
            className="absolute -bottom-4 left-1/4 z-20 hidden md:flex items-center gap-2.5 px-4 py-2.5 rounded-2xl text-xs font-bold"
            style={{ background: 'rgba(10,6,3,0.92)', border: '1px solid rgba(212,163,66,0.4)', backdropFilter: 'blur(16px)', boxShadow: '0 8px 32px rgba(0,0,0,0.5)' }}>
            <div className="p-1.5 rounded-lg" style={{ background: 'rgba(212,163,66,0.15)' }}>
              <ShieldCheck className="w-4 h-4 text-[#D4A342]" />
            </div>
            <span className="text-[#D4A342]">✦ Cambio en 7 Días</span>
          </m.div>
        </m.div>

        {/* ── RIGHT: Text & CTA ────────────────────────────────────────────── */}
        <m.div
          className="lg:col-span-6 space-y-7 text-left lg:pl-6"
          style={{ y: titleExitY }}
        >
          {/* Tag row */}
          <m.div variants={heroChildVariants} className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-[#D4A342] text-xs font-black uppercase tracking-wider"
              style={{ background: 'rgba(212,163,66,0.1)', border: '1px solid rgba(212,163,66,0.3)', backdropFilter: 'blur(12px)' }}>
              <Sparkles className="w-3.5 h-3.5 animate-pulse" /> {uiTranslations[language].distribuidor}
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-widest text-[#D4A342]"
              style={{ background: 'rgba(212,163,66,0.12)', border: '1px solid rgba(212,163,66,0.3)' }}>
              DISPONIBLE 2026
            </span>
          </m.div>

          {/* Accent line before title */}
          <m.div variants={heroChildVariants} className="flex items-center gap-3">
            <div className="h-px w-10" style={{ background: 'linear-gradient(90deg, #D4A342, transparent)' }} />
            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-[#D4A342]/60">
              {language === 'es' ? 'Anderson Daniel Ballen' : 'Anderson Daniel Ballen'}
            </span>
          </m.div>

          {/* Main Title */}
          <m.h1
            variants={heroChildVariants}
            className="font-serif tracking-tight leading-[1.08]"
            style={{ fontSize: 'clamp(2.4rem, 5vw, 4rem)', fontWeight: 900, color: 'white' }}
          >
            {language === 'es' ? (
              <>Tu Camino hacia el{' '}
                <span style={{ background: 'linear-gradient(135deg, #D4A342 0%, #F0D080 50%, #C48B36 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', display: 'block', fontStyle: 'italic' }}>
                  Bienestar y Libertad
                </span>
              </>
            ) : (
              <>Your Path to{' '}
                <span style={{ background: 'linear-gradient(135deg, #D4A342 0%, #F0D080 50%, #C48B36 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', display: 'block', fontStyle: 'italic' }}>
                  Wellness & Freedom
                </span>
              </>
            )}
          </m.h1>

          {/* Description */}
          <m.p
            variants={heroChildVariants}
            className="text-base sm:text-lg text-zinc-300 font-light leading-relaxed max-w-xl"
            style={{ backdropFilter: 'blur(8px)' }}
          >
            {uiTranslations[language].camino_desc}
          </m.p>

          {/* Inline stats */}
          <m.div variants={heroChildVariants}
            className="flex items-center gap-6 py-4 border-y"
            style={{ borderColor: 'rgba(212,163,66,0.15)' }}>
            {[
              { val: '70+', label: language === 'es' ? 'Países' : 'Countries' },
              { val: '25+', label: language === 'es' ? 'Años' : 'Years' },
              { val: '7', label: language === 'es' ? 'Días Reto' : 'Day Challenge' },
            ].map((s, i) => (
              <div key={i} className="text-center">
                <div className="font-serif font-black text-xl" style={{ color: '#D4A342' }}>{s.val}</div>
                <div className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">{s.label}</div>
              </div>
            ))}
          </m.div>

          {/* CTAs */}
          <m.div
            variants={heroChildVariants}
            className="flex flex-col sm:flex-row gap-3 pt-1"
            style={{ y: ctaExitY }}
          >
            {onOpenTrailer && (
              <m.button
                whileHover={prefersReducedMotion ? {} : { scale: 1.04, y: -2 }}
                whileTap={prefersReducedMotion ? {} : { scale: 0.97 }}
                onClick={onOpenTrailer}
                className="gta-shimmer-btn px-8 py-4 text-white font-extrabold rounded-full tracking-wider flex items-center justify-center gap-2.5 group cursor-pointer"
                style={{
                  background: 'linear-gradient(135deg, #D32F2F 0%, #B71C1C 100%)',
                  boxShadow: '0 12px 40px rgba(211,47,47,0.4)',
                  border: '1px solid rgba(255,100,100,0.2)',
                }}
              >
                <Play className="w-4 h-4 fill-white" /> Ver Tráiler
              </m.button>
            )}

            <m.button
              whileHover={prefersReducedMotion ? {} : { scale: 1.04, y: -2 }}
              whileTap={prefersReducedMotion ? {} : { scale: 0.97 }}
              onClick={() => {
                setSelectedCategory('bebida');
                setSelectedSeller('gano');
                setTimeout(() => window.scrollTo({ top: 0, behavior: 'smooth' }), 50);
              }}
              className="gta-shimmer-btn px-8 py-4 font-extrabold rounded-full tracking-wider flex items-center justify-center gap-2.5 group cursor-pointer"
              style={{
                background: 'linear-gradient(135deg, #D4A342 0%, #C48B36 100%)',
                color: '#1E0F0B',
                boxShadow: '0 12px 40px rgba(212,163,66,0.4)',
              }}
            >
              {uiTranslations[language].ver_productos} <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1.5" />
            </m.button>

            <m.button
              whileHover={prefersReducedMotion ? {} : { scale: 1.04, y: -2 }}
              whileTap={prefersReducedMotion ? {} : { scale: 0.97 }}
              onClick={() => setSelectedCategory('oportunidad')}
              className="px-8 py-4 font-extrabold rounded-full tracking-wider flex items-center justify-center gap-2.5 cursor-pointer transition-all duration-300"
              style={{
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(212,163,66,0.3)',
                color: '#D4A342',
                backdropFilter: 'blur(12px)',
              }}
            >
              <Users className="w-4 h-4" /> {uiTranslations[language].unirme_equipo}
            </m.button>
          </m.div>
        </m.div>
      </m.div>
    </m.div>
  );
};

export default Hero3DShowcase;
