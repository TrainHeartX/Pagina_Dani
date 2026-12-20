/**
 * Rockstar Games Style — GtaTrailerModal
 * High-impact cinematic video player modal inspired by official GTA VI trailer reveals.
 */
import React from 'react';
import { m, AnimatePresence } from 'framer-motion';
import { X, Play, Volume2, ShieldCheck, Sparkles, Share2 } from 'lucide-react';
import { useMotionContext } from '../motion/MotionProvider';

export const GtaTrailerModal = ({ isOpen, onClose, initialTrailerId = 0 }) => {
  const { prefersReducedMotion } = useMotionContext();
  const [activeTab, setActiveTab] = React.useState(initialTrailerId);

  const trailersList = [
    {
      id: 0,
      title: 'Tráiler I: Ganoderma Lucidum — El Rey de las Hierbas',
      subtitle: 'Documental sobre el cultivo orgánico, extracción soluble y 6 variedades de hongo rojo.',
      videoUrl: 'https://cdn.coverr.co/videos/coverr-coffee-beans-in-a-roaster-5166/1080p.mp4',
      poster: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=1200&auto=format&fit=crop&q=80',
      ytUrl: 'https://www.youtube.com/results?search_query=ganoderma+lucidum+gano+excel',
      badge: 'Documental 4K'
    },
    {
      id: 1,
      title: 'Tráiler II: Ciencia & Nutrición Celular Soluble',
      subtitle: '200+ Fitonutrientes, Polisacáridos β-D-Glucanos, Triterpenos y Germanio Orgánico.',
      videoUrl: 'https://cdn.coverr.co/videos/coverr-hot-cup-of-coffee-2503/1080p.mp4',
      poster: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=1200&auto=format&fit=crop&q=80',
      ytUrl: 'https://www.youtube.com/results?search_query=ganoderma+lucidum+beneficios+salud',
      badge: 'Ciencia Celular'
    },
    {
      id: 2,
      title: 'Tráiler III: Oportunidad Global US & Latinoamérica',
      subtitle: 'Red de distribución independiente, comisiones y liderazgo por Anderson Daniel Ballen.',
      videoUrl: 'https://cdn.coverr.co/videos/coverr-young-people-working-together-in-an-office-5784/1080p.mp4',
      poster: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200&auto=format&fit=crop&q=80',
      ytUrl: 'https://www.youtube.com/results?search_query=gano+excel+oportunidad+de+negocio',
      badge: 'Liderazgo US'
    }
  ];

  const currentTrailer = trailersList[activeTab] || trailersList[0];

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 lg:p-8">
          {/* Backdrop overlay with blur */}
          <m.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.94 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#0A0503] backdrop-blur-2xl cursor-pointer"
          />

          {/* Modal Window Container */}
          <m.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 20 }}
            transition={{ duration: prefersReducedMotion ? 0.01 : 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-5xl rounded-3xl overflow-hidden border border-gold-500/40 bg-[#170B07] shadow-[0_30px_100px_rgba(0,0,0,0.9)] z-10 flex flex-col"
          >
            {/* Top Bar Header */}
            <div className="p-4 sm:p-6 border-b border-gold-500/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-[#110704]">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-gano-red/20 text-gano-red border border-gano-red/40 shadow-md">
                  <Play className="w-5 h-5 fill-gano-red" />
                </div>
                <div>
                  <span className="text-[10px] font-extrabold uppercase tracking-widest text-gold-400 block">
                    Experiencia Cinematográfica — Reto de Bienestar en 7 Días
                  </span>
                  <h3 className="font-serif text-sm sm:text-base font-bold text-white tracking-wide">
                    {currentTrailer.title}
                  </h3>
                </div>
              </div>

              <div className="flex items-center gap-3 self-end sm:self-auto">
                <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-widest bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 shadow-md">
                  <ShieldCheck className="w-3.5 h-3.5" /> 4K Ultra HD
                </span>
                <button
                  onClick={onClose}
                  className="p-2 rounded-full border border-gold-500/30 text-zinc-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                  aria-label="Cerrar reproductor"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Video Selector Tabs Bar */}
            <div className="px-4 py-2.5 bg-[#0F0603] border-b border-gold-500/20 flex items-center gap-2 overflow-x-auto no-scrollbar">
              {trailersList.map((tr) => (
                <button
                  key={tr.id}
                  onClick={() => setActiveTab(tr.id)}
                  className={`px-4 py-2 rounded-xl text-xs font-extrabold uppercase tracking-wider transition-all cursor-pointer whitespace-nowrap flex items-center gap-2 ${
                    activeTab === tr.id
                      ? 'bg-gradient-to-r from-gold-500 to-amber-600 text-luxury-black shadow-lg shadow-gold-500/20 scale-105'
                      : 'bg-white/5 text-zinc-400 hover:bg-white/10 hover:text-white border border-white/10'
                  }`}
                >
                  <Play className={`w-3 h-3 ${activeTab === tr.id ? 'fill-luxury-black' : 'fill-current'}`} />
                  <span>{tr.badge}</span>
                </button>
              ))}
            </div>

            {/* 16:9 Video Player Container (HTML5 Native 4K Streaming) */}
            <div className="relative w-full aspect-video bg-black overflow-hidden flex items-center justify-center">
              <video
                key={currentTrailer.id}
                src={currentTrailer.videoUrl}
                poster={currentTrailer.poster}
                controls
                autoPlay
                loop
                muted={false}
                playsInline
                className="w-full h-full object-cover"
              />
            </div>

            {/* Footer Info Bar */}
            <div className="p-4 sm:p-6 border-t border-gold-500/20 bg-[#110704] flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-xs text-zinc-300">
                <Sparkles className="w-4 h-4 text-gold-400 flex-shrink-0" />
                <span>{currentTrailer.subtitle}</span>
              </div>

              <div className="flex items-center gap-4 shrink-0">
                <button
                  onClick={() => {
                    if (navigator.share) {
                      navigator.share({ title: currentTrailer.title, url: window.location.href });
                    } else {
                      navigator.clipboard.writeText(window.location.href);
                      alert('¡Enlace del tráiler copiado al portapapeles!');
                    }
                  }}
                  className="px-4 py-2 rounded-full border border-gold-500/30 text-gold-400 hover:bg-gold-500/10 text-xs font-bold uppercase tracking-wider transition-colors flex items-center gap-2 cursor-pointer"
                >
                  <Share2 className="w-3.5 h-3.5" /> Compartir
                </button>

                <button
                  onClick={onClose}
                  className="px-6 py-2 rounded-full bg-gradient-to-r from-gold-600 to-gold-500 hover:from-gold-500 hover:to-gold-400 text-luxury-black font-extrabold text-xs uppercase tracking-wider transition-colors shadow-lg cursor-pointer"
                >
                  Continuar Explorando
                </button>
              </div>
            </div>
          </m.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default GtaTrailerModal;
