/**
 * CardStackingReto — Cinematic Dark Edition v2
 *
 * Mejoras:
 * - Fondo oscuro premium por tarjeta (vs blanco plano)
 * - Número watermark gigante (01 / 02 / 03) por detrás
 * - Borde gradiente dorado
 * - Tag de día con color tipo badge GTA VI
 * - Quote con comilla tipográfica gigante en gold
 * - Checkmarks de resultado con icono premium
 * - Línea dorada decorativa bajo el título del encabezado
 * - Accent color por tarjeta (Ganoderma / Reishi / Bienestar)
 */
import React, { useRef, useState } from 'react';
import { m, useScroll, useTransform } from 'framer-motion';
import { Play } from 'lucide-react';
import { useMotionContext } from '../motion/MotionProvider';
import { SPRINGS, EASINGS, DURATIONS } from '../motion/constants';

const CARD_ACCENT = [
  { hex: '#D4A342', label: 'Café Ganoderma', tag: '🍄 Reishi' },
  { hex: '#D32F2F', label: 'Vitalidad', tag: '⚡ Energía' },
  { hex: '#2E7D32', label: 'Bienestar', tag: '🌿 Salud' },
];

export const CardStackingReto = ({ uiTranslations, language }) => {
  const { prefersReducedMotion } = useMotionContext();

  const cardsData = [
    {
      id: 'anderson-story',
      num: '01',
      title: 'Anderson Daniel Ballen',
      role: uiTranslations[language].creador_reto,
      badge: uiTranslations[language].mi_transformacion,
      quote: uiTranslations[language].testimonio_anderson,
      image: './Imagenes/WhatsApp%20Image%202026-07-10%20at%2010.43.20%20PM%20(2).jpeg',
    },
    {
      id: 'participant-1',
      num: '02',
      title: 'Testimonio de Vitalidad',
      role: uiTranslations[language].participante_reto,
      badge: 'Día 3 — Energía Limpia',
      quote: '"Decidí darle una oportunidad de 7 días al café orgánico enriquecido y los resultados fueron asombrosos. El cansancio constante desapareció y recuperé vitalidad para todo el día."',
      image: './Imagenes/1.jpeg',
      video: './Testimonios/1.mp4',
      poster: './Testimonios/poster_1.jpg',
    },
    {
      id: 'participant-2',
      num: '03',
      title: 'Testimonio de Rendimiento',
      role: uiTranslations[language].participante_reto,
      badge: 'Día 7 — Salud Digestiva',
      quote: '"Integrar el Ganoderma Lucidum a mi rutina diaria reguló mi digestión y eliminó la pesadez tras cada comida. Es una verdadera diferencia en bienestar."',
      image: './Imagenes/WhatsApp%20Image%202026-07-10%20at%2010.43.20%20PM%20(1).jpeg',
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      {/* Section header */}
      <div className="text-center space-y-5 max-w-3xl mx-auto mb-20">
        <div className="flex items-center justify-center gap-3">
          <div className="h-px flex-1 max-w-[80px]" style={{ background: 'linear-gradient(90deg, transparent, #D4A342)' }} />
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-[10px] font-black uppercase tracking-[0.25em]"
            style={{ background: 'rgba(212,163,66,0.12)', border: '1px solid rgba(212,163,66,0.3)', color: '#D4A342' }}>
            ✦ {uiTranslations[language].testimonios_titulo}
          </span>
          <div className="h-px flex-1 max-w-[80px]" style={{ background: 'linear-gradient(90deg, #D4A342, transparent)' }} />
        </div>

        <h2 className="font-serif leading-[1.1]" style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 900, color: '#FFFFFF' }}>
          {language === 'es' ? (
            <>El Reto de los{' '}
              <span style={{ background: 'linear-gradient(135deg, #D4A342, #F0D080)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', fontStyle: 'italic' }}>
                7 Días
              </span>
            </>
          ) : (
            <>The{' '}
              <span style={{ background: 'linear-gradient(135deg, #D4A342, #F0D080)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', fontStyle: 'italic' }}>
                7-Day
              </span>{' '}Challenge
            </>
          )}
        </h2>

        {/* Gold underline accent */}
        <div className="flex justify-center">
          <div className="h-0.5 w-24 rounded-full" style={{ background: 'linear-gradient(90deg, transparent, #D4A342, transparent)' }} />
        </div>

        <p className="text-sm text-white/70 leading-relaxed max-w-xl mx-auto">
          {uiTranslations[language].testimonios_desc}
        </p>
      </div>

      {/* STACKING CARDS */}
      <div className="space-y-12 max-w-4xl mx-auto pb-12">
        {cardsData.map((card, index) => (
          <StackingCardItem
            key={card.id}
            card={card}
            index={index}
            total={cardsData.length}
            accent={CARD_ACCENT[index]}
            prefersReducedMotion={prefersReducedMotion}
          />
        ))}
      </div>
    </div>
  );
};

