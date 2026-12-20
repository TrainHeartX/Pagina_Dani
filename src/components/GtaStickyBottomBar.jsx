/**
 * Rockstar Games Style — GtaStickyBottomBar
 * Persistent floating action bar at the bottom of the viewport inspired by official GTA VI website UX.
 */
import React from 'react';
import { m, AnimatePresence } from 'framer-motion';
import { Play, Sparkles, ShoppingBag, Compass, ChevronUp } from 'lucide-react';
import { useMotionContext } from '../motion/MotionProvider';

export const GtaStickyBottomBar = ({ onOpenTrailer, onExploreCatalog, onOpenCart }) => {
  const { prefersReducedMotion, scrollState } = useMotionContext();

  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 w-full max-w-4xl px-4 pointer-events-none">
      <m.div
        initial={{ y: 80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: prefersReducedMotion ? 0.01 : 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="pointer-events-auto flex items-center justify-between gap-3 p-2.5 sm:p-3.5 rounded-full glass-panel-dark border border-gold-500/30 shadow-[0_20px_50px_rgba(0,0,0,0.6)] backdrop-blur-2xl"
      >
        {/* Left: GTA VI Style Badge */}
        <div className="flex items-center gap-3 pl-2">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-gano-red via-gold-500 to-gano-brown flex items-center justify-center shadow-md shrink-0">
            <Sparkles className="w-4 h-4 text-white animate-pulse" />
          </div>
          <div className="hidden md:flex flex-col text-left">
            <span className="text-[9px] font-extrabold uppercase tracking-widest text-gold-400">
              DISPONIBLE 2026
            </span>
            <span className="text-xs font-serif font-bold text-white tracking-wide">
              Gano Excel Experience
            </span>
          </div>
        </div>

        {/* Center: Action Chips */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => onOpenTrailer && onOpenTrailer(0)}
            className="px-3 py-1.5 sm:px-4 sm:py-2 rounded-full bg-gano-red/20 hover:bg-gano-red text-gold-300 hover:text-white border border-gano-red/40 transition-all text-xs font-extrabold uppercase tracking-wider flex items-center gap-1.5 cursor-pointer group"
          >
            <Play className="w-3.5 h-3.5 fill-gold-300 group-hover:fill-white transition-colors" />
            <span>Tráiler I</span>
          </button>

          <button
            onClick={() => onOpenTrailer && onOpenTrailer(1)}
            className="hidden xs:flex px-3 py-1.5 sm:px-4 sm:py-2 rounded-full bg-gold-500/20 hover:bg-gold-500 hover:text-luxury-black text-gold-300 border border-gold-500/40 transition-all text-xs font-extrabold uppercase tracking-wider items-center gap-1.5 cursor-pointer group"
          >
            <Sparkles className="w-3.5 h-3.5 text-gold-400 group-hover:text-luxury-black transition-colors" />
            <span>Tráiler II</span>
          </button>

          <button
            onClick={() => {
              const el = document.getElementById('stage3d');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
              else onExploreCatalog();
            }}
            className="hidden md:flex px-4 py-2 rounded-full bg-white/5 hover:bg-white/15 text-zinc-300 hover:text-white border border-white/10 transition-all text-xs font-extrabold uppercase tracking-wider items-center gap-1.5 cursor-pointer"
          >
            <Compass className="w-3.5 h-3.5 text-gold-400" />
            <span>Experiencia 3D</span>
          </button>
        </div>

        {/* Right: Primary CTA */}
        <div className="flex items-center gap-2">
          <button
            onClick={onExploreCatalog}
            className="px-5 py-2 sm:px-6 sm:py-2.5 rounded-full bg-gradient-to-r from-gold-600 via-gold-500 to-gold-400 hover:from-gold-500 hover:to-gold-300 text-luxury-black font-extrabold text-xs uppercase tracking-wider transition-all shadow-lg hover:shadow-gold-500/25 flex items-center gap-2 cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Explorar</span>
          </button>
        </div>
      </m.div>
    </div>
  );
};

export default GtaStickyBottomBar;
