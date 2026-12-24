/**
 * AwwwardsTimelineDock — Interactive Bottom Film Scrubber & Auto-Cinema Controller
 * Features:
 * - Auto-Scroll Cinema Play/Pause ("MODO CINE AUTOMÁTICO")
 * - Interactive 5-Act timeline nodes with hover preview tooltips
 * - Prev / Next Act steppers
 * - Quick Anderson Video Showreel launcher
 */
import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, AnimatePresence } from 'framer-motion';
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Compass,
  Sparkles,
  Film,
  ChevronUp,
  ChevronDown,
} from 'lucide-react';
import { CINEMA_ACTS } from './chaptersConfig';
import { playHoverTickSound, playGoldChimeSound } from '../../services/spatialAudioEngine';

export default function AwwwardsTimelineDock({
  activeActId = 'genesis',
  onSelectAct,
  onOpenMenu,
  onOpenAndersonVideo,
  language = 'es',
}) {
  const { scrollYProgress } = useScroll();
  const [progressPct, setProgressPct] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(false);
  const [hoveredNode, setHoveredNode] = useState(null);
  const [isCollapsed, setIsCollapsed] = useState(() => (typeof window !== 'undefined' ? window.innerWidth < 1024 : true));
  const rafRef = useRef(null);

  useEffect(() => {
    return scrollYProgress.on('change', (v) => {
      setProgressPct(Math.min(100, Math.max(0, Math.round(v * 100))));
    });
  }, [scrollYProgress]);

  // Auto-Scroll Cinema Engine (glides page smoothly like a movie)
  useEffect(() => {
    if (!isAutoPlaying) {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      return;
    }

    const stopOnUserWheel = () => {
      setIsAutoPlaying(false);
    };

    window.addEventListener('wheel', stopOnUserWheel, { passive: true });
    window.addEventListener('touchstart', stopOnUserWheel, { passive: true });

    const step = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (window.scrollY >= maxScroll - 4) {
        const idx = Math.max(0, CINEMA_ACTS.findIndex((a) => a.id === activeActId));
        if (idx < CINEMA_ACTS.length - 1) {
          onSelectAct(CINEMA_ACTS[idx + 1].id);
          return;
        }
        setIsAutoPlaying(false);
        return;
      }
      window.scrollBy(0, 1.6);
      rafRef.current = requestAnimationFrame(step);
    };

    rafRef.current = requestAnimationFrame(step);

    return () => {
      window.removeEventListener('wheel', stopOnUserWheel);
      window.removeEventListener('touchstart', stopOnUserWheel);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [isAutoPlaying, activeActId, onSelectAct]);

  const currentIdx = Math.max(
    0,
    CINEMA_ACTS.findIndex((a) => a.id === activeActId)
  );

  const handlePrevAct = () => {
    const prevIdx = (currentIdx - 1 + CINEMA_ACTS.length) % CINEMA_ACTS.length;
    onSelectAct(CINEMA_ACTS[prevIdx].id);
  };

  const handleNextAct = () => {
    const nextIdx = (currentIdx + 1) % CINEMA_ACTS.length;
    onSelectAct(CINEMA_ACTS[nextIdx].id);
  };

  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-[55] w-full max-w-[calc(100vw-8.5rem)] lg:max-w-2xl px-2 sm:px-3 pointer-events-none">
      <div className="flex flex-col items-center">
        {/* Collapse / Expand Mini Toggle */}
        <button
          onClick={() => setIsCollapsed((c) => !c)}
          className="pointer-events-auto mb-1.5 px-3 py-0.5 rounded-full bg-[#0A0503]/90 border border-[#D4A342]/30 text-[9px] font-mono uppercase tracking-widest text-[#C5A880] hover:text-white flex items-center gap-1 backdrop-blur-xl cursor-pointer shadow-lg"
        >
          {isCollapsed ? (
            <>
              <ChevronUp className="w-3 h-3 text-[#D4A342]" />
              <span>{language === 'es' ? 'Mostrar Controles de Cine' : 'Show Cinema Scrubber'}</span>
            </>
          ) : (
            <>
              <ChevronDown className="w-3 h-3 text-[#D4A342]" />
              <span>
                {CINEMA_ACTS[currentIdx]?.roman} · {progressPct}%
              </span>
            </>
          )}
        </button>

        <AnimatePresence>
          {!isCollapsed && (
            <motion.div
              initial={{ y: 40, opacity: 0, scale: 0.95 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 40, opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="pointer-events-auto w-full rounded-2xl px-3 sm:px-5 py-2.5 flex items-center justify-between gap-2 sm:gap-4"
              style={{
                background: 'rgba(8, 4, 2, 0.88)',
                backdropFilter: 'blur(24px) saturate(190%)',
                WebkitBackdropFilter: 'blur(24px) saturate(190%)',
                border: '1px solid rgba(212, 163, 66, 0.28)',
                boxShadow: '0 25px 60px rgba(0, 0, 0, 0.85), 0 0 30px rgba(212, 163, 66, 0.08)',
              }}
            >
              {/* Left: Auto-Scroll Cinema Play/Pause + Prev/Next */}
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  onClick={() => {
                    playGoldChimeSound();
                    setIsAutoPlaying((p) => !p);
                  }}
                  className={`px-3 py-1.5 rounded-xl font-mono text-[10px] font-black uppercase tracking-wider flex items-center gap-1.5 transition-all cursor-pointer ${
                    isAutoPlaying
                      ? 'bg-[#D32F2F] text-white shadow-[0_0_20px_rgba(211,47,47,0.6)]'
                      : 'bg-gradient-to-r from-[#D4A342] to-[#C48B36] text-[#050301] hover:brightness-110'
                  }`}
                  title={
                    language === 'es'
                      ? 'Modo Piloto Automático: Desliza la página sola como una película'
                      : 'Auto-Scroll Cinema Mode'
                  }
                >
                  {isAutoPlaying ? (
                    <>
                      <Pause className="w-3 h-3 fill-current" />
                      <span className="hidden sm:inline">{language === 'es' ? 'PAUSAR' : 'PAUSE'}</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-3 h-3 fill-current" />
                      <span className="hidden sm:inline">{language === 'es' ? 'AUTO-CINE' : 'AUTO-REEL'}</span>
                    </>
                  )}
                </button>

                <button
                  onClick={handlePrevAct}
                  className="p-1.5 rounded-lg bg-white/5 hover:bg-white/15 border border-white/10 text-zinc-300 hover:text-white transition-colors cursor-pointer"
                  title={language === 'es' ? 'Acto Anterior' : 'Previous Act'}
                >
                  <SkipBack className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={handleNextAct}
                  className="p-1.5 rounded-lg bg-white/5 hover:bg-white/15 border border-white/10 text-zinc-300 hover:text-white transition-colors cursor-pointer"
                  title={language === 'es' ? 'Siguiente Acto' : 'Next Act'}
                >
                  <SkipForward className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Center: Interactive 5-Act Film Timeline Scrubber */}
              <div className="flex-1 flex flex-col gap-1.5 min-w-0 px-1">
                <div className="relative flex items-center justify-between">
                  {/* Background Track Line */}
                  <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-[2px] bg-white/10 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-[#D4A342] via-[#F0D080] to-[#D32F2F] transition-all duration-300"
                      style={{ width: `${progressPct}%` }}
                    />
                  </div>

                  {/* Chapter Nodes */}
                  {CINEMA_ACTS.map((act) => {
                    const isActive = activeActId === act.id;
                    const copy = act[language] || act.es;
                    return (
                      <div key={act.id} className="relative z-10 flex flex-col items-center">
                        <AnimatePresence>
                          {hoveredNode === act.id && (
                            <motion.div
                              initial={{ opacity: 0, y: 6, scale: 0.9 }}
                              animate={{ opacity: 1, y: 0, scale: 1 }}
                              exit={{ opacity: 0, y: 6, scale: 0.9 }}
                              className="absolute bottom-9 z-30 px-2.5 py-1 rounded-lg bg-[#050301] border border-[#D4A342]/40 text-[9px] font-mono font-bold text-[#F0D080] whitespace-nowrap shadow-xl pointer-events-none"
                            >
                              {act.roman}: {copy.shortLabel}
                            </motion.div>
                          )}
                        </AnimatePresence>

                        <button
                          onClick={() => onSelectAct(act.id)}
                          onMouseEnter={() => {
                            setHoveredNode(act.id);
                            playHoverTickSound();
                          }}
                          onMouseLeave={() => setHoveredNode(null)}
                          className={`px-2 py-0.5 rounded-full font-mono text-[9px] font-black transition-all duration-300 cursor-pointer border ${
                            isActive
                              ? 'bg-[#D4A342] text-[#050301] border-[#F0D080] scale-110 shadow-[0_0_12px_rgba(212,163,66,0.8)]'
                              : 'bg-[#120804] text-zinc-400 border-white/15 hover:border-[#D4A342] hover:text-white'
                          }`}
                        >
                          {act.actNumber}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Right: Anderson Video Reel & Chapters Index */}
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  onClick={onOpenAndersonVideo}
                  onMouseEnter={playHoverTickSound}
                  className="px-2.5 py-1.5 rounded-xl bg-[#D4A342]/15 hover:bg-[#D4A342]/30 border border-[#D4A342]/35 text-[#F0D080] font-mono text-[10px] font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all cursor-pointer"
                  title="Ver Historia en Video de Anderson Ballen"
                >
                  <Film className="w-3.5 h-3.5 text-[#D4A342]" />
                  <span className="hidden md:inline">HISTORIA</span>
                </button>

                <button
                  onClick={onOpenMenu}
                  className="p-1.5 rounded-xl bg-white/5 hover:bg-[#D4A342]/20 border border-white/10 text-[#D4A342] transition-all cursor-pointer"
                  title="Índice de Capítulos"
                >
                  <Compass className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
