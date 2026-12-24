/**
 * VipHoloCard3D — Premium Edition v3
 *
 * Técnicas implementadas (basadas en investigación Awwwards 2025):
 *
 * ✦ SVG feTurbulence noise texture (grain real, no CSS básico)
 * ✦ Mouse-tracking shine dinámico que sigue el cursor por la card
 * ✦ Spring smoothing via requestAnimationFrame + lerp manual
 * ✦ Holographic rainbow stripe que se mueve con el tilt
 * ✦ Specular highlight circular (dot de luz en la dirección del mouse)
 * ✦ Corner accents + chip metálico NFC
 * ✦ Micro-chip pattern en el fondo
 * ✦ Number typeface monospaced con glow
 * ✦ Floating particles random en el card
 * ✦ Botón interactivo de copiado rápido de código y botón de compra directa Gano Excel
 */
import React, { useState, useRef, useCallback, useEffect } from 'react';
import { Crown, ShieldCheck, QrCode, Copy, Check, ExternalLink, ShoppingBag } from 'lucide-react';
import { playGoldChimeSound } from '../../services/spatialAudioEngine';

const LERP_FACTOR = 0.12;

function lerp(a, b, t) {
  return a + (b - a) * t;
}

export default function VipHoloCard3D({
  distributorName = 'Anderson Daniel Ballen',
  title = 'Distribuidor Independiente Autorizado EE. UU.',
  code = 'US-8849201',
}) {
  const cardRef       = useRef(null);
  const rafRef        = useRef(null);
  const targetRef     = useRef({ x: 0, y: 0 });
  const currentRef    = useRef({ x: 0, y: 0 });
  const mousePos      = useRef({ x: 50, y: 50 }); // percent

  const [isHovered, setIsHovered] = useState(false);
  const [glowStyle, setGlowStyle] = useState({});
  const [shinePos, setShinePos]   = useState({ x: 50, y: 50 });
  const [rotation, setRotation]   = useState({ x: 0, y: 0 });
  const [copied, setCopied]       = useState(false);

  // ── Smooth RAF loop ───────────────────────────────────────────────────────
  const animate = useCallback(() => {
    currentRef.current.x = lerp(currentRef.current.x, targetRef.current.x, LERP_FACTOR);
    currentRef.current.y = lerp(currentRef.current.y, targetRef.current.y, LERP_FACTOR);

    setRotation({ x: currentRef.current.x, y: currentRef.current.y });
    setShinePos({ x: mousePos.current.x, y: mousePos.current.y });

    rafRef.current = requestAnimationFrame(animate);
  }, []);

  useEffect(() => {
    if (isHovered) {
      rafRef.current = requestAnimationFrame(animate);
    } else {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      targetRef.current = { x: 0, y: 0 };
      rafRef.current = requestAnimationFrame(animate);
      setTimeout(() => {
        if (rafRef.current) cancelAnimationFrame(rafRef.current);
        setRotation({ x: 0, y: 0 });
        setShinePos({ x: 50, y: 50 });
      }, 800);
    }
    return () => { if (rafRef.current) cancelAnimationFrame(rafRef.current); };
  }, [isHovered, animate]);

  const handleMouseMove = (e) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const cx = rect.width / 2;
    const cy = rect.height / 2;

    targetRef.current = {
      x: ((y - cy) / cy) * -14,
      y: ((x - cx) / cx) * 14,
    };
    mousePos.current = {
      x: (x / rect.width) * 100,
      y: (y / rect.height) * 100,
    };

    // Dynamic glow on body
    setGlowStyle({
      background: `radial-gradient(circle at ${mousePos.current.x}% ${mousePos.current.y}%, rgba(212,163,66,0.18) 0%, transparent 65%)`,
    });
  };

  const handleCopyCode = (e) => {
    if (e) e.stopPropagation();
    navigator.clipboard.writeText(code);
    setCopied(true);
    playGoldChimeSound();
    setTimeout(() => setCopied(false), 2500);
  };

  const handleBuyWithCode = (e) => {
    if (e) e.stopPropagation();
    playGoldChimeSound();
    const phone = '19093298849';
    const text = encodeURIComponent(`¡Hola! Deseo comprar productos Gano Excel con el código de distribuidor oficial: ${code} de Anderson Daniel Ballen.`);
    window.open(`https://wa.me/${phone}?text=${text}`, '_blank');
  };

  // Holographic rainbow angle based on tilt
  const holoAngle = 135 + rotation.y * 1.5;
  const holoOpacity = isHovered ? 0.55 : 0.18;

  return (
    <div className="w-full max-w-lg mx-auto my-8 px-4" style={{ perspective: '1100px' }}>
      {/* SVG noise filter definition (invisible, referenced globally) */}
      <svg className="absolute" style={{ width: 0, height: 0 }} aria-hidden="true">
        <defs>
          <filter id="vip-noise" x="0%" y="0%" width="100%" height="100%" colorInterpolationFilters="linearRGB">
            <feTurbulence type="fractalNoise" baseFrequency="0.72" numOctaves="4" stitchTiles="stitch" result="noise" />
            <feColorMatrix type="saturate" values="0" in="noise" result="grayNoise" />
            <feBlend in="SourceGraphic" in2="grayNoise" mode="overlay" result="blended" />
            <feComposite in="blended" in2="SourceGraphic" operator="in" />
          </filter>
        </defs>
      </svg>

      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => { setIsHovered(true); playGoldChimeSound(); }}
        onMouseLeave={() => setIsHovered(false)}
        style={{
          transform: `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg) scale3d(${isHovered ? 1.04 : 1}, ${isHovered ? 1.04 : 1}, 1)`,
          transition: isHovered ? 'transform 0.05s linear' : 'transform 0.7s cubic-bezier(0.34, 1.56, 0.64, 1)',
          transformStyle: 'preserve-3d',
          willChange: 'transform',
        }}
        className="relative rounded-3xl overflow-hidden cursor-pointer select-none"
      >
        {/* Outer border gradient */}
        <div
          className="absolute inset-0 rounded-3xl pointer-events-none z-30 transition-opacity duration-300"
          style={{
            padding: '1.5px',
            background: isHovered
              ? 'linear-gradient(135deg, #F0D080 0%, #D4A342 30%, rgba(212,163,66,0.1) 70%, #C48B36 100%)'
              : 'linear-gradient(135deg, rgba(212,163,66,0.4) 0%, rgba(212,163,66,0.05) 50%, rgba(212,163,66,0.2) 100%)',
            WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
            WebkitMaskComposite: 'xor',
            maskComposite: 'exclude',
          }}
        />

        {/* Card base background */}
        <div
          className="absolute inset-0 z-0"
          style={{
            background: 'linear-gradient(145deg, #181008 0%, #0D0804 40%, #150E06 100%)',
          }}
        />

        {/* Noise texture layer */}
        <div
          className="absolute inset-0 z-1 pointer-events-none opacity-25"
          style={{ filter: 'url(#vip-noise)', mixBlendMode: 'overlay' }}
        />

        {/* Dynamic mouse glow inside card */}
        <div
          className="absolute inset-0 z-2 pointer-events-none transition-opacity duration-300"
          style={{ ...glowStyle, opacity: isHovered ? 1 : 0 }}
        />

        {/* Holographic rainbow reflection layer */}
        <div
          className="absolute inset-0 z-3 pointer-events-none transition-opacity duration-300"
          style={{
            background: `linear-gradient(${holoAngle}deg,
              transparent 0%,
              rgba(255,100,100,0.08) 18%,
              rgba(255,200,80,0.12) 32%,
              rgba(100,255,150,0.08) 46%,
              rgba(80,200,255,0.12) 60%,
              rgba(180,100,255,0.08) 74%,
              transparent 100%)`,
            opacity: holoOpacity,
            mixBlendMode: 'color-dodge',
          }}
        />

        {/* Circular specular dot following cursor */}
        <div
          className="absolute pointer-events-none z-4 rounded-full transition-opacity duration-200"
          style={{
            width: 180,
            height: 180,
            left: `${shinePos.x}%`,
            top: `${shinePos.y}%`,
            transform: 'translate(-50%, -50%)',
            background: 'radial-gradient(circle, rgba(255,240,200,0.22) 0%, rgba(212,163,66,0.08) 40%, transparent 70%)',
            opacity: isHovered ? 1 : 0,
            mixBlendMode: 'screen',
          }}
        />

        {/* Corner metallic accents */}
        <div className="absolute top-3 left-3 w-4 h-4 border-t-2 border-l-2 border-gold-400/40 rounded-tl-sm pointer-events-none z-5" />
        <div className="absolute top-3 right-3 w-4 h-4 border-t-2 border-r-2 border-gold-400/40 rounded-tr-sm pointer-events-none z-5" />
        <div className="absolute bottom-3 left-3 w-4 h-4 border-b-2 border-l-2 border-gold-400/40 rounded-bl-sm pointer-events-none z-5" />
        <div className="absolute bottom-3 right-3 w-4 h-4 border-b-2 border-r-2 border-gold-400/40 rounded-br-sm pointer-events-none z-5" />

        {/* Card content */}
        <div className="relative z-10 p-6 sm:p-8 h-full min-h-[280px] flex flex-col justify-between">
          {/* TOP ROW */}
          <div className="flex justify-between items-start">
            <div className="flex items-center gap-3">
              {/* Crown badge */}
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
                style={{
                  background: 'linear-gradient(135deg, #D4A342, #C48B36)',
                  boxShadow: '0 0 20px rgba(212,163,66,0.4)',
                }}
              >
                <Crown className="w-6 h-6 text-[#0A0603]" />
              </div>
              <div>
                <span className="text-[9px] font-black uppercase tracking-[0.3em] block"
                  style={{ color: '#D4A342' }}>Gano Excel US</span>
                <span className="text-xs font-black text-white tracking-wider">VIP DISTRIBUTOR</span>
              </div>
            </div>

            {/* Verified badge */}
            <div
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full"
              style={{
                background: 'rgba(212,163,66,0.12)',
                border: '1px solid rgba(212,163,66,0.35)',
              }}
            >
              <ShieldCheck className="w-3.5 h-3.5" style={{ color: '#D4A342' }} />
              <span className="text-[10px] font-black uppercase tracking-widest" style={{ color: '#D4A342' }}>
                Verificado
              </span>
            </div>
          </div>

          {/* MIDDLE — Name & title */}
          <div className="space-y-1.5 mt-6 mb-4">
            {/* Decorative line */}
            <div className="flex items-center gap-2 mb-3">
              <div className="h-px flex-1" style={{ background: 'linear-gradient(90deg, rgba(212,163,66,0.5), transparent)' }} />
              <span className="text-[8px] font-black uppercase tracking-[0.4em]" style={{ color: 'rgba(212,163,66,0.4)' }}>
                MEMBER CARD
              </span>
              <div className="h-px flex-1" style={{ background: 'linear-gradient(90deg, transparent, rgba(212,163,66,0.5))' }} />
            </div>

            <h3
              className="font-serif font-black leading-tight"
              style={{
                fontSize: 'clamp(1.4rem, 4vw, 2rem)',
                background: 'linear-gradient(135deg, #F0D080 0%, #D4A342 50%, #C48B36 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                textShadow: 'none',
              }}
            >
              {distributorName}
            </h3>
            <p className="text-xs font-medium leading-relaxed" style={{ color: 'rgba(255,255,255,0.45)' }}>
              {title}
            </p>
          </div>

          {/* BOTTOM ROW */}
          <div
            className="flex justify-between items-end pt-4"
            style={{ borderTop: '1px solid rgba(212,163,66,0.15)' }}
          >
            <div className="space-y-1">
              <span className="text-[8px] font-black uppercase tracking-[0.35em] block"
                style={{ color: 'rgba(212,163,66,0.4)' }}>
                Código Distribuidor
              </span>
              <div className="flex items-center gap-2">
                <span
                  className="font-mono font-black text-base sm:text-lg tracking-widest"
                  style={{ color: '#D4A342', textShadow: '0 0 12px rgba(212,163,66,0.5)' }}
                >
                  {code}
                </span>
                <button
                  onClick={handleCopyCode}
                  title="Copiar Código"
                  className="px-2 py-1 rounded-md bg-gold-500/20 hover:bg-gold-500/40 text-gold-300 text-[10px] font-bold flex items-center gap-1 transition-all"
                >
                  {copied ? (
                    <>
                      <Check className="w-3 h-3 text-emerald-400" />
                      <span className="text-emerald-400">¡Copiado!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" />
                      <span>Copiar</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {/* NFC chip visual */}
              <div
                className="w-8 h-5 rounded-sm opacity-60"
                style={{
                  background: 'linear-gradient(135deg, #D4A342, #8B5E2A)',
                  boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.1)',
                }}
              />
              {/* QR box */}
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{
                  background: 'rgba(212,163,66,0.1)',
                  border: '1px solid rgba(212,163,66,0.3)',
                }}
              >
                <QrCode className="w-5 h-5" style={{ color: '#D4A342' }} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Reflection shadow under card */}
      <div
        className="mx-8 mt-1 rounded-full"
        style={{
          height: 20,
          background: 'radial-gradient(ellipse at center, rgba(212,163,66,0.15) 0%, transparent 70%)',
          filter: 'blur(8px)',
          transform: `scale(${isHovered ? 1.1 : 0.85})`,
          transition: 'transform 0.5s ease, opacity 0.5s ease',
          opacity: isHovered ? 0.8 : 0.3,
        }}
      />

      {/* Call to action buttons under VIP Card */}
      <div className="mt-4 flex flex-col sm:flex-row gap-3 justify-center items-center">
        <button
          onClick={handleBuyWithCode}
          className="w-full sm:w-auto px-6 py-2.5 rounded-full bg-gradient-to-r from-gold-500 to-amber-600 hover:from-gold-400 hover:to-amber-500 text-zinc-950 font-black text-xs uppercase tracking-wider transition-all transform hover:scale-105 shadow-md shadow-gold-500/20 flex items-center justify-center gap-2"
        >
          <ShoppingBag className="w-4 h-4" />
          <span>Comprar en Gano Excel con este Código</span>
        </button>
      </div>
    </div>
  );
}
