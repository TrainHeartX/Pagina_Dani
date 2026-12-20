import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Coffee, Volume2, VolumeX, Sparkles, CheckCircle, ShieldCheck, Search, Maximize2, Activity } from 'lucide-react';
import Spotlight3DCard from './Spotlight3DCards';
import { InfografiaModal } from './InfografiaModal';

export const GuiaBienestarInteractive = ({
  uiTranslations,
  language,
  activeGuideTab,
  setActiveGuideTab,
  handleSpeak,
  isSpeaking
}) => {
  const [isInfografiaOpen, setIsInfografiaOpen] = useState(false);

  const benefitsList = [
    { title: 'Inmunomodulación Central', desc: 'Optimiza las defensas de los glóbulos blancos y fortalece el sistema autoinmune.' },
    { title: 'Energía Celular limpia', desc: 'Proporciona vitalidad física sostenida sin nerviosismo ni bajones de azúcar.' },
    { title: 'Regulación Digestiva', desc: 'Mejora la digestión y equilibra la microbiota intestinal con sus polisacáridos.' },
    { title: 'Propiedades Adaptógenas', desc: 'Ayuda al organismo a adaptarse al estrés físico y emocional diario.' },
    { title: 'Salud Cardiovascular', desc: 'Apoya la circulación sanguínea y oxigenación celular con triterpenos.' },
    { title: 'Poder Antioxidante', desc: 'Combate el envejecimiento prematuro y neutraliza los radicales libres.' },
    { title: 'Claridad & Enfoque', desc: 'Promueve el estado de alerta mental y la concentración.' },
    { title: 'Apoyo Hepático & Detox', desc: 'Favorece la desintoxicación natural del hígado y la depuración de toxinas.' },
    { title: 'Sueño Reparador', desc: 'Induce una relajación profunda para un descanso de alta calidad.' },
    { title: 'Equilibrio pH & Alcalinidad', desc: 'Alcaliniza el cuerpo y reduce los niveles de acidez e inflamación.' },
    { title: 'Vitalidad Prolongada', desc: 'Un elixir milenario que promueve la longevidad y el bienestar celular.' }
  ];

  const sistemasAnatomicos = [
    { nombre: 'Sistema Nervioso', desc: 'Reduce el estrés, mejora la concentración y aumenta la claridad mental.', tag: 'Mente' },
    { nombre: 'Sistema Inmunológico', desc: 'Fortalece las defensas y aumenta la resistencia del cuerpo.', tag: 'Defensas' },
    { nombre: 'Sistema Respiratorio', desc: 'Mejora la oxigenación celular y aumenta la capacidad pulmonar.', tag: 'Oxígeno' },
    { nombre: 'Sistema Digestivo', desc: 'Protege la mucosa gástrica, equilibra la microbiota y mejora la absorción.', tag: 'Digestión' },
    { nombre: 'Hígado (Depuración)', desc: 'Desintoxica el organismo, protege las células hepáticas y apoya su regeneración.', tag: 'Detox' },
    { nombre: 'Sistema Renal (Toxinas)', desc: 'Ayuda a eliminar toxinas acumuladas y mantiene el balance hidroelectrolítico.', tag: 'Filtrado' },
    { nombre: 'Sistema Cardiovascular', desc: 'Regula la presión arterial, estimula la circulación y protege el corazón.', tag: 'Corazón' },
    { nombre: 'Sistema Óseo & Articular', desc: 'Fortalece huesos y articulaciones, favorece la movilidad y desinflama.', tag: 'Articulaciones' },
    { nombre: 'Sistema Endocrino', desc: 'Equilibra las hormonas, regula el metabolismo y estabiliza el estado de ánimo.', tag: 'Hormonas' },
    { nombre: 'Piel & Antienvejecimiento', desc: 'Antioxidantes que retrasan el envejecimiento celular y mejoran elasticidad.', tag: 'Longevidad' }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      {/* Header */}
      <div className="text-center space-y-4 max-w-3xl mx-auto mb-12">
        <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest bg-[#1E0F0B] text-gold-400 border border-gold-500/30 shadow-sm">
          <Coffee className="w-3.5 h-3.5 text-gold-400 animate-pulse" /> {language === 'es' ? 'Sabiduría y Salud Natural' : 'Wisdom & Natural Health'}
        </span>
        <h2 className="font-serif text-3xl sm:text-5xl text-white font-light tracking-wide">
          {language === 'es' ? (
            <>Guía de Bienestar <span className="font-semibold text-gold-400 italic">Gano Excel</span></>
          ) : (
            <>Gano Excel <span className="font-semibold text-gold-400 italic">Wellness Guide</span></>
          )}
        </h2>
        <p className="text-xs sm:text-sm text-white/70 leading-relaxed max-w-xl mx-auto">
          {uiTranslations[language].bienestar_desc}
        </p>
      </div>

      {/* Interactive Tabs Header with layoutId animation */}
      <div className="bg-[#180E0A]/90 backdrop-blur-md border border-gold-500/30 rounded-3xl p-2 max-w-3xl mx-auto mb-10 shadow-xl flex items-center justify-between gap-1 relative overflow-x-auto">
        {[
          { id: 'folleto', label: uiTranslations[language].folleto },
          { id: 'anatomia', label: language === 'es' ? 'Mapa Anatómico' : 'Anatomy Map' },
          { id: 'beneficios', label: uiTranslations[language].beneficios },
          { id: 'verdades', label: uiTranslations[language].verdades }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveGuideTab(tab.id)}
            className={`relative flex-1 py-3 px-3 sm:px-4 rounded-2xl text-[11px] sm:text-xs font-bold uppercase tracking-wider transition-all duration-300 z-10 cursor-pointer whitespace-nowrap text-center ${
              activeGuideTab === tab.id ? 'text-black font-extrabold' : 'text-zinc-400 hover:text-white'
            }`}
          >
            {activeGuideTab === tab.id && (
              <motion.div
                layoutId="activeGuideTabPill"
                className="absolute inset-0 bg-gradient-to-r from-gold-500 via-gold-400 to-gold-600 rounded-2xl shadow-lg -z-10"
                transition={{ type: 'spring', stiffness: 350, damping: 30 }}
              />
            )}
            {tab.label}
          </button>
        ))}
      </div>

      {/* Voice Player Bar */}
      <div className="flex justify-center mb-8">
        <button
          onClick={handleSpeak}
          className={`inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 shadow-md cursor-pointer ${
            isSpeaking
              ? 'bg-red-500/20 text-red-400 border border-red-500/40 animate-pulse'
              : 'bg-[#180E0A] text-gold-400 border border-gold-500/40 hover:bg-gold-500/10'
          }`}
        >
          {isSpeaking ? (
            <>
              <VolumeX className="w-4 h-4" /> {language === 'es' ? 'Detener Voz' : 'Stop Audio'}
            </>
          ) : (
            <>
              <Volume2 className="w-4 h-4" /> {language === 'es' ? 'Escuchar Guía con Voz IA' : 'Listen with AI Voice'}
            </>
          )}
        </button>
      </div>

      {/* Tab Panels */}
      <AnimatePresence mode="wait">
        {activeGuideTab === 'folleto' && (
          <motion.div
            key="folleto"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto"
          >
            <Spotlight3DCard className="p-8 space-y-4">
              <span className="text-[10px] font-extrabold text-gold-400 uppercase tracking-widest bg-gold-500/10 px-3 py-1 rounded-full border border-gold-500/20">
                Pilar I · Naturaleza Pura
              </span>
              <h3 className="font-serif text-2xl text-white font-bold">{uiTranslations[language].cultivo_titulo}</h3>
              <p className="text-xs sm:text-sm text-white/80 leading-relaxed font-light">
                {uiTranslations[language].cultivo_p1}
              </p>
            </Spotlight3DCard>

            <Spotlight3DCard className="p-8 space-y-4">
              <span className="text-[10px] font-extrabold text-gold-400 uppercase tracking-widest bg-gold-500/10 px-3 py-1 rounded-full border border-gold-500/20">
                Pilar II · Biotecnología
              </span>
              <h3 className="font-serif text-2xl text-white font-bold">{uiTranslations[language].extraccion_titulo}</h3>
              <p className="text-xs sm:text-sm text-white/80 leading-relaxed font-light">
                {uiTranslations[language].cultivo_p2}
              </p>
            </Spotlight3DCard>
          </motion.div>
        )}

        {/* MAPA ANATÓMICO (INFOGRAFÍA INTERACTIVA) */}
        {activeGuideTab === 'anatomia' && (
          <motion.div
            key="anatomia"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4 }}
            className="space-y-10 max-w-6xl mx-auto"
          >
            {/* Split Hero: Preview Card + Biological Route */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              {/* Infographic Preview Card (5 cols) */}
              <div className="lg:col-span-5 flex flex-col">
                <div className="relative group rounded-3xl overflow-hidden border border-gold-500/40 bg-gradient-to-b from-[#180E0A] to-[#0A0503] p-4 shadow-[0_20px_60px_rgba(0,0,0,0.8)] flex-1 flex flex-col justify-between">
                  <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-black flex items-center justify-center">
                    <img
                      src="./Imagenes/Ilustracion.png"
                      alt="Mapa Anatómico Ganoderma Lucidum"
                      className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent flex flex-col justify-end p-5 pointer-events-none">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider bg-gold-500/20 text-gold-300 border border-gold-500/40 w-fit mb-2 backdrop-blur-md pointer-events-auto">
                        ✦ Infografía Oficial 1200 DPI
                      </span>
                      <h3 className="font-serif text-lg sm:text-xl font-bold text-white leading-snug">
                        El Poder de la Naturaleza en tu Taza
                      </h3>
                      <p className="text-xs text-white/75 mt-1">
                        Toca para explorar cada sistema y beneficio en ultra alta definición con zoom interactivo.
                      </p>
                    </div>

                    {/* Hover Magnifying Button */}
                    <button
                      type="button"
                      onClick={() => setIsInfografiaOpen(true)}
                      className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 cursor-pointer z-10"
                      aria-label="Abrir infografía en pantalla completa"
                    >
                      <div className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-gold-500 to-gold-400 text-black font-extrabold text-xs tracking-wider uppercase shadow-[0_0_25px_rgba(212,163,66,0.8)] transform scale-95 group-hover:scale-100 transition-transform">
                        <Maximize2 className="w-4 h-4" />
                        Explorar Infografía
                      </div>
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => setIsInfografiaOpen(true)}
                    className="w-full mt-4 py-3.5 px-4 rounded-xl bg-gradient-to-r from-gold-500 via-gold-400 to-gold-600 text-black font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2 hover:brightness-110 shadow-lg cursor-pointer transition-all"
                  >
                    <Search className="w-4 h-4" />
                    {language === 'es' ? 'Ver Infografía Médica en Pantalla Completa' : 'View Full-Screen Medical Infographic'}
                  </button>
                </div>
              </div>

              {/* Biological Absorption Route & Summary (7 cols) */}
              <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
                <Spotlight3DCard className="p-7 space-y-4">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="text-[11px] font-black uppercase tracking-widest text-gold-400">
                      Ruta de Acción Biológica en tu Cuerpo
                    </span>
                  </div>
                  <h4 className="font-serif text-xl sm:text-2xl font-bold text-white">
                    ¿Cómo actúa el Ganoderma Lucidum desde la primera toma?
                  </h4>
                  <p className="text-xs sm:text-sm text-white/80 leading-relaxed font-light">
                    A diferencia de otros suplementos, el extracto soluble 100% orgánico patentado de Gano Excel sigue una ruta de tres etapas fisiológicas de absorción profunda:
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                    <div className="p-3.5 rounded-2xl bg-black/40 border border-white/10 space-y-1">
                      <span className="text-[10px] font-black text-gold-400 uppercase tracking-wider block">Paso 1</span>
                      <p className="text-xs font-bold text-white">Absorción Intestinal</p>
                      <p className="text-[11px] text-white/60 leading-snug">Se absorbe suavemente protegiendo la mucosa gástrica.</p>
                    </div>
                    <div className="p-3.5 rounded-2xl bg-black/40 border border-white/10 space-y-1">
                      <span className="text-[10px] font-black text-gold-400 uppercase tracking-wider block">Paso 2</span>
                      <p className="text-xs font-bold text-white">Distribución Sanguínea</p>
                      <p className="text-[11px] text-white/60 leading-snug">Los 400+ bioactivos viajan por el torrente oxigenando el cuerpo.</p>
                    </div>
                    <div className="p-3.5 rounded-2xl bg-black/40 border border-white/10 space-y-1">
                      <span className="text-[10px] font-black text-gold-400 uppercase tracking-wider block">Paso 3</span>
                      <p className="text-xs font-bold text-white">Regeneración Celular</p>
                      <p className="text-[11px] text-white/60 leading-snug">Elimina toxinas, reduce inflamación y equilibra los 10 sistemas.</p>
                    </div>
                  </div>
                </Spotlight3DCard>

                {/* 4 Pillars of Gano Excel */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div className="p-3.5 rounded-2xl bg-[#140B07] border border-gold-500/25 text-center space-y-1">
                    <span className="text-base">🌿</span>
                    <p className="text-[11px] font-bold text-white">100% Natural</p>
                    <p className="text-[10px] text-zinc-400">Extracto puro soluble</p>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-[#140B07] border border-gold-500/25 text-center space-y-1">
                    <span className="text-base">🛡️</span>
                    <p className="text-[11px] font-bold text-white">Cero Químicos</p>
                    <p className="text-[10px] text-zinc-400">Sin aditivos agresivos</p>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-[#140B07] border border-gold-500/25 text-center space-y-1">
                    <span className="text-base">💎</span>
                    <p className="text-[11px] font-bold text-white">Inversión Vital</p>
                    <p className="text-[10px] text-zinc-400">Salud para tu futuro</p>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-[#140B07] border border-gold-500/25 text-center space-y-1">
                    <span className="text-base">⚡</span>
                    <p className="text-[11px] font-bold text-white">Energía Real</p>
                    <p className="text-[10px] text-zinc-400">Sin bajones ni fatiga</p>
                  </div>
                </div>
              </div>
            </div>

            {/* 10 Vital Systems Grid */}
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-serif text-xl sm:text-2xl font-bold text-white">
                    Los 10 Sistemas que Ayuda y Fortalece
                  </h4>
                  <p className="text-xs sm:text-sm text-zinc-400">
                    Desglose clínico extraído de la infografía oficial para lectura rápida y accesible:
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
                {sistemasAnatomicos.map((sys, idx) => (
                  <Spotlight3DCard key={idx} className="p-4 space-y-2 flex flex-col justify-between">
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between">
                        <span className="text-[9px] font-mono font-bold text-gold-400 bg-gold-500/10 px-2 py-0.5 rounded border border-gold-500/25">
                          {sys.tag}
                        </span>
                        <span className="text-[10px] text-zinc-500 font-bold">#{idx + 1}</span>
                      </div>
                      <h5 className="font-serif text-sm font-bold text-white leading-tight">{sys.nombre}</h5>
                      <p className="text-[11px] text-white/75 leading-relaxed font-light">{sys.desc}</p>
                    </div>
                  </Spotlight3DCard>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {activeGuideTab === 'beneficios' && (
          <motion.div
            key="beneficios"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto"
          >
            {benefitsList.map((b, idx) => (
              <Spotlight3DCard key={idx} className="p-6 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-extrabold text-gold-400 bg-gold-500/15 px-2.5 py-0.5 rounded-full border border-gold-500/30">
                    BENEFICIO #{idx + 1}
                  </span>
                  <CheckCircle className="w-4 h-4 text-emerald-400" />
                </div>
                <h4 className="font-serif text-base font-bold text-white">{b.title}</h4>
                <p className="text-xs text-white/75 leading-relaxed font-light">{b.desc}</p>
              </Spotlight3DCard>
            ))}
          </motion.div>
        )}

        {activeGuideTab === 'verdades' && (
          <motion.div
            key="verdades"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4 }}
            className="space-y-4 max-w-3xl mx-auto"
          >
            {[
              '1. El Hongo Adaptógeno Inteligente: Escanea y regula las funciones corporales donde más se necesita.',
              '2. 6 Variedades Combinadas: Gano Excel unificó la potencia de los 6 hongos Reishi más efectivos en una sola cepa.',
              '3. Extracto 100% Soluble: Se disuelve de forma homogénea en agua caliente o fría para máxima absorción.',
              '4. 200+ Fitonutrientes y 154 Antioxidantes: La concentración orgánica más alta probada científicamente.',
              '5. Aprobación y Presencia Global: Presente en más de 70 países con certificaciones internacionales de calidad.'
            ].map((truth, idx) => (
              <Spotlight3DCard key={idx} className="p-6 flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#1E0F0B] text-gold-400 font-serif font-bold text-base flex items-center justify-center shrink-0 border border-gold-500/30">
                  {idx + 1}
                </div>
                <p className="text-xs sm:text-sm font-medium text-white/85 leading-relaxed pt-1">{truth}</p>
              </Spotlight3DCard>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Modal Infografía Interactiva */}
      <InfografiaModal
        isOpen={isInfografiaOpen}
        onClose={() => setIsInfografiaOpen(false)}
        imageSrc="./Imagenes/Ilustracion.png"
      />
    </div>
  );
};

export default GuiaBienestarInteractive;
