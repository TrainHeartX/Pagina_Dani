/**
 * AwwwardsHeroReel — ACT I: Hyper-Immersive 3D Spatial Stage & Video Showreel
 * Features:
 *  - Real-time 3D perspective mouse-tilt stage (multi-layer Z-depth parallax)
 *  - Full-bleed living cinema video backdrop + volumetric golden god-rays
 *  - Interactive 3D Holographic Director's Monitor (/videoanderson.mp4) with 1-click inline sound & IMAX modal
 *  - Interactive 5-Act Spatial Deck (3D Chapter Portal Cards) at the base of the stage
 */
import React, { useState, useRef } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
  AnimatePresence,
} from 'framer-motion';
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize2,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Award,
  Zap,
  Globe2,
  Film,
  X,
} from 'lucide-react';
import { CINEMA_ACTS } from './chaptersConfig';
import { playGoldChimeSound, playHoverTickSound } from '../../services/spatialAudioEngine';

export default function AwwwardsHeroReel({
  language = 'es',
  onSelectAct,
  onOpenTrailer,
  isAndersonModalOpen,
  setIsAndersonModalOpen,
  externalVideoModalOpen,
  onCloseExternalVideoModal,
}) {
  const containerRef = useRef(null);
  const inlineVideoRef = useRef(null);
  const [isPlayingInline, setIsPlayingInline] = useState(true);
  const [isMutedInline, setIsMutedInline] = useState(true);
  const [localModalOpen, setLocalModalOpen] = useState(false);

  const modalOpen =
    Boolean(isAndersonModalOpen) ||
    Boolean(externalVideoModalOpen) ||
    localModalOpen;

  const openModal = () => {
    playGoldChimeSound();
    if (setIsAndersonModalOpen) setIsAndersonModalOpen(true);
    setLocalModalOpen(true);
  };

  const closeModal = () => {
    if (setIsAndersonModalOpen) setIsAndersonModalOpen(false);
    if (onCloseExternalVideoModal) onCloseExternalVideoModal();
    setLocalModalOpen(false);
  };

  // 3D Mouse Tilt Values
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [6, -6]), {
    stiffness: 120,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-8, 8]), {
    stiffness: 120,
    damping: 22,
  });
  const monitorRotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-14, 10]), {
    stiffness: 110,
    damping: 20,
  });

  const handleMouseMove = (e) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(nx);
    mouseY.set(ny);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const bgScale = useTransform(scrollYProgress, [0, 1], [1.04, 1.22]);
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '16%']);

  const toggleInlinePlay = (e) => {
    e.stopPropagation();
    const v = inlineVideoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play();
      setIsPlayingInline(true);
    } else {
      v.pause();
      setIsPlayingInline(false);
    }
  };

  const toggleInlineMute = (e) => {
    e.stopPropagation();
    const v = inlineVideoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setIsMutedInline(v.muted);
  };

  return (
    <section
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full min-h-screen flex flex-col justify-between overflow-hidden pt-20 sm:pt-24 pb-24 sm:pb-28 px-4 sm:px-8 lg:px-14"
      style={{ perspective: '1600px' }}
    >
      {/* ── Layer 1: Full-Bleed Living Cinema Video & Volumetric Backdrop ── */}
      <motion.div
        style={{ scale: bgScale, y: bgY }}
        className="absolute inset-0 pointer-events-none z-0"
      >
        <img
          src="./coffee_bg.png"
          alt="Gano Excel Botanical Origin"
          className="w-full h-full object-cover opacity-35"
        />
        {/* Volumetric God-Rays & Obsidian Vignette */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 22% 30%, rgba(212,163,66,0.22) 0%, transparent 50%), radial-gradient(circle at 78% 45%, rgba(211,47,47,0.16) 0%, transparent 52%), linear-gradient(180deg, rgba(5,3,1,0.82) 0%, rgba(5,3,1,0.42) 45%, #050301 100%)',
          }}
        />
      </motion.div>

      {/* ── Layer 2: 3D Mouse-Reactive Widescreen Stage ───────────────────── */}
      <motion.div
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className="relative z-10 max-w-[1440px] w-full mx-auto my-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center pt-4"
      >
        {/* Left 7 Columns: Monumental Kinetic Typography & Magnetic CTAs */}
        <div
          className="lg:col-span-7 space-y-6 text-left"
          style={{ transform: 'translateZ(35px)' }}
        >
          {/* Eyebrow Telemetry Pill */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="inline-flex flex-wrap items-center gap-2 px-3 sm:px-4 py-1.5 rounded-2xl sm:rounded-full bg-[#140A06]/90 border border-[#D4A342]/45 shadow-[0_0_35px_rgba(212,163,66,0.25)] backdrop-blur-xl max-w-full"
          >
            <span className="w-2 h-2 rounded-full bg-[#D32F2F] animate-ping shrink-0" />
            <span className="font-mono text-[9px] sm:text-[10px] font-black uppercase tracking-[0.12em] sm:tracking-[0.24em] text-[#F0D080]">
              {language === 'es'
                ? 'EXPERIENCIA INMERSIVA EN 5 ACTOS // RETO 7 DÍAS'
                : '5-ACT IMMERSIVE EXPERIENCE // 7-DAY CHALLENGE'}
            </span>
            <span className="px-2 py-0.5 rounded bg-gradient-to-r from-[#F0D080] to-[#D4A342] text-[#050301] font-mono text-[9px] font-black">
              ANDERSON BALLEN R#1
            </span>
          </motion.div>

          {/* Monumental Display Headline */}
          <div className="space-y-1">
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="font-serif font-black tracking-tight text-white leading-[0.95] drop-shadow-[0_15px_35px_rgba(0,0,0,0.85)]"
              style={{ fontSize: 'clamp(2.15rem, 5.2vw, 5.2rem)' }}
            >
              {language === 'es' ? (
                <>
                  El Arte del Café{' '}
                  <span
                    className="italic block sm:inline"
                    style={{
                      background:
                        'linear-gradient(135deg, #FAF6F0 0%, #F0D080 38%, #D4A342 70%, #FF6B5B 100%)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                    }}
                  >
                    Celular &amp; Consciente.
                  </span>
                </>
              ) : (
                <>
                  The Art of{' '}
                  <span
                    className="italic block sm:inline"
                    style={{
                      background:
                        'linear-gradient(135deg, #FAF6F0 0%, #F0D080 38%, #D4A342 70%, #FF6B5B 100%)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                    }}
                  >
                    Cellular Coffee.
                  </span>
                </>
              )}
            </motion.h1>
          </div>

          {/* Editorial Lead Paragraph */}
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.22 }}
            className="text-sm sm:text-base md:text-lg text-[#FAF6F0]/85 font-light leading-relaxed max-w-2xl"
          >
            {language === 'es'
              ? 'Sumérgete en un recorrido cinematográfico en 5 Actos: vive la transformación celular de 7 días con las 6 cepas más puras de Ganoderma Lucidum orgánico, explora el laboratorio 3D interactivo y construye tu franquicia en EE. UU. junto a Anderson Daniel Ballen.'
              : 'Immerse yourself in a 5-Act cinematic journey: experience the 7-day cellular transformation with the 6 purest organic Ganoderma Lucidum strains, explore the interactive 3D lab, and build your US franchise with Anderson Daniel Ballen.'}
          </motion.p>

          {/* Primary & Secondary Magnetic CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.32 }}
            className="flex flex-wrap items-center gap-3.5 pt-2"
          >
            <button
              onClick={() => {
                playGoldChimeSound();
                onSelectAct('elixir');
              }}
              onMouseEnter={playHoverTickSound}
              className="w-full sm:w-auto justify-center group relative overflow-hidden px-5 sm:px-7 py-3.5 sm:py-4 rounded-2xl font-mono text-[11px] sm:text-xs font-black uppercase tracking-[0.12em] sm:tracking-[0.18em] text-[#050301] flex items-center gap-2.5 sm:gap-3 cursor-pointer transition-all duration-300 hover:scale-[1.04] shadow-[0_20px_55px_rgba(212,163,66,0.45)]"
              style={{
                background:
                  'linear-gradient(135deg, #FAF6F0 0%, #F0D080 45%, #D4A342 100%)',
              }}
            >
              <Sparkles className="w-4 h-4" />
              <span>
                {language === 'es'
                  ? 'Acto II · Vivir el Reto 7 Días'
                  : 'Act II · Experience 7-Day Challenge'}
              </span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={() => {
                playGoldChimeSound();
                onSelectAct('lab3d');
              }}
              onMouseEnter={playHoverTickSound}
              className="px-6 py-4 rounded-2xl bg-[#160B06]/90 hover:bg-[#D4A342]/20 border border-[#D4A342]/45 text-[#F0D080] font-mono text-xs font-bold uppercase tracking-[0.18em] flex items-center gap-2.5 transition-all cursor-pointer shadow-[0_10px_30px_rgba(0,0,0,0.6)]"
            >
              <Zap className="w-3.5 h-3.5 text-[#D4A342]" />
              <span>
                {language === 'es'
                  ? 'Acto III · Laboratorio 360°'
                  : 'Act III · 360° Lab'}
              </span>
            </button>

            <button
              onClick={() => {
                playGoldChimeSound();
                onSelectAct('boutique');
              }}
              onMouseEnter={playHoverTickSound}
              className="px-5 py-4 rounded-2xl bg-white/[0.04] hover:bg-white/[0.1] border border-white/15 text-[#FAF6F0] font-mono text-xs font-bold uppercase tracking-[0.15em] flex items-center gap-2 transition-all cursor-pointer"
            >
              <span>
                {language === 'es'
                  ? 'Acto IV · Boutique Café'
                  : 'Act IV · Coffee Boutique'}
              </span>
            </button>
          </motion.div>

          {/* Bio-Telemetry Metrics Strip */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.45, duration: 0.8 }}
            className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-[#D4A342]/20"
          >
            {[
              {
                value: '200+',
                label: language === 'es' ? 'Fitonutrientes' : 'Phytonutrients',
                icon: Zap,
              },
              {
                value: '150+',
                label: language === 'es' ? 'Antioxidantes' : 'Antioxidants',
                icon: ShieldCheck,
              },
              {
                value: '6 Cepas',
                label: language === 'es' ? 'Extracto Reishi' : 'Reishi Strains',
                icon: Award,
              },
              {
                value: '70+ Países',
                label: language === 'es' ? 'Expansión Global' : 'Global Network',
                icon: Globe2,
              },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <div
                  key={i}
                  className="p-3 rounded-2xl bg-[#0D0603]/85 border border-[#D4A342]/20 flex items-center gap-2.5 backdrop-blur-md hover:border-[#D4A342]/50 transition-colors"
                >
                  <div className="p-2 rounded-xl bg-[#D4A342]/15 text-[#F0D080]">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="font-serif text-base sm:text-lg font-black text-white leading-none">
                      {item.value}
                    </div>
                    <div className="text-[10px] font-mono uppercase tracking-wider text-[#C5A880] mt-0.5">
                      {item.label}
                    </div>
                  </div>
                </div>
              );
            })}
          </motion.div>
        </div>

        {/* Right 5 Columns: 3D Tilt Holographic Cinema Monitor (videoanderson.mp4) */}
        <motion.div
          style={{
            rotateY: monitorRotateY,
            transform: 'translateZ(65px)',
          }}
          className="lg:col-span-5 relative"
        >
          {/* Outer Pulsing Volumetric Halo */}
          <div className="absolute -inset-5 rounded-[2.2rem] bg-gradient-to-tr from-[#D4A342]/30 via-[#D32F2F]/20 to-[#F0D080]/20 blur-2xl pointer-events-none animate-pulse" />

          <div className="relative rounded-3xl overflow-hidden border border-[#D4A342]/55 bg-[#090402] shadow-[0_35px_100px_rgba(0,0,0,0.95)] group">
            {/* Top Camera Monitor Header */}
            <div className="px-3 sm:px-4 py-3 bg-[#120804] border-b border-[#D4A342]/25 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <span className="w-2 h-2 rounded-full bg-[#D32F2F] animate-ping shrink-0" />
                <span className="font-mono text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.12em] sm:tracking-[0.2em] text-[#F0D080] truncate">
                  PROYECCIÓN IMAX // ANDERSON
                </span>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  onClick={toggleInlinePlay}
                  className="p-1.5 rounded-lg bg-white/5 hover:bg-white/15 text-zinc-300 hover:text-white cursor-pointer"
                  title={isPlayingInline ? 'Pausar' : 'Reproducir'}
                >
                  {isPlayingInline ? (
                    <Pause className="w-3.5 h-3.5" />
                  ) : (
                    <Play className="w-3.5 h-3.5" />
                  )}
                </button>
                <button
                  onClick={toggleInlineMute}
                  className="px-2.5 py-1 rounded-lg bg-[#D4A342]/20 hover:bg-[#D4A342] text-[#F0D080] hover:text-[#050301] font-mono text-[9px] font-black uppercase tracking-wider flex items-center gap-1 transition-colors cursor-pointer"
                  title={
                    isMutedInline
                      ? 'Activar Sonido del Video'
                      : 'Silenciar Video'
                  }
                >
                  {isMutedInline ? (
                    <>
                      <VolumeX className="w-3 h-3" />
                      <span>MUTE</span>
                    </>
                  ) : (
                    <>
                      <Volume2 className="w-3 h-3" />
                      <span>ON AIR</span>
                    </>
                  )}
                </button>
                <button
                  onClick={openModal}
                  className="p-1.5 rounded-lg bg-white/5 hover:bg-[#D4A342] text-[#F0D080] hover:text-[#050301] transition-colors cursor-pointer"
                  title="Abrir en Cine Pantalla Completa"
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Video Viewport */}
            <div
              onClick={openModal}
              className="relative aspect-[4/3] bg-black overflow-hidden cursor-pointer"
            >
              <video
                ref={inlineVideoRef}
                src="./videoanderson.mp4"
                poster="./coffee_hero.png"
                autoPlay
                loop
                muted={isMutedInline}
                playsInline
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#060301] via-transparent to-black/25 pointer-events-none" />

              {/* Viewfinder HUD Reticle inside Monitor */}
              <div className="absolute top-3 left-3 w-4 h-4 border-t border-l border-[#F0D080]/50 pointer-events-none" />
              <div className="absolute top-3 right-3 w-4 h-4 border-t border-r border-[#F0D080]/50 pointer-events-none" />
              <div className="absolute bottom-14 left-3 w-4 h-4 border-b border-l border-[#F0D080]/50 pointer-events-none" />
              <div className="absolute bottom-14 right-3 w-4 h-4 border-b border-r border-[#F0D080]/50 pointer-events-none" />

              {/* Center Play / Sound Callout */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-16 h-16 rounded-full bg-[#050301]/75 border border-[#F0D080]/70 flex items-center justify-center backdrop-blur-md group-hover:scale-110 transition-transform shadow-[0_0_40px_rgba(212,163,66,0.65)]">
                  <Play className="w-7 h-7 text-[#F0D080] fill-current ml-0.5" />
                </div>
              </div>

              {/* Bottom Caption */}
              <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-2 pointer-events-none">
                <div>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#D4A342]/25 border border-[#D4A342]/50 font-mono text-[9px] font-bold uppercase tracking-widest text-[#F0D080]">
                    ✦ {language === 'es' ? 'Historia Oficial en Video' : 'Official Video Story'}
                  </span>
                  <h3 className="font-serif text-base sm:text-lg font-bold text-white mt-1">
                    Anderson Daniel Ballen · US-8849201
                  </h3>
                </div>
                <span className="px-2.5 py-1 rounded-lg bg-black/80 border border-[#D4A342]/40 font-mono text-[9px] text-[#F0D080] uppercase">
                  {language === 'es' ? 'Cine 4K' : '4K Cinema'}
                </span>
              </div>
            </div>

            {/* Bottom Dual Reel Bar */}
            <div className="p-3 sm:p-3.5 bg-[#0D0603] border-t border-[#D4A342]/25 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2">
              <button
                onClick={openModal}
                className="flex-1 py-2.5 px-3 rounded-xl bg-gradient-to-r from-[#D4A342]/25 to-[#D32F2F]/20 hover:from-[#F0D080] hover:to-[#D4A342] text-[#F0D080] hover:text-[#050301] border border-[#D4A342]/40 font-mono text-[10px] font-black uppercase tracking-wider transition-all flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>
                  {language === 'es'
                    ? 'Proyectar Historia con Sonido'
                    : 'Project Story with Sound'}
                </span>
              </button>
              <button
                onClick={() => onOpenTrailer && onOpenTrailer(0)}
                className="py-2.5 px-3.5 rounded-xl bg-white/5 hover:bg-white/15 border border-white/15 text-zinc-200 hover:text-white font-mono text-[10px] font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 cursor-pointer"
              >
                <Film className="w-3.5 h-3.5 text-[#D4A342]" />
                <span>
                  {language === 'es' ? 'Tráilers 4K (3)' : '4K Trailers (3)'}
                </span>
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* ── Layer 3: Interactive 5-Act Spatial Deck (3D Chapter Portal Strip) ── */}
      <div className="relative z-10 max-w-[1440px] w-full mx-auto pt-12">
        <div className="flex items-center justify-between mb-3 px-1">
          <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-[#F0D080] flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#D4A342]" />
            {language === 'es'
              ? 'NAVEGACIÓN ESPACIAL POR CAPÍTULOS — SELECCIONA UN ACTO PARA VIAJAR'
              : 'SPATIAL CHAPTER NAVIGATION — SELECT AN ACT TO WARP'}
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#C5A880]/70 hidden sm:inline">
            01 // 05 REEL
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {CINEMA_ACTS.map((act, idx) => {
            const copy = act[language] || act.es;
            const isFirst = idx === 0;
            return (
              <motion.button
                key={act.id}
                whileHover={{ y: -6, scale: 1.015 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  playGoldChimeSound();
                  onSelectAct(act.id);
                }}
                onMouseEnter={playHoverTickSound}
                className="group relative rounded-2xl overflow-hidden border text-left p-4 h-36 flex flex-col justify-between transition-all cursor-pointer"
                style={{
                  background: '#0B0503',
                  borderColor: isFirst
                    ? 'rgba(240, 208, 128, 0.65)'
                    : 'rgba(212, 163, 66, 0.22)',
                  boxShadow: isFirst
                    ? '0 10px 35px rgba(212, 163, 66, 0.22)'
                    : '0 10px 30px rgba(0, 0, 0, 0.6)',
                }}
              >
                {/* Card Background Preview */}
                <img
                  src={act.previewImage}
                  alt={copy.shortLabel}
                  className="absolute inset-0 w-full h-full object-cover opacity-25 group-hover:opacity-45 group-hover:scale-110 transition-all duration-700 pointer-events-none"
                />
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(8,4,2,0.75) 0%, rgba(8,4,2,0.4) 40%, rgba(6,3,1,0.95) 100%)',
                  }}
                />

                {/* Top Roman Numeral & Timecode */}
                <div className="relative z-10 flex items-center justify-between w-full">
                  <span
                    className="px-2 py-0.5 rounded font-mono text-[9px] font-black uppercase tracking-widest"
                    style={{
                      background: isFirst
                        ? 'linear-gradient(135deg, #F0D080, #D4A342)'
                        : 'rgba(212,163,66,0.18)',
                      color: isFirst ? '#050301' : '#F0D080',
                    }}
                  >
                    {act.roman}
                  </span>
                  <span className="font-mono text-[9px] text-[#C5A880]/80">
                    {act.timecode.slice(0, 8)}
                  </span>
                </div>

                {/* Bottom Chapter Title */}
                <div className="relative z-10">
                  <div className="font-serif text-base font-bold text-white group-hover:text-[#F0D080] transition-colors flex items-center justify-between">
                    <span>
                      {act.actNumber}. {copy.shortLabel}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#D4A342] opacity-70 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                  </div>
                  <p className="text-[10px] text-[#C5A880] truncate mt-0.5">
                    {copy.subtitle}
                  </p>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
