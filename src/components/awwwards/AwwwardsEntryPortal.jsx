/**
 * AwwwardsEntryPortal — Sensory Cinema Ignition Portal & Side-Edge Spatial Portals
 * 1. Entry Portal: Greets the user like an Awwwards Site of the Year (Lusion / Gucci Ancora),
 *    calibrates 0-100%, and unlocks Web Audio 432Hz + 3D Warp flight in 1 click.
 * 2. Edge Portals & Chapter Footer Portal: Let the user warp between the 5 Acts
 *    with 3D depth transitions and zero friction.
 */
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles,
  Volume2,
  VolumeX,
  ArrowRight,
  ArrowLeft,
  Compass,
  Disc,
} from 'lucide-react';
import { CINEMA_ACTS } from './chaptersConfig';
import {
  toggleAmbientSoundscape,
  getAmbientPlayingState,
  playGoldChimeSound,
  playHoverTickSound,
} from '../../services/spatialAudioEngine';

export default function AwwwardsEntryPortal({
  isOpen = false,
  onClose,
  language = 'es',
  onEnterExperience,
}) {
  const [isVisible, setIsVisible] = useState(isOpen);
  const [progress, setProgress] = useState(100);
  const [isReady, setIsReady] = useState(true);

  useEffect(() => {
    setIsVisible(isOpen);
  }, [isOpen]);

  const handleEnter = (enableAudio = false) => {
    playGoldChimeSound();
    if (enableAudio && !getAmbientPlayingState()) {
      toggleAmbientSoundscape();
    }
    setIsVisible(false);
    if (onClose) onClose();
    if (onEnterExperience) {
      onEnterExperience(enableAudio);
    }
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            scale: 1.08,
            filter: 'blur(18px)',
            transition: { duration: 0.85, ease: [0.16, 1, 0.3, 1] },
          }}
          className="fixed inset-0 z-[200] flex flex-col items-center justify-between p-6 sm:p-10 overflow-hidden select-none"
          style={{
            background:
              'radial-gradient(circle at 50% 45%, #1A0C06 0%, #090402 55%, #040201 100%)',
          }}
        >
          {/* Ambient Video Silhouette in Portal Background */}
          <div className="absolute inset-0 pointer-events-none opacity-25 overflow-hidden">
            <video
              src="./videoanderson.mp4"
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-cover scale-110 blur-[3px]"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'radial-gradient(circle at center, rgba(5,3,1,0.45) 0%, #040201 85%)',
              }}
            />
          </div>

          {/* Top Telemetry Bar */}
          <div className="relative z-10 w-full max-w-6xl flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.3em] text-[#C5A880]/80">
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#D4A342] animate-ping" />
              AWWWARDS SOTD EDITION // 2026
            </span>
            <span className="hidden sm:inline text-[#F0D080]">
              ANDERSON DANIEL BALLEN · US-8849201
            </span>
            <span>432Hz SPATIAL AUDIO + WEBGL</span>
          </div>

          {/* Center Alchemical Ring & Ignition Core */}
          <div className="relative z-10 flex flex-col items-center text-center max-w-2xl mx-auto my-auto py-8">
            {/* Rotating Sacred Geometry Portal Ring */}
            <div className="relative w-44 h-44 sm:w-56 sm:h-56 flex items-center justify-center mb-8">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-0 rounded-full border border-dashed border-[#D4A342]/40"
              />
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-3 rounded-full border border-[#D32F2F]/35"
              />
              <div
                className="absolute inset-6 rounded-full border border-[#F0D080]/30 flex flex-col items-center justify-center backdrop-blur-md"
                style={{
                  background:
                    'radial-gradient(circle, rgba(212,163,66,0.18) 0%, rgba(12,6,3,0.9) 75%)',
                  boxShadow: '0 0 60px rgba(212,163,66,0.28)',
                }}
              >
                <span className="font-mono text-[9px] uppercase tracking-[0.3em] text-[#C5A880]">
                  {isReady
                    ? language === 'es'
                      ? 'PORTAL LISTO'
                      : 'PORTAL READY'
                    : language === 'es'
                    ? 'CALIBRANDO'
                    : 'CALIBRATING'}
                </span>
                <span
                  className="font-serif text-4xl sm:text-5xl font-black tracking-tight mt-1"
                  style={{
                    background:
                      'linear-gradient(135deg, #FAF6F0 0%, #F0D080 50%, #D4A342 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                  }}
                >
                  {progress}%
                </span>
                <span className="font-mono text-[8px] uppercase tracking-[0.25em] text-[#D4A342] mt-1">
                  5 ACTOS · 360° LAB
                </span>
              </div>
            </div>

            {/* Title & Subtitle */}
            <span className="font-mono text-[10px] uppercase tracking-[0.35em] text-[#D4A342] mb-2">
              {language === 'es'
                ? 'EXPERIENCIA INMERSIVA EN 5 ACTOS'
                : '5-ACT IMMERSIVE EXPERIENCE'}
            </span>
            <h1
              className="font-serif text-3xl sm:text-5xl md:text-6xl font-black text-white tracking-tight leading-[1.02]"
            >
              {language === 'es' ? (
                <>
                  Reto de Bienestar{' '}
                  <span
                    className="italic font-light"
                    style={{
                      background:
                        'linear-gradient(135deg, #F0D080 0%, #D4A342 55%, #FF6B5B 100%)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                    }}
                  >
                    en 7 Días
                  </span>
                </>
              ) : (
                <>
                  7-Day Wellness{' '}
                  <span
                    className="italic font-light"
                    style={{
                      background:
                        'linear-gradient(135deg, #F0D080 0%, #D4A342 55%, #FF6B5B 100%)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                    }}
                  >
                    Cinema Experience
                  </span>
                </>
              )}
            </h1>
            <p className="text-xs sm:text-sm text-[#C5A880] max-w-lg mt-3 leading-relaxed">
              {language === 'es'
                ? 'Usa auriculares o activa el sonido espacial 432Hz para sumergirte en la alquimia del Ganoderma Lucidum orgánico, el laboratorio 3D y la visión de Anderson Daniel Ballen.'
                : 'Enable 432Hz spatial audio to immerse yourself in organic Ganoderma Lucidum alchemy, the 3D biotech lab, and Anderson Daniel Ballen’s vision.'}
            </p>

            {/* Ignition Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 mt-8 w-full sm:w-auto">
              <button
                onClick={() => handleEnter(true)}
                onMouseEnter={playHoverTickSound}
                className="w-full sm:w-auto group relative overflow-hidden px-8 py-4 rounded-2xl font-mono text-xs font-black uppercase tracking-[0.22em] text-[#050301] flex items-center justify-center gap-3 cursor-pointer transition-all duration-300 hover:scale-105 shadow-[0_0_50px_rgba(212,163,66,0.5)]"
                style={{
                  background:
                    'linear-gradient(135deg, #FAF6F0 0%, #F0D080 40%, #D4A342 100%)',
                }}
              >
                <Volume2 className="w-4 h-4 text-[#050301] animate-pulse" />
                <span>
                  {language === 'es'
                    ? 'Entrar en Modo Inmersivo (Audio + 3D)'
                    : 'Enter Immersive Mode (Audio + 3D)'}
                </span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={() => handleEnter(false)}
                onMouseEnter={playHoverTickSound}
                className="w-full sm:w-auto px-6 py-4 rounded-2xl border border-[#D4A342]/30 bg-[#120804]/80 hover:bg-[#D4A342]/15 text-[#C5A880] hover:text-white font-mono text-[11px] uppercase tracking-[0.2em] flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <VolumeX className="w-3.5 h-3.5" />
                <span>
                  {language === 'es' ? 'Entrar en Silencio' : 'Enter Muted'}
                </span>
              </button>
            </div>
          </div>

          {/* Bottom 5-Act Preview Strip */}
          <div className="relative z-10 w-full max-w-4xl grid grid-cols-5 gap-2 pt-4 border-t border-[#D4A342]/20">
            {CINEMA_ACTS.map((act) => (
              <div key={act.id} className="text-center">
                <span className="font-mono text-[9px] text-[#D4A342] block">
                  {act.roman}
                </span>
                <span className="font-serif text-[11px] text-white/80 hidden sm:block truncate">
                  {language === 'es' ? act.es.shortLabel : act.en.shortLabel}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/**
 * AwwwardsNextActPortal — Monumental Interactive Warp Portal at the end of each Act
 * Lets the user warp to the next Act with 3D particle acceleration and shutter wipe.
 */
export function AwwwardsNextActPortal({
  currentActId,
  onSelectAct,
  language = 'es',
}) {
  const currentIndex = CINEMA_ACTS.findIndex((a) => a.id === currentActId);
  const nextAct = CINEMA_ACTS[(currentIndex + 1) % CINEMA_ACTS.length];
  const prevAct =
    CINEMA_ACTS[(currentIndex - 1 + CINEMA_ACTS.length) % CINEMA_ACTS.length];
  const copy = nextAct[language] || nextAct.es;
  const prevCopy = prevAct[language] || prevAct.es;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-8 pt-10 pb-16 relative z-20">
      <div
        onClick={() => {
          playGoldChimeSound();
          onSelectAct(nextAct.id);
        }}
        onMouseEnter={playHoverTickSound}
        className="group relative rounded-[2rem] overflow-hidden border border-[#D4A342]/35 hover:border-[#F0D080] bg-[#0D0603]/95 p-8 sm:p-12 cursor-pointer transition-all duration-500 shadow-[0_30px_90px_rgba(0,0,0,0.85)] hover:shadow-[0_0_70px_rgba(212,163,66,0.28)]"
      >
        {/* Background Image Preview of Next Act */}
        <img
          src={nextAct.previewImage}
          alt={copy.title}
          className="absolute inset-0 w-full h-full object-cover opacity-20 group-hover:opacity-35 group-hover:scale-105 transition-all duration-700 pointer-events-none"
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(90deg, #070301 0%, rgba(12,6,3,0.88) 55%, rgba(12,6,3,0.55) 100%)',
          }}
        />

        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D4A342]/15 border border-[#D4A342]/40">
              <Compass className="w-3.5 h-3.5 text-[#F0D080] animate-spin" style={{ animationDuration: '10s' }} />
              <span className="font-mono text-[10px] font-black uppercase tracking-[0.25em] text-[#F0D080]">
                {language === 'es'
                  ? `CONTINUAR PELÍCULA · SIGUIENTE ESCENA (${nextAct.roman})`
                  : `CONTINUE FILM · NEXT SCENE (${nextAct.roman})`}
              </span>
            </div>
            <h3 className="font-serif text-3xl sm:text-4xl font-black text-white group-hover:text-[#F0D080] transition-colors">
              {nextAct.actNumber} — {copy.title}
            </h3>
            <p className="text-xs sm:text-sm text-[#C5A880] leading-relaxed">
              {copy.description}
            </p>
          </div>

          <div className="flex items-center gap-3 self-stretch md:self-center">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                playGoldChimeSound();
                onSelectAct(prevAct.id);
              }}
              className="px-4 py-4 rounded-2xl border border-white/15 bg-black/60 hover:border-[#D4A342]/50 text-zinc-300 hover:text-white font-mono text-[10px] uppercase tracking-wider flex items-center gap-2 transition-all cursor-pointer"
              title={prevCopy.title}
            >
              <ArrowLeft className="w-4 h-4 text-[#D4A342]" />
              <span className="hidden sm:inline">{prevAct.roman}</span>
            </button>

            <div
              className="flex-1 md:flex-initial px-7 py-4 rounded-2xl font-mono text-xs font-black uppercase tracking-[0.2em] text-[#050301] flex items-center justify-center gap-3 group-hover:scale-105 transition-transform shadow-[0_0_35px_rgba(212,163,66,0.45)]"
              style={{
                background:
                  'linear-gradient(135deg, #FAF6F0 0%, #F0D080 45%, #D4A342 100%)',
              }}
            >
              <span>
                {language === 'es'
                  ? `Viajar al ${nextAct.roman}`
                  : `Warp to ${nextAct.roman}`}
              </span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

