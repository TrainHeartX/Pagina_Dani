/**
 * AwwwardsCommandPalette — Instant Spotlight Search & Scene Jumper (⌘K / Ctrl+K)
 * Lets the user search products, add directly to cart, jump to any of the 5 Acts,
 * launch the 360° 3D Viewer, ROI Calculator, or AI Voice Guide.
 */
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  X,
  ArrowRight,
  ShoppingBag,
  Sparkles,
  Play,
  Volume2,
  Calculator,
  Compass,
} from 'lucide-react';
import { CINEMA_ACTS } from './chaptersConfig';
import { playGoldChimeSound } from '../../services/spatialAudioEngine';

export default function AwwwardsCommandPalette({
  isOpen,
  onOpen,
  onClose,
  products = [],
  onAddToCart,
  onSelectAct,
  onOpenTrailer,
  onTriggerVoiceGuide,
  language = 'es',
}) {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);

  // Global Ctrl+K / Cmd+K shortcut (toggles open and closed)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        playGoldChimeSound();
        if (isOpen) {
          onClose && onClose();
        } else {
          onOpen && onOpen();
        }
      } else if (e.key === 'Escape' && isOpen) {
        onClose && onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onOpen, onClose]);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 80);
    } else {
      setQuery('');
    }
  }, [isOpen]);

  const q = query.trim().toLowerCase();

  const matchingActs = CINEMA_ACTS.filter((act) => {
    if (!q) return true;
    const copy = act[language] || act.es;
    return (
      copy.title.toLowerCase().includes(q) ||
      copy.subtitle.toLowerCase().includes(q) ||
      copy.shortLabel.toLowerCase().includes(q)
    );
  });

  const matchingProducts = products
    .filter((p) => {
      if (!q) return true;
      return (
        p.name?.toLowerCase().includes(q) ||
        p.family?.toLowerCase().includes(q) ||
        p.description?.toLowerCase().includes(q)
      );
    })
    .slice(0, 6);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-start justify-center pt-20 px-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.85 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#040201]/90 backdrop-blur-xl cursor-pointer"
          />

          {/* Command Window */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: -20 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-2xl rounded-3xl overflow-hidden border border-[#D4A342]/40 bg-[#0D0603]/98 shadow-[0_30px_100px_rgba(0,0,0,0.95)]"
          >
            {/* Search Input Header */}
            <div className="flex items-center gap-3 px-5 py-4 border-b border-[#D4A342]/20 bg-[#140A06]">
              <Search className="w-5 h-5 text-[#D4A342] shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  language === 'es'
                    ? 'Buscar producto, beneficio, acto cinematográfico o herramienta...'
                    : 'Search products, benefits, cinematic acts, or tools...'
                }
                className="w-full bg-transparent text-sm text-white placeholder-zinc-500 focus:outline-none"
              />
              <button
                onClick={onClose}
                className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Results Body */}
            <div className="max-h-[65vh] overflow-y-auto p-5 space-y-6">
              {/* Quick Actions */}
              <div>
                <div className="text-[10px] font-mono uppercase tracking-[0.25em] text-[#D4A342] mb-2.5">
                  {language === 'es' ? 'Acciones Rápidas' : 'Quick Actions'}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <button
                    onClick={() => {
                      onClose();
                      onOpenTrailer && onOpenTrailer(0);
                    }}
                    className="p-3 rounded-xl bg-white/[0.03] hover:bg-[#D4A342]/15 border border-white/10 hover:border-[#D4A342]/40 flex items-center gap-2.5 text-left transition-all cursor-pointer"
                  >
                    <Play className="w-4 h-4 text-[#D32F2F] fill-current shrink-0" />
                    <span className="text-xs font-bold text-white">Showreel 4K</span>
                  </button>

                  <button
                    onClick={() => {
                      onClose();
                      onSelectAct('imperio');
                    }}
                    className="p-3 rounded-xl bg-white/[0.03] hover:bg-[#D4A342]/15 border border-white/10 hover:border-[#D4A342]/40 flex items-center gap-2.5 text-left transition-all cursor-pointer"
                  >
                    <Calculator className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span className="text-xs font-bold text-white">Simulador USD</span>
                  </button>

                  <button
                    onClick={() => {
                      onClose();
                      onSelectAct('lab3d');
                      if (onTriggerVoiceGuide) setTimeout(() => onTriggerVoiceGuide(), 500);
                    }}
                    className="p-3 rounded-xl bg-white/[0.03] hover:bg-[#D4A342]/15 border border-white/10 hover:border-[#D4A342]/40 flex items-center gap-2.5 text-left transition-all cursor-pointer"
                  >
                    <Volume2 className="w-4 h-4 text-[#D4A342] shrink-0" />
                    <span className="text-xs font-bold text-white">Guía por Voz IA</span>
                  </button>
                </div>
              </div>

              {/* Matching Cinematic Acts */}
              {matchingActs.length > 0 && (
                <div>
                  <div className="text-[10px] font-mono uppercase tracking-[0.25em] text-[#D4A342] mb-2.5 flex items-center gap-1.5">
                    <Compass className="w-3.5 h-3.5" />
                    <span>{language === 'es' ? 'Capítulos de la Experiencia' : 'Cinematic Chapters'}</span>
                  </div>
                  <div className="space-y-1.5">
                    {matchingActs.map((act) => {
                      const copy = act[language] || act.es;
                      return (
                        <button
                          key={act.id}
                          onClick={() => {
                            playGoldChimeSound();
                            onSelectAct(act.id);
                            onClose();
                          }}
                          className="w-full p-3 rounded-xl bg-white/[0.02] hover:bg-[#D4A342]/15 border border-white/5 hover:border-[#D4A342]/40 flex items-center justify-between gap-3 text-left transition-all cursor-pointer group"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <span
                              className="px-2 py-0.5 rounded font-mono text-[10px] font-black"
                              style={{ background: `${act.accent}25`, color: act.accent }}
                            >
                              {act.roman}
                            </span>
                            <div className="truncate">
                              <span className="text-xs font-bold text-white group-hover:text-[#F0D080] block truncate">
                                {copy.title}
                              </span>
                              <span className="text-[10px] text-zinc-400 block truncate">{copy.subtitle}</span>
                            </div>
                          </div>
                          <ArrowRight className="w-4 h-4 text-zinc-500 group-hover:text-[#D4A342] group-hover:translate-x-1 transition-all shrink-0" />
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Matching Products */}
              {matchingProducts.length > 0 && (
                <div>
                  <div className="text-[10px] font-mono uppercase tracking-[0.25em] text-[#D4A342] mb-2.5 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>{language === 'es' ? 'Productos Gourmet & Suplementos' : 'Gourmet Products'}</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {matchingProducts.map((prod) => (
                      <div
                        key={prod.id}
                        className="p-2.5 rounded-xl bg-white/[0.03] border border-white/10 hover:border-[#D4A342]/40 flex items-center justify-between gap-3"
                      >
                        <div
                          onClick={() => {
                            onSelectAct('boutique');
                            onClose();
                          }}
                          className="flex items-center gap-2.5 min-w-0 flex-1 cursor-pointer"
                        >
                          <img
                            src={prod.image}
                            alt={prod.name}
                            className="w-11 h-11 rounded-lg object-contain bg-[#140A06] p-1 border border-white/10 shrink-0"
                            onError={(e) => {
                              e.target.src = './products/gano_3in1.jpeg';
                            }}
                          />
                          <div className="min-w-0">
                            <p className="text-xs font-bold text-white truncate">{prod.name}</p>
                            <p className="text-[10px] font-mono text-[#D4A342]">${prod.price || 33} USD</p>
                          </div>
                        </div>
                        <button
                          onClick={() => {
                            playGoldChimeSound();
                            onAddToCart && onAddToCart(prod);
                          }}
                          className="p-2 rounded-lg bg-[#D4A342] hover:bg-[#F0D080] text-[#050301] font-bold text-xs shrink-0 cursor-pointer"
                          title="Agregar al carrito"
                        >
                          <ShoppingBag className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
