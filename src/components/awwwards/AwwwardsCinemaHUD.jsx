/**
 * AwwwardsCinemaHUD — Minimalist Architectural Heads-Up Display & Viewfinder
 * Replaces conventional static sidebars with a 100vw full-bleed cinema frame,
 * live chapter telemetry, spatial soundscape equalizer, and quick chapter pills.
 */
import React, { useState, useEffect } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import {
  ShoppingBag,
  Search,
  User,
  LogIn,
  LogOut,
  Film,
  Layers,
  Volume2,
  VolumeX,
  Package,
  PlusCircle,
  Sparkles,
  Play,
  Users,
  TrendingUp,
  Compass,
  Calendar,
} from 'lucide-react';
import { CINEMA_ACTS } from './chaptersConfig';
import {
  toggleAmbientSoundscape,
  getAmbientPlayingState,
  playHoverTickSound,
  playGoldChimeSound,
} from '../../services/spatialAudioEngine';

export default function AwwwardsCinemaHUD({
  activeActId = 'genesis',
  onSelectAct,
  navigationMode = 'story', // 'story' (continuous film) | 'stage' (single chapter stage)
  setNavigationMode,
  onToggleNavigationMode,
  onOpenMenu,
  onOpenFullscreenMenu,
  isMenuOpen,
  onOpenCommandPalette,
  onOpenEntryPortal,
  onOpenTrailer,
  language = 'es',
  setLanguage,
  onToggleLanguage,
  cart = [],
  cartCount,
  onOpenCart,
  currentUser,
  onOpenAuth,
  onOpenProfile,
  onLogout,
  isAdmin,
  onOpenInventory,
  onOpenAdminAdd,
  onOpenUsers,
  onOpenAccounting,
  onOpenProspects,
  onOpenActivities,
}) {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 180, damping: 28 });
  const [scrollPct, setScrollPct] = useState(0);
  const [isAmbientOn, setIsAmbientOn] = useState(() => getAmbientPlayingState());
  const [isAdminDropdownOpen, setIsAdminDropdownOpen] = useState(false);

  useEffect(() => {
    return scrollYProgress.on('change', (v) => {
      setScrollPct(Math.min(100, Math.max(0, Math.round(v * 100))));
    });
  }, [scrollYProgress]);

  const currentAct = CINEMA_ACTS.find((a) => a.id === activeActId) || CINEMA_ACTS[0];
  const actCopy = currentAct[language] || currentAct.es;
  
  // Robust cart item calculation supporting both cart array and cartCount prop
  const totalCartItems = typeof cartCount === 'number'
    ? cartCount
    : (Array.isArray(cart) ? cart.reduce((acc, item) => acc + (item.quantity || 1), 0) : 0);

  // Safe navigation mode toggle
  const handleToggleNavMode = () => {
    playGoldChimeSound();
    if (typeof setNavigationMode === 'function') {
      setNavigationMode(navigationMode === 'story' ? 'stage' : 'story');
    } else if (typeof onToggleNavigationMode === 'function') {
      onToggleNavigationMode();
    }
  };

  // Safe language toggle
  const handleToggleLanguage = () => {
    playHoverTickSound();
    if (typeof setLanguage === 'function') {
      setLanguage(language === 'es' ? 'en' : 'es');
    } else if (typeof onToggleLanguage === 'function') {
      onToggleLanguage();
    }
  };

  // Safe menu open
  const handleMenuClick = () => {
    playGoldChimeSound();
    if (typeof onOpenMenu === 'function') {
      onOpenMenu();
    } else if (typeof onOpenFullscreenMenu === 'function') {
      onOpenFullscreenMenu();
    }
  };

  // Format dynamic film timecode from scroll percentage
  const minutes = String(Math.floor((scrollPct * 8) / 100)).padStart(2, '0');
  const seconds = String(Math.floor(((scrollPct * 480) / 100) % 60)).padStart(2, '0');
  const frames = String((scrollPct * 24) % 24).padStart(2, '0');
  const dynamicTimecode = `00:${minutes}:${seconds}:${frames}`;

  const handleSoundToggle = () => {
    const nextState = toggleAmbientSoundscape();
    setIsAmbientOn(nextState);
    if (nextState) playGoldChimeSound();
  };

  return (
    <>
      {/* ── Top Laser Progress Line ─────────────────────────────────────────── */}
      <div className="fixed top-0 left-0 right-0 z-[70] h-[2px] bg-white/5 pointer-events-none">
        <motion.div
          style={{ scaleX: smoothProgress }}
          className="h-full origin-left bg-gradient-to-r from-[#D32F2F] via-[#D4A342] to-[#F0D080] shadow-[0_0_16px_rgba(212,163,66,0.9)]"
        />
      </div>

      {/* ── Elegant Architectural Brand Accents (Desktop Only) ───────────── */}
      <div className="hidden xl:block fixed inset-0 pointer-events-none z-[45]" aria-hidden="true">
        {/* Top-left brand watermark */}
        <div className="absolute top-20 left-8 flex items-center gap-2 opacity-25">
          <div className="w-2.5 h-2.5 border-t border-l border-[#D4A342]" />
          <span className="font-mono text-[9px] tracking-[0.25em] text-[#C5A880] uppercase">
            GANO EXCEL USA · RETO 7 DÍAS
          </span>
        </div>

        {/* Top-right brand watermark + live timecode */}
        <div className="absolute top-20 right-8 flex items-center gap-2 opacity-30">
          <span className="font-mono text-[9px] tracking-[0.25em] text-[#D4A342] uppercase">
            TC {dynamicTimecode} · {scrollPct}%
          </span>
          <span className="text-[#C5A880]/40">|</span>
          <span className="font-mono text-[9px] tracking-[0.25em] text-[#C5A880] uppercase">
            ANDERSON DANIEL BALLEN · US-8849201
          </span>
          <div className="w-2.5 h-2.5 border-t border-r border-[#D4A342]" />
        </div>
      </div>

      {/* ── Main Top Floating HUD Header ────────────────────────────────────── */}
      <header className="fixed top-3 left-0 right-0 z-[60] px-2.5 sm:px-5 pointer-events-none">
        <div
          className="max-w-[1440px] mx-auto rounded-2xl px-2.5 sm:px-4 py-2 flex items-center justify-between gap-1.5 sm:gap-3 pointer-events-auto transition-all duration-500 min-w-0"
          style={{
            background: 'rgba(8, 4, 2, 0.88)',
            backdropFilter: 'blur(24px) saturate(180%)',
            WebkitBackdropFilter: 'blur(24px) saturate(180%)',
            border: '1px solid rgba(212, 163, 66, 0.24)',
            boxShadow: '0 20px 50px rgba(0, 0, 0, 0.7), inset 0 1px 0 rgba(255, 255, 255, 0.06)',
          }}
        >
          {/* ── LEFT: Brand Emblem + Active Chapter Pill ──────────────────── */}
          <div className="flex items-center gap-2 sm:gap-3 min-w-0 shrink-0">
            <button
              onClick={() => onSelectAct('genesis')}
              onMouseEnter={playHoverTickSound}
              className="flex items-center gap-2 text-left group cursor-pointer shrink-0"
            >
              <div
                className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl flex items-center justify-center font-serif font-black text-xs sm:text-sm text-[#080402] shadow-[0_0_20px_rgba(212,163,66,0.45)] group-hover:scale-105 transition-transform shrink-0"
                style={{
                  background: 'linear-gradient(135deg, #F0D080 0%, #D4A342 55%, #C48B36 100%)',
                }}
              >
                GE
              </div>
              <div className="hidden sm:flex flex-col">
                <div className="flex items-center gap-1.5">
                  <span className="font-serif text-xs font-black tracking-wide text-white group-hover:text-[#F0D080] transition-colors whitespace-nowrap">
                    GANO EXCEL
                  </span>
                  <span className="hidden md:inline-block 2xl:inline-block px-1.5 py-0.5 rounded bg-gradient-to-r from-[#D4A342] via-[#D32F2F] to-[#D4A342] text-[#050301] font-black text-[9px] tracking-wider shadow-[0_0_10px_rgba(212,163,66,0.5)]">
                    R#1
                  </span>
                </div>
                <span className="hidden 2xl:block text-[9px] font-mono uppercase tracking-[0.2em] text-[#C5A880] whitespace-nowrap">
                  ANDERSON BALLEN · USA
                </span>
              </div>
            </button>

            <div className="hidden md:block xl:hidden 2xl:block h-6 w-px bg-[#D4A342]/20 shrink-0" />

            {/* Live Chapter Status Pill (hidden on 1280px xl to prevent collision with 5-act center nav) */}
            <button
              onClick={handleMenuClick}
              onMouseEnter={playHoverTickSound}
              className="hidden md:flex xl:hidden 2xl:flex items-center gap-2 px-2.5 py-1.5 rounded-xl bg-white/[0.03] hover:bg-[#D4A342]/15 border border-[#D4A342]/25 transition-all cursor-pointer group shrink-0"
              title={language === 'es' ? 'Abrir Índice de Capítulos' : 'Open Chapters Index'}
            >
              <span
                className="w-2 h-2 rounded-full animate-pulse shrink-0"
                style={{ background: currentAct.accent, boxShadow: `0 0 8px ${currentAct.accent}` }}
              />
              <span className="font-mono text-[10px] font-bold tracking-[0.16em] text-[#D4A342] whitespace-nowrap">
                {currentAct.roman}
              </span>
              <span className="text-[11px] font-semibold text-white/90 group-hover:text-white truncate max-w-[115px] whitespace-nowrap">
                {actCopy.shortLabel}
              </span>
            </button>
          </div>

          {/* ── CENTER: 5-Act Interactive Scrubber Pills (1280px+ xl) ─────── */}
          <nav className="hidden xl:flex items-center gap-0.5 p-1 rounded-xl bg-[#050301]/90 border border-[#D4A342]/15 shrink min-w-0">
            {CINEMA_ACTS.map((act) => {
              const isActive = activeActId === act.id;
              const copy = act[language] || act.es;
              return (
                <button
                  key={act.id}
                  onClick={() => onSelectAct(act.id)}
                  onMouseEnter={playHoverTickSound}
                  className={`relative px-2 2xl:px-2.5 py-1.5 rounded-lg text-[9.5px] 2xl:text-[10px] font-bold uppercase tracking-[0.1em] transition-all cursor-pointer flex items-center gap-1 whitespace-nowrap ${
                    isActive ? 'text-[#050301]' : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="awwwardsHudActPill"
                      className="absolute inset-0 rounded-lg"
                      style={{
                        background: 'linear-gradient(135deg, #F0D080 0%, #D4A342 60%, #C48B36 100%)',
                        boxShadow: '0 0 20px rgba(212, 163, 66, 0.45)',
                      }}
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className={`relative z-10 font-mono text-[9px] ${isActive ? 'text-[#050301]/80 font-black' : 'text-[#D4A342]'}`}>
                    {act.actNumber}
                  </span>
                  <span className="relative z-10 whitespace-nowrap">{copy.shortLabel}</span>
                </button>
              );
            })}
          </nav>

          {/* ── RIGHT: Cinema Mode, Audio, Search, Switch, Lang, Cart & Menu ─ */}
          <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
            {/* Navigation Mode Toggle: Continuous Reel vs Stage Focus */}
            <button
              onClick={handleToggleNavMode}
              className="hidden sm:inline-flex items-center gap-1.5 p-2 2xl:px-2.5 2xl:py-1.5 rounded-xl border border-[#D4A342]/25 bg-[#140A06]/90 hover:border-[#D4A342] text-[10px] font-mono font-bold uppercase tracking-wider text-[#F0D080] transition-all cursor-pointer whitespace-nowrap shrink-0"
              title={
                navigationMode === 'story'
                  ? 'Modo Película Continua (Clic para cambiar a Modo Escenario Individual)'
                  : 'Modo Escenario Individual (Clic para cambiar a Modo Película Continua)'
              }
            >
              {navigationMode === 'story' ? (
                <>
                  <Film className="w-3.5 h-3.5 text-[#D4A342]" />
                  <span className="hidden 2xl:inline">{language === 'es' ? 'REEL' : 'REEL'}</span>
                </>
              ) : (
                <>
                  <Layers className="w-3.5 h-3.5 text-[#D32F2F]" />
                  <span className="hidden 2xl:inline">{language === 'es' ? 'STAGE' : 'STAGE'}</span>
                </>
              )}
            </button>

            {/* 4K Showreel Quick Button (only wide desktop so 768px/1280px never crowd) */}
            <button
              onClick={() => onOpenTrailer && onOpenTrailer(0)}
              onMouseEnter={playHoverTickSound}
              className="hidden 2xl:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-[#D32F2F]/20 hover:bg-[#D32F2F] text-[#F0D080] hover:text-white border border-[#D32F2F]/40 transition-all text-[10px] font-bold uppercase tracking-wider cursor-pointer whitespace-nowrap shrink-0"
              title="Ver Showreel 4K"
            >
              <Play className="w-3 h-3 fill-current" />
              <span>4K</span>
            </button>

            {/* Spatial Soundscape Equalizer Button */}
            <button
              onClick={handleSoundToggle}
              className={`hidden sm:flex p-2 rounded-xl border transition-all cursor-pointer items-center gap-1.5 shrink-0 ${
                isAmbientOn
                  ? 'bg-[#D4A342]/20 border-[#D4A342] text-[#F0D080] shadow-[0_0_15px_rgba(212,163,66,0.35)]'
                  : 'bg-[#140A06]/80 border-[#D4A342]/20 text-zinc-400 hover:text-white hover:border-[#D4A342]/50'
              }`}
              title={language === 'es' ? 'Audio Espacial 432Hz (Activar/Silenciar)' : 'Spatial Audio 432Hz (Toggle)'}
            >
              {isAmbientOn ? <Volume2 className="w-3.5 h-3.5 text-[#D4A342]" /> : <VolumeX className="w-3.5 h-3.5" />}
              <div className="hidden 2xl:flex items-end gap-[2px] h-3">
                {[0, 1, 2, 3].map((bar) => (
                  <span
                    key={bar}
                    className="w-[2px] rounded-full bg-[#D4A342] transition-all duration-300"
                    style={{
                      height: isAmbientOn ? `${40 + ((bar * 25) % 60)}%` : '25%',
                      animation: isAmbientOn ? `equalizerBounce ${0.5 + bar * 0.15}s ease-in-out infinite alternate` : 'none',
                    }}
                  />
                ))}
              </div>
            </button>

            {/* Command Palette / Quick Search (⌘K) */}
            <button
              onClick={onOpenCommandPalette}
              onMouseEnter={playHoverTickSound}
              className="hidden sm:flex p-2 rounded-xl bg-[#140A06]/80 border border-[#D4A342]/25 hover:border-[#D4A342] text-[#C5A880] hover:text-white transition-all items-center gap-1.5 cursor-pointer shrink-0"
              title={language === 'es' ? 'Buscador Rápido (Ctrl+K)' : 'Quick Search (Ctrl+K)'}
            >
              <Search className="w-3.5 h-3.5 text-[#D4A342]" />
              <span className="hidden 2xl:inline font-mono text-[10px] text-zinc-400">⌘K</span>
            </button>

            {/* Switch to Classic Version */}
            <a
              href="../"
              onMouseEnter={playHoverTickSound}
              className="inline-flex items-center gap-1 px-2 sm:px-2.5 py-1.5 rounded-xl bg-[#140A06]/85 border border-[#D4A342]/30 hover:border-[#F0D080] text-[10px] font-mono font-bold text-[#F0D080] hover:text-white uppercase tracking-wider transition-all whitespace-nowrap shrink-0"
              title={language === 'es' ? 'Volver a la Versión Clásica' : 'Switch to Classic Version'}
            >
              <span>↺</span>
              <span className="hidden 2xl:inline">{language === 'es' ? 'Clásica' : 'Classic'}</span>
            </a>

            {/* Language Toggle */}
            <button
              onClick={handleToggleLanguage}
              className="px-2 sm:px-2.5 py-1.5 rounded-xl bg-[#140A06]/80 border border-[#D4A342]/25 hover:border-[#D4A342] text-[10px] font-mono font-extrabold text-[#D4A342] uppercase transition-all cursor-pointer whitespace-nowrap shrink-0"
            >
              {language === 'es' ? 'ES' : 'EN'}
            </button>

            {/* Cart Button */}
            {(!currentUser || currentUser.role !== 'admin') && (
              <button
                onClick={onOpenCart}
                onMouseEnter={playHoverTickSound}
                className="relative p-2 rounded-xl bg-[#140A06]/80 border border-[#D4A342]/30 hover:border-[#D4A342] text-[#F0D080] transition-all cursor-pointer"
                aria-label="Carrito de compras"
              >
                <ShoppingBag className="w-4 h-4" />
                {totalCartItems > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#D32F2F] text-white font-mono text-[9px] font-black flex items-center justify-center shadow-[0_0_10px_rgba(211,47,47,0.8)]">
                    {totalCartItems}
                  </span>
                )}
              </button>
            )}

            {/* User / Admin Control */}
            {currentUser ? (
              <div className="relative">
                <button
                  onClick={() => {
                    if (isAdmin) {
                      setIsAdminDropdownOpen((p) => !p);
                    } else {
                      onOpenProfile();
                    }
                  }}
                  className="flex items-center gap-1.5 p-1 pr-2 rounded-xl bg-[#140A06]/90 border border-[#D4A342]/35 hover:border-[#D4A342] transition-all cursor-pointer"
                >
                  {currentUser.avatar ? (
                    <img
                      src={currentUser.avatar}
                      alt={currentUser.username}
                      className="w-6 h-6 rounded-lg object-cover border border-[#D4A342]/50"
                    />
                  ) : (
                    <div className="w-6 h-6 rounded-lg bg-[#D4A342]/20 flex items-center justify-center text-[#D4A342]">
                      <User className="w-3.5 h-3.5" />
                    </div>
                  )}
                  <span className="hidden md:inline text-[10px] font-bold text-white max-w-[75px] truncate">
                    {currentUser.username}
                  </span>
                </button>

                {/* Admin / User Quick Dropdown */}
                {isAdminDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-52 rounded-2xl bg-[#0D0603]/98 border border-[#D4A342]/40 p-2 shadow-2xl backdrop-blur-2xl z-50 space-y-1">
                    <div className="px-3 py-1.5 border-b border-white/10 text-[9px] font-mono uppercase tracking-widest text-[#D4A342]">
                      Consola Ejecutiva
                    </div>
                    <button
                      onClick={() => {
                        setIsAdminDropdownOpen(false);
                        onOpenProfile();
                      }}
                      className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs text-zinc-200 hover:bg-white/10 text-left cursor-pointer"
                    >
                      <User className="w-3.5 h-3.5 text-[#D4A342]" /> Mi Cuenta & Panel
                    </button>
                    {isAdmin && (
                      <>
                        <button
                          onClick={() => {
                            setIsAdminDropdownOpen(false);
                            onOpenInventory && onOpenInventory();
                          }}
                          className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs text-zinc-200 hover:bg-white/10 text-left cursor-pointer"
                        >
                          <Package className="w-3.5 h-3.5 text-amber-400" /> Inventario & Stock
                        </button>
                        <button
                          onClick={() => {
                            setIsAdminDropdownOpen(false);
                            onOpenAdminAdd && onOpenAdminAdd();
                          }}
                          className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs text-zinc-200 hover:bg-white/10 text-left cursor-pointer"
                        >
                          <PlusCircle className="w-3.5 h-3.5 text-emerald-400" /> Añadir Producto
                        </button>
                        {onOpenAccounting && (
                          <button
                            onClick={() => {
                              setIsAdminDropdownOpen(false);
                              onOpenAccounting();
                            }}
                            className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs text-zinc-200 hover:bg-white/10 text-left cursor-pointer"
                          >
                            <TrendingUp className="w-3.5 h-3.5 text-[#D4A342]" /> Contabilidad & IA
                          </button>
                        )}
                        {onOpenUsers && (
                          <button
                            onClick={() => {
                              setIsAdminDropdownOpen(false);
                              onOpenUsers();
                            }}
                            className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs text-zinc-200 hover:bg-white/10 text-left cursor-pointer"
                          >
                            <Users className="w-3.5 h-3.5 text-sky-400" /> Usuarios Registrados
                          </button>
                        )}
                        {onOpenProspects && (
                          <button
                            onClick={() => {
                              setIsAdminDropdownOpen(false);
                              onOpenProspects();
                            }}
                            className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs text-zinc-200 hover:bg-white/10 text-left cursor-pointer"
                          >
                            <Compass className="w-3.5 h-3.5 text-purple-400" /> Prospectos VIP
                          </button>
                        )}
                        {onOpenActivities && (
                          <button
                            onClick={() => {
                              setIsAdminDropdownOpen(false);
                              onOpenActivities();
                            }}
                            className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs text-zinc-200 hover:bg-white/10 text-left cursor-pointer"
                          >
                            <Calendar className="w-3.5 h-3.5 text-rose-400" /> Agenda de Equipo
                          </button>
                        )}
                      </>
                    )}
                    {onOpenEntryPortal && (
                      <button
                        onClick={() => {
                          setIsAdminDropdownOpen(false);
                          onOpenEntryPortal();
                        }}
                        className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs text-[#F0D080] hover:bg-[#D4A342]/15 text-left cursor-pointer"
                      >
                        <Sparkles className="w-3.5 h-3.5 text-[#D4A342]" /> Portal Sensorial 432Hz
                      </button>
                    )}
                    <button
                      onClick={() => {
                        setIsAdminDropdownOpen(false);
                        onLogout();
                      }}
                      className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs text-red-400 hover:bg-red-950/40 text-left cursor-pointer"
                    >
                      <LogOut className="w-3.5 h-3.5" /> Cerrar Sesión
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <button
                onClick={onOpenAuth}
                className="hidden sm:flex p-2 2xl:px-3 2xl:py-1.5 rounded-xl bg-[#140A06]/80 border border-[#D4A342]/30 hover:border-[#D4A342] text-[#F0D080] text-[10px] font-bold uppercase tracking-wider items-center gap-1.5 transition-all cursor-pointer whitespace-nowrap shrink-0"
              >
                <LogIn className="w-3.5 h-3.5 text-[#D4A342]" />
                <span className="hidden 2xl:inline">{language === 'es' ? 'Acceso' : 'Login'}</span>
              </button>
            )}

            {/* ── DIRECTOR'S FULLSCREEN MENU TRIGGER ──────────────────────── */}
            <button
              onClick={handleMenuClick}
              onMouseEnter={playHoverTickSound}
              className="px-2.5 sm:px-3.5 py-1.5 sm:py-2 rounded-xl font-mono text-[10px] font-black uppercase tracking-[0.14em] transition-all duration-300 flex items-center gap-1.5 cursor-pointer shadow-[0_0_25px_rgba(212,163,66,0.3)] hover:scale-105 whitespace-nowrap shrink-0"
              style={{
                background: isMenuOpen
                  ? '#D32F2F'
                  : 'linear-gradient(135deg, #F0D080 0%, #D4A342 55%, #C48B36 100%)',
                color: isMenuOpen ? '#FFFFFF' : '#050301',
              }}
            >
              <Sparkles className="w-3.5 h-3.5 shrink-0" />
              <span className="sm:hidden">{isMenuOpen ? (language === 'es' ? 'CERRAR' : 'CLOSE') : 'MENÚ'}</span>
              <span className="hidden sm:inline">{isMenuOpen ? (language === 'es' ? 'CERRAR' : 'CLOSE') : 'INDEX // 05'}</span>
            </button>
          </div>
        </div>
      </header>

      <style>{`
        @keyframes equalizerBounce {
          0% { height: 20%; }
          100% { height: 100%; }
        }
      `}</style>
    </>
  );
}