const StackingCardItem = ({ card, index, total, accent, prefersReducedMotion }) => {
  const targetRef = useRef(null);
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const togglePlay = (e) => {
    e.stopPropagation();
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current.play();
      setIsPlaying(true);
    }
  };

  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ['start end', 'start start'],
  });

  const scale = useTransform(
    scrollYProgress,
    [0, 0.3, 0.6, 1],
    prefersReducedMotion ? [1, 1, 1, 1] : [0.88 + index * 0.03, 0.94, 0.98, 1]
  );
  const y = useTransform(scrollYProgress, [0, 1], prefersReducedMotion ? [0, 0] : [80, 0]);
  const cardOpacity = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    prefersReducedMotion ? [1, 1, 1] : [0.75, 0.93, 1]
  );

  return (
    <div
      ref={targetRef}
      style={{ top: `${88 + index * 28}px` }}
      className="sticky z-10"
    >
      <m.div
        style={{ scale, y, opacity: cardOpacity }}
        className="relative overflow-hidden rounded-3xl gpu-accelerated group"
        whileHover={prefersReducedMotion ? {} : {
          boxShadow: `0 32px 80px -16px rgba(0,0,0,0.8), 0 0 0 1px ${accent.hex}55`,
          transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] },
        }}
        style={{
          scale, y, opacity: cardOpacity,
          background: 'linear-gradient(135deg, #180D09 0%, #0E0704 100%)',
          border: `1px solid ${accent.hex}35`,
          boxShadow: `0 20px 60px rgba(0,0,0,0.6), 0 0 0 1px ${accent.hex}25`,
        }}
      >
        {/* Watermark number */}
        <div
          className="absolute -right-4 -top-6 font-black select-none pointer-events-none leading-none"
          style={{
            fontSize: 'clamp(100px, 20vw, 160px)',
            color: `${accent.hex}12`,
            fontFamily: '"Playfair Display", serif',
          }}
        >
          {card.num}
        </div>

        {/* Top accent bar */}
        <div className="absolute top-0 left-0 right-0 h-1"
          style={{ background: `linear-gradient(90deg, ${accent.hex}, ${accent.hex}55, transparent)` }} />

        {/* Corner accent */}
        <div className="absolute top-4 right-4">
          <span className="text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full"
            style={{ background: `${accent.hex}18`, color: accent.hex, border: `1px solid ${accent.hex}40` }}>
            {accent.tag}
          </span>
        </div>

        <div className="p-7 sm:p-9 flex flex-col md:flex-row items-start gap-8 relative z-10">
          {/* Image / Video column */}
          <div className="w-full md:w-[42%] shrink-0">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden relative bg-black flex items-center justify-center"
              style={{ boxShadow: `0 16px 40px rgba(0,0,0,0.5), 0 0 0 1px ${accent.hex}35` }}>
              {card.video ? (
                <>
                  <video
                    ref={videoRef}
                    src={card.video}
                    poster={card.poster || card.image}
                    playsInline
                    className="w-full h-full object-contain"
                    onEnded={() => setIsPlaying(false)}
                    onPause={() => setIsPlaying(false)}
                    onPlay={() => setIsPlaying(true)}
                    controls={isPlaying}
                  />
                  {!isPlaying && (
                    <button
                      type="button"
                      onClick={togglePlay}
                      className="absolute inset-0 flex flex-col items-center justify-center gap-2.5 bg-black/40 hover:bg-black/25 transition-all cursor-pointer group/btn z-10"
                      aria-label="Reproducir video testimonio"
                    >
                      <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full flex items-center justify-center bg-gradient-to-tr from-[#D4A342] via-[#FFD700] to-[#C48B36] text-[#0E0704] shadow-[0_0_35px_rgba(212,163,66,0.7)] group-hover/btn:scale-110 transition-transform duration-300">
                        <Play className="w-6 h-6 sm:w-7 sm:h-7 fill-current ml-1" />
                      </div>
                      <span className="px-3 py-1 rounded-full text-[10px] sm:text-[11px] font-black tracking-wider uppercase bg-black/85 text-white/95 border border-[#D4A342]/40 backdrop-blur-md shadow-lg">
                        ▶ Ver Video Testimonio (1 min)
                      </span>
                    </button>
                  )}
                  {/* Real video live indicator */}
                  <div className="absolute top-3 right-3 z-20 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-red-600/90 text-white text-[9px] sm:text-[10px] font-black uppercase tracking-wider shadow-lg pointer-events-none">
                    <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
                    Video Real
                  </div>
                </>
              ) : (
                <img
                  src={card.image}
                  alt={card.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              )}
              {/* Bottom gradient on image */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent flex items-end p-4 pointer-events-none">
                <span className="text-[10px] font-black uppercase tracking-wider px-3 py-1.5 rounded-full pointer-events-auto"
                  style={{ background: `${accent.hex}dd`, color: '#0A0603' }}>
                  {card.badge}
                </span>
              </div>
              {/* Corner accents on image */}
              <div className="absolute top-2 left-2 pointer-events-none">
                <div className="w-5 h-px" style={{ background: accent.hex }} />
                <div className="w-px h-5" style={{ background: accent.hex }} />
              </div>
              <div className="absolute bottom-12 right-2 pointer-events-none">
                <div className="w-px h-5 ml-auto" style={{ background: accent.hex }} />
                <div className="w-5 h-px ml-auto" style={{ background: accent.hex }} />
              </div>
            </div>
          </div>

          {/* Text column */}
          <div className="w-full md:flex-1 space-y-5 flex flex-col justify-between min-h-full">
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <div className="h-px w-6" style={{ background: accent.hex }} />
                <span className="text-[10px] font-black uppercase tracking-[0.25em]" style={{ color: accent.hex }}>
                  {card.role}
                </span>
              </div>

              <h3 className="font-serif text-2xl sm:text-3xl font-black leading-tight text-white">
                {card.title}
              </h3>

              {/* Quote with giant typography */}
              <div className="relative pt-4">
                <div
                  className="absolute -top-2 -left-1 font-serif leading-none select-none pointer-events-none"
                  style={{ fontSize: 72, color: `${accent.hex}40`, lineHeight: 1 }}
                >
                  "
                </div>
                <p className="text-sm sm:text-base text-white/80 leading-relaxed italic pl-5 border-l-2"
                  style={{ borderColor: `${accent.hex}50` }}>
                  {card.quote}
                </p>
              </div>
            </div>

            {/* Result badge */}
            <div className="pt-5 flex items-center gap-3 flex-wrap"
              style={{ borderTop: `1px solid ${accent.hex}20` }}>
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold"
                style={{ background: `${accent.hex}12`, color: '#2E7D32', border: '1px solid rgba(46,125,50,0.25)' }}>
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                </svg>
                Resultado Comprobado en 7 Días
              </div>
              <div className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">
                Gano Excel US ✦ {accent.label}
              </div>
            </div>
          </div>
        </div>
      </m.div>
    </div>
  );
};

export default CardStackingReto;
