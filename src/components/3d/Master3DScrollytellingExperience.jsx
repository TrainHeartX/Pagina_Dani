import React, { useState, useEffect, useRef, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { Float, ContactShadows } from '@react-three/drei';
import { Sparkles, ShieldCheck, Zap, ArrowDown, HeartPulse, Award } from 'lucide-react';
import GanoBag3D from './GanoBag3D';
import ReishiBottle3D from './ReishiBottle3D';
import CinematicScrollRig from './CinematicScrollRig';
import FloatingMicroSpores3D from './FloatingMicroSpores3D';

const SCROLL_PHASES = [
  {
    phase: 1,
    title: 'Café Orgánico Gourmet',
    subtitle: 'Alcaliniza tu cuerpo y despierta tu energía sin acidez.',
    badge: 'Reto 7 Días',
    bgColor: 'from-[#120805] via-[#1C0F0A] to-[#140805]',
    icon: Sparkles,
    stats: '200+ Fitonutrientes'
  },
  {
    phase: 2,
    title: 'Extracto Puro de Reishi Gold',
    subtitle: '6 cepas de Ganoderma Lucidum soluble de máxima potencia.',
    badge: 'Desintoxicación Celular',
    bgColor: 'from-[#2A1009] via-[#35140B] to-[#1C0805]',
    icon: ShieldCheck,
    stats: '150+ Antioxidantes'
  },
  {
    phase: 3,
    title: 'Micro-Estructura & Esporas Solubles',
    subtitle: 'Absorción celular instantánea y modulación del sistema inmune.',
    badge: 'Nutrición Celular',
    bgColor: 'from-[#3A1F08] via-[#2D1606] to-[#1A0A04]',
    icon: HeartPulse,
    stats: '98% Solubilidad'
  },
  {
    phase: 4,
    title: 'Libertad & Liderazgo en EE. UU.',
    subtitle: 'Construye tu red de distribución con mentoría directa.',
    badge: 'Oportunidad US',
    bgColor: 'from-[#0D0603] via-[#1A0C06] to-[#0B0402]',
    icon: Award,
    stats: 'USD Residuales'
  }
];

export default function Master3DScrollytellingExperience() {
  const containerRef = useRef(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const rafRef = useRef(null);
  const lastProgress = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      if (rafRef.current) return;

      rafRef.current = requestAnimationFrame(() => {
        rafRef.current = null;
        if (!containerRef.current) return;
        const rect = containerRef.current.getBoundingClientRect();
        const totalHeight = rect.height - window.innerHeight;
        if (totalHeight <= 0) return;

        const currentScroll = Math.max(0, -rect.top);
        const progress = Math.min(1, Math.max(0, currentScroll / totalHeight));

        if (Math.abs(progress - lastProgress.current) >= 0.008) {
          lastProgress.current = progress;
          setScrollProgress(progress);
        }
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  // Determine current active phase (0 to 3)
  const activePhaseIdx = Math.min(3, Math.floor(scrollProgress * 4));
  const activePhase = SCROLL_PHASES[activePhaseIdx];
  const isExplodedPhase = scrollProgress >= 0.5 && scrollProgress < 0.75;

  return (
    <div ref={containerRef} className="relative w-full h-[320vh]">
      {/* Sticky 3D Fullscreen Viewport */}
      <div className="sticky top-0 w-full h-screen overflow-hidden">
        
        {/* Dynamic Background Gradient Transition */}
        <div className={`absolute inset-0 bg-gradient-to-b ${activePhase.bgColor} transition-colors duration-1000 ease-out`} />
        
        {/* Glow Halo */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-gold-500/10 rounded-full blur-[160px] pointer-events-none" />

        {/* Floating Storytelling Overlay Card (Glassmorphism) */}
        <div className="absolute top-16 sm:top-20 left-4 right-4 sm:right-auto sm:left-6 md:left-16 z-20 sm:max-w-md p-4 sm:p-6 md:p-8 rounded-3xl bg-zinc-950/80 border border-gold-500/30 backdrop-blur-xl shadow-2xl text-white transition-all duration-500">
          <div className="flex items-center gap-2 mb-3">
            {(() => {
              const PhaseIcon = activePhase.icon;
              return (
                <span className="px-3 py-1 rounded-full bg-gold-500/20 border border-gold-500/40 text-gold-300 text-xs font-bold uppercase tracking-widest flex items-center gap-1.5">
                  <PhaseIcon className="w-3.5 h-3.5 text-gold-400" />
                  {activePhase.badge}
                </span>
              );
            })()}
            <span className="text-xs font-mono font-bold text-zinc-400">
              0{activePhaseIdx + 1} / 04
            </span>
          </div>

          <h3 className="text-2xl md:text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-gold-200 via-amber-100 to-gold-400 mb-2">
            {activePhase.title}
          </h3>
          <p className="text-xs md:text-sm text-zinc-300 mb-4 leading-relaxed">
            {activePhase.subtitle}
          </p>

          <div className="pt-3 border-t border-gold-500/20 flex justify-between items-center text-xs font-bold text-gold-400">
            <span>{activePhase.stats}</span>
            <div className="flex items-center gap-1 text-zinc-400 animate-bounce">
              <span>Desliza para continuar</span>
              <ArrowDown className="w-3.5 h-3.5 text-gold-400" />
            </div>
          </div>
        </div>

        {/* 3D WebGL Canvas */}
        <Canvas
          camera={{ position: [0, 0.4, 4.5], fov: 45 }}
          gl={{ powerPreference: 'high-performance', alpha: true, preserveDrawingBuffer: false }}
          dpr={[1, 1.2]}
          className="w-full h-full pointer-events-none"
        >
          <ambientLight intensity={0.8} />
          <directionalLight position={[6, 8, 6]} intensity={1.6} />
          <pointLight position={[-4, -2, -2]} intensity={0.9} color="#FFD700" />

          <Suspense fallback={null}>
            <CinematicScrollRig scrollProgress={scrollProgress} isExploded={isExplodedPhase} />
            <FloatingMicroSpores3D count={60} isExploded={isExplodedPhase} />

            {/* 3D Objects in Space */}
            <group position={[-0.8, 0, 0]}>
              <Float speed={1.8} rotationIntensity={0.2} floatIntensity={0.3}>
                <GanoBag3D activeColor="#D4AF37" isHovered={scrollProgress < 0.25} />
              </Float>
            </group>

            <group position={[0.8, 0.1, -0.5]}>
              <Float speed={2.2} rotationIntensity={0.25} floatIntensity={0.4}>
                <ReishiBottle3D isHovered={scrollProgress >= 0.25 && scrollProgress < 0.5} />
              </Float>
            </group>

            <ContactShadows position={[0, -1.6, 0]} opacity={0.65} scale={8} blur={2.5} color="#000000" />
          </Suspense>
        </Canvas>
      </div>
    </div>
  );
}
