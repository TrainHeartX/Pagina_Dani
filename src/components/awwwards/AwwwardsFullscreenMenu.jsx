/**
 * AwwwardsFullscreenMenu — Fullscreen Curtain Reel & Interactive Chapter Matrix
 * Inspired by Studio Freight, Lusion, and Immersive Garden Awwwards SOTD menus.
 * Features:
 * - Staggered 5-column background curtain reveal
 * - Interactive 01-05 Chapter list with giant editorial typography
 * - Real-time hover-reactive 3D video/image preview stage on the right
 * - Quick switches between Continuous Film Reel Mode and Isolated Stage Mode
 */
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  ArrowUpRight,
  Play,
  Sparkles,
  Film,
  Layers,
  ShieldCheck,
  Phone,
  Package,
  PlusCircle,
  User,
  LogIn,
  Users,
  TrendingUp,
  Compass,
  Calendar,
} from 'lucide-react';
import { CINEMA_ACTS } from './chaptersConfig';
import { playHoverTickSound, playGoldChimeSound } from '../../services/spatialAudioEngine';

export default function AwwwardsFullscreenMenu({
  isOpen,
  onClose,
  activeActId,
  onSelectAct,
  navigationMode,
  setNavigationMode,
  onToggleNavigationMode,
  language = 'es',
  setLanguage,
  onToggleLanguage,
  onOpenTrailer,
  onOpenCommandPalette,
  onOpenEntryPortal,
  currentUser,
  isAdmin,
  onOpenAuth,
  onOpenProfile,
  onOpenInventory,
  onOpenAdminAdd,
  onOpenUsers,
  onOpenAccounting,
  onOpenProspects,
  onOpenActivities,
}) {
  const [hoveredActId, setHoveredActId] = useState(activeActId || 'genesis');

  const previewAct =
    CINEMA_ACTS.find((a) => a.id === hoveredActId) ||
    CINEMA_ACTS.find((a) => a.id === activeActId) ||
    CINEMA_ACTS[0];
  const previewCopy = previewAct[language] || previewAct.es;

  const handleChooseAct = (actId) => {
    playGoldChimeSound();
    onSelectAct(actId);
    onClose();
  };

  const handleSetNavMode = (mode) => {
    playGoldChimeSound();
    if (typeof setNavigationMode === 'function') {
      setNavigationMode(mode);
    } else if (typeof onToggleNavigationMode === 'function' && mode !== navigationMode) {
      onToggleNavigationMode();
    }
  };

  const handleToggleLang = () => {
    playHoverTickSound();
    if (typeof setLanguage === 'function') {
      setLanguage(language === 'es' ? 'en' : 'es');
    } else if (typeof onToggleLanguage === 'function') {
      onToggleLanguage();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[90] flex flex-col justify-between overflow-y-auto overflow-x-hidden">
          {/* ── 5-Column Staggered Obsidian Curtain Backdrop ─────────────── */}
          <div className="fixed inset-0 flex pointer-events-none z-0">
            {[0, 1, 2, 3, 4].map((col) => (
              <motion.div
                key={col}
                initial={{ scaleY: 0 }}
                animate={{ scaleY: 1 }}
                exit={{ scaleY: 0 }}
                transition={{
                  duration: 0.55,
                  ease: [0.76, 0, 0.24, 1],
                  delay: col * 0.04,
                }}
                style={{
                  transformOrigin: 'top center',
                  background:
                    col % 2 === 0
                      ? 'linear-gradient(180deg, #050301 0%, #0D0603 60%, #040201 100%)'
                      : 'linear-gradient(180deg, #080402 0%, #120905 60%, #060301 100%)',
                  borderRight: col < 4 ? '1px solid rgba(212, 163, 66, 0.1)' : 'none',
                }}
                className="flex-1 h-full"
              />
            ))}
          </div>

          {/* Ambient Radial Glow matching hovered Act */}
          <div
            className="fixed inset-0 pointer-events-none z-0 transition-all duration-700"
            style={{
              background: `radial-gradient(circle at 75% 45%, ${previewAct.accent}22 0%, transparent 60%)`,
            }}
          />

          {/* ── Top Bar Inside Overlay ───────────────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ delay: 0.25, duration: 0.4 }}
            className="relative z-10 max-w-[1440px] w-full mx-auto px-6 pt-6 pb-4 flex items-center justify-between border-b border-[#D4A342]/15"
          >
            <div className="flex items-center gap-3">
              <span className="px-3 py-1 rounded-full bg-[#D4A342]/15 border border-[#D4A342]/40 font-mono text-[10px] font-bold uppercase tracking-[0.3em] text-[#D4A342]">
                DIRECTOR&apos;S INDEX // 2026 EDITION
              </span>
              <span className="hidden sm:inline font-mono text-xs text-zinc-400">
                ANDERSON DANIEL BALLEN · US-8849201
              </span>
            </div>

            <div className="flex items-center gap-3">
              {/* Experience Mode Switcher */}
              <div className="hidden md:flex items-center p-1 rounded-xl bg-black/60 border border-[#D4A342]/25">
                <button
                  onClick={() => handleSetNavMode('story')}
                  className={`px-3 py-1.5 rounded-lg text-[10px] font-mono font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all cursor-pointer ${
                    navigationMode === 'story'
                      ? 'bg-[#D4A342] text-[#050301]'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  <Film className="w-3.5 h-3.5" />
                  {language === 'es' ? 'Modo Película (Continuo)' : 'Continuous Film Mode'}
                </button>
                <button
                  onClick={() => handleSetNavMode('stage')}
                  className={`px-3 py-1.5 rounded-lg text-[10px] font-mono font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all cursor-pointer ${
                    navigationMode === 'stage'
                      ? 'bg-[#D32F2F] text-white'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  <Layers className="w-3.5 h-3.5" />
                  {language === 'es' ? 'Modo Escenario (Por Acto)' : 'Isolated Stage Mode'}
                </button>
              </div>

              <button
                onClick={onClose}
                className="p-2.5 rounded-full bg-white/5 hover:bg-[#D4A342] text-white hover:text-[#050301] border border-[#D4A342]/30 transition-all cursor-pointer"
                aria-label="Cerrar menú"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </motion.div>

          {/* ── Main Split Stage: Left Chapters / Right Interactive Preview ── */}
          <div className="relative z-10 max-w-[1440px] w-full mx-auto px-6 py-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center my-auto">
            {/* Left 7 Columns: The 5 Cinematic Acts */}
            <div className="lg:col-span-7 space-y-3">
              {CINEMA_ACTS.map((act, idx) => {
                const copy = act[language] || act.es;
                const isSelected = activeActId === act.id;
                const isHovered = hoveredActId === act.id;

                return (
                  <motion.div
                    key={act.id}
                    initial={{ opacity: 0, x: -40 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -30 }}
                    transition={{ delay: 0.2 + idx * 0.06, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                    onMouseEnter={() => {
                      setHoveredActId(act.id);
                      playHoverTickSound();
                    }}
                    onClick={() => handleChooseAct(act.id)}
                    className={`group relative rounded-2xl p-4 sm:p-5 border transition-all duration-300 cursor-pointer flex items-center justify-between gap-4 ${
                      isHovered
                        ? 'bg-gradient-to-r from-[#1E0F0B]/95 via-[#140A06]/90 to-transparent border-[#D4A342]/60 translate-x-2 shadow-[0_15px_40px_rgba(0,0,0,0.6)]'
                        : 'bg-white/[0.02] border-white/10 hover:border-[#D4A342]/40'
                    }`}
                  >
                    {/* Left Accent Bar */}
                    <div
                      className="w-1 self-stretch rounded-full transition-all duration-300"
                      style={{
                        background: isHovered || isSelected ? act.accent : 'rgba(255,255,255,0.1)',
                        boxShadow: isHovered ? `0 0 15px ${act.accent}` : 'none',
                      }}
                    />

                    {/* Number & Titles */}
                    <div className="flex items-baseline gap-4 sm:gap-6 flex-1 min-w-0">
                      <span
                        className="font-mono text-xs sm:text-sm font-black tracking-widest shrink-0"
                        style={{ color: act.accent }}
                      >
                        {act.actNumber} // {act.roman}
                      </span>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-3 flex-wrap">
                          <h3 className="font-serif text-xl sm:text-3xl md:text-4xl font-black text-white group-hover:italic group-hover:text-[#F0D080] transition-all leading-tight">
                            {copy.title}
                          </h3>
                          {isSelected && (
                            <span className="px-2.5 py-0.5 rounded-full text-[9px] font-mono font-bold uppercase tracking-widest bg-[#D4A342] text-[#050301]">
                              {language === 'es' ? 'EN PANTALLA' : 'ACTIVE'}
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-zinc-400 group-hover:text-zinc-200 transition-colors mt-1 truncate">
                          {copy.subtitle}
                        </p>
                      </div>
                    </div>

                    {/* Right Arrow & Timecode */}
                    <div className="flex items-center gap-3 shrink-0">
                      <span className="hidden sm:inline font-mono text-[10px] text-zinc-500 group-hover:text-[#D4A342]">
                        {act.timecode}
                      </span>
                      <div
                        className="w-10 h-10 rounded-xl flex items-center justify-center border transition-all duration-300 group-hover:rotate-45"
                        style={{
                          borderColor: isHovered ? act.accent : 'rgba(255,255,255,0.12)',
                          background: isHovered ? act.accent : 'transparent',
                          color: isHovered ? '#050301' : '#D4A342',
                        }}
                      >
                        <ArrowUpRight className="w-5 h-5" />
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Right 5 Columns: Live Cinema Stage Preview */}
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="hidden lg:flex lg:col-span-5 flex-col justify-between rounded-3xl overflow-hidden border border-[#D4A342]/35 bg-[#0A0503]/95 shadow-[0_30px_90px_rgba(0,0,0,0.9)] p-6 relative"
            >
              {/* Preview Visual Frame */}
              <div className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-black border border-white/10 mb-6">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={previewAct.id}
                    src={previewAct.previewImage}
                    alt={previewCopy.title}
                    initial={{ opacity: 0, scale: 1.08 }}
                    animate={{ opacity: 0.85, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.45 }}
                    className="w-full h-full object-cover"
                  />
                </AnimatePresence>
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0503] via-transparent to-black/40" />

                <div className="absolute top-3 left-3 flex items-center gap-2">
                  <span
                    className="px-3 py-1 rounded-full text-[9px] font-mono font-black uppercase tracking-widest border backdrop-blur-md"
                    style={{
                      background: 'rgba(5,3,1,0.8)',
                      color: previewAct.accent,
                      borderColor: `${previewAct.accent}55`,
                    }}
                  >
                    ✦ {previewCopy.badge}
                  </span>
                </div>

                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-white/90">
                    {previewAct.roman} // {previewCopy.shortLabel}
                  </span>
                  <span className="font-mono text-[10px] text-[#D4A342]">{previewAct.timecode}</span>
                </div>
              </div>

              {/* Preview Narrative Description */}
              <div className="space-y-4">
                <h4 className="font-serif text-2xl font-bold text-white">{previewCopy.title}</h4>
                <p className="text-xs text-zinc-300 leading-relaxed font-light">
                  {previewCopy.description}
                </p>

                {/* Metrics Pills */}
                <div className="flex flex-wrap gap-2 pt-2">
                  {previewCopy.metrics.map((m, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 rounded-xl text-[10px] font-mono font-bold uppercase tracking-wider bg-white/5 border border-[#D4A342]/25 text-[#F0D080]"
                    >
                      {m}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Footer inside Preview Card */}
              <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between gap-3">
                <button
                  onClick={() => handleChooseAct(previewAct.id)}
                  className="flex-1 py-3 px-4 rounded-xl font-mono text-xs font-black uppercase tracking-widest text-[#050301] flex items-center justify-center gap-2 cursor-pointer transition-transform hover:scale-[1.02]"
                  style={{
                    background: 'linear-gradient(135deg, #F0D080 0%, #D4A342 55%, #C48B36 100%)',
                  }}
                >
                  <Sparkles className="w-4 h-4" />
                  {language === 'es' ? `Ir al ${previewAct.roman}` : `Launch ${previewAct.roman}`}
                </button>
                <button
                  onClick={() => {
                    onClose();
                    onOpenTrailer && onOpenTrailer(0);
                  }}
                  className="py-3 px-4 rounded-xl bg-white/5 hover:bg-white/15 border border-white/15 text-xs font-mono font-bold text-white flex items-center gap-2 cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5 text-[#D4A342] fill-current" /> 4K Reel
                </button>
              </div>
            </motion.div>
          </div>

          {/* ── Bottom Utility Bar inside Fullscreen Menu ─────────────────── */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ delay: 0.35, duration: 0.4 }}
            className="relative z-10 max-w-[1440px] w-full mx-auto px-6 py-5 border-t border-[#D4A342]/15 flex flex-wrap items-center justify-between gap-4 text-xs"
          >
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="https://wa.me/19093298849"
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/40 text-emerald-300 font-bold flex items-center gap-2 transition-all"
              >
                <Phone className="w-3.5 h-3.5" /> WhatsApp Concierge (+1 (909) 329-8849)
              </a>

              <button
                onClick={() => {
                  onClose();
                  onOpenCommandPalette && onOpenCommandPalette();
                }}
                className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-zinc-300 font-mono text-[11px] cursor-pointer"
              >
                ⌘K {language === 'es' ? 'Buscador Inteligente' : 'Smart Spotlight'}
              </button>

              {onOpenEntryPortal && (
                <button
                  onClick={() => {
                    onClose();
                    onOpenEntryPortal();
                  }}
                  className="px-4 py-2 rounded-xl bg-[#D4A342]/15 hover:bg-[#D4A342]/25 border border-[#D4A342]/40 text-[#F0D080] font-mono text-[11px] font-bold flex items-center gap-1.5 cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#D4A342]" />
                  {language === 'es' ? 'Portal 432Hz' : '432Hz Portal'}
                </button>
              )}

              {isAdmin && (
                <>
                  <button
                    onClick={() => {
                      onClose();
                      onOpenInventory && onOpenInventory();
                    }}
                    className="px-3.5 py-2 rounded-xl bg-amber-500/15 border border-amber-500/40 text-amber-300 font-bold flex items-center gap-1.5 cursor-pointer"
                  >
                    <Package className="w-3.5 h-3.5" /> Inventario
                  </button>
                  <button
                    onClick={() => {
                      onClose();
                      onOpenAdminAdd && onOpenAdminAdd();
                    }}
                    className="px-3.5 py-2 rounded-xl bg-[#D4A342]/15 border border-[#D4A342]/40 text-[#F0D080] font-bold flex items-center gap-1.5 cursor-pointer"
                  >
                    <PlusCircle className="w-3.5 h-3.5" /> Nuevo Producto
                  </button>
                  {onOpenAccounting && (
                    <button
                      onClick={() => {
                        onClose();
                        onOpenAccounting();
                      }}
                      className="px-3.5 py-2 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 font-bold flex items-center gap-1.5 cursor-pointer"
                    >
                      <TrendingUp className="w-3.5 h-3.5" /> Contabilidad IA
                    </button>
                  )}
                  {onOpenUsers && (
                    <button
                      onClick={() => {
                        onClose();
                        onOpenUsers();
                      }}
                      className="px-3.5 py-2 rounded-xl bg-sky-500/15 border border-sky-500/40 text-sky-300 font-bold flex items-center gap-1.5 cursor-pointer"
                    >
                      <Users className="w-3.5 h-3.5" /> Usuarios
                    </button>
                  )}
                  {onOpenProspects && (
                    <button
                      onClick={() => {
                        onClose();
                        onOpenProspects();
                      }}
                      className="px-3.5 py-2 rounded-xl bg-purple-500/15 border border-purple-500/40 text-purple-300 font-bold flex items-center gap-1.5 cursor-pointer"
                    >
                      <Compass className="w-3.5 h-3.5" /> Prospectos
                    </button>
                  )}
                  {onOpenActivities && (
                    <button
                      onClick={() => {
                        onClose();
                        onOpenActivities();
                      }}
                      className="px-3.5 py-2 rounded-xl bg-rose-500/15 border border-rose-500/40 text-rose-300 font-bold flex items-center gap-1.5 cursor-pointer"
                    >
                      <Calendar className="w-3.5 h-3.5" /> Agenda
                    </button>
                  )}
                </>
              )}
            </div>

            <div className="flex items-center gap-3">
              <a
                href="../"
                onMouseEnter={playHoverTickSound}
                className="px-3.5 py-1.5 rounded-xl bg-[#D4A342]/15 hover:bg-[#D4A342]/25 border border-[#D4A342]/45 text-[#F0D080] font-mono text-[11px] font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all"
              >
                <span>↺</span>
                <span>{language === 'es' ? 'Versión Clásica' : 'Classic Version'}</span>
              </a>

              <button
                onClick={handleToggleLang}
                className="px-3 py-1.5 rounded-xl bg-white/5 border border-[#D4A342]/30 text-[#D4A342] font-mono text-[11px] font-bold uppercase cursor-pointer"
              >
                {language === 'es' ? '🌐 Español → EN' : '🌐 English → ES'}
              </button>

              {currentUser ? (
                <button
                  onClick={() => {
                    onClose();
                    onOpenProfile && onOpenProfile();
                  }}
                  className="px-4 py-1.5 rounded-xl bg-[#D4A342]/20 border border-[#D4A342]/40 text-white font-bold flex items-center gap-2 cursor-pointer"
                >
                  <User className="w-3.5 h-3.5 text-[#D4A342]" /> {currentUser.username}
                </button>
              ) : (
                <button
                  onClick={() => {
                    onClose();
                    onOpenAuth && onOpenAuth();
                  }}
                  className="px-4 py-1.5 rounded-xl bg-gradient-to-r from-[#D4A342] to-[#C48B36] text-[#050301] font-extrabold uppercase tracking-wider flex items-center gap-1.5 cursor-pointer"
                >
                  <LogIn className="w-3.5 h-3.5" /> {language === 'es' ? 'Iniciar Sesión' : 'Sign In'}
                </button>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
