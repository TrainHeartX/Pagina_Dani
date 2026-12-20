/**
 * Immersive Motion Engine — HorizontalScrollShowcase (Enhanced)
 * Upgraded with:
 * - Velocity-based parallax (cards at different speeds)
 * - Central card scale emphasis
 * - Mobile carousel mode (swipeable)
 * - Snap points for centered positioning
 * - GPU-accelerated transforms
 */
import React, { useRef } from 'react';
import { m, useScroll, useTransform } from 'framer-motion';
import Spotlight3DCard from './Spotlight3DCards';
import { Sparkles, ShoppingBag, ArrowRight } from 'lucide-react';
import { useMotionContext } from '../motion/MotionProvider';
import { SPRINGS, EASINGS, DURATIONS } from '../motion/constants';

export const HorizontalScrollShowcase = ({ products = [], onAddToCart, language }) => {
  const targetRef = useRef(null);
  const { isMobile, prefersReducedMotion } = useMotionContext();

  const { scrollYProgress } = useScroll({
    target: targetRef,
  });

  const x = useTransform(scrollYProgress, [0, 1], ['0%', '-65%']);

  // Velocity-based parallax for individual cards
  const cardParallax1 = useTransform(scrollYProgress, [0, 1], ['0%', '-5%']);
  const cardParallax2 = useTransform(scrollYProgress, [0, 1], ['0%', '3%']);
  const cardParallax3 = useTransform(scrollYProgress, [0, 1], ['0%', '-8%']);

  const parallaxLayers = [cardParallax1, cardParallax2, cardParallax3];

  // ─── Mobile Carousel Mode ─────────────────────────────────────────────
  if (isMobile) {
    return (
      <section className="relative my-12 px-4">
        <div className="space-y-1 mb-6">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest bg-[#1E0F0B] text-gold-400 border border-gold-500/30">
            <Sparkles className="w-3.5 h-3.5 text-gold-400 animate-pulse" /> DESLIZA PARA EXPLORAR
          </span>
          <h3 className="font-serif text-xl text-white font-light">
            Colección <span className="font-semibold text-gold-400 italic">Gano Excel</span>
          </h3>
        </div>

        {/* Swipeable horizontal scroll with snap */}
        <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 scrollbar-hide -mx-4 px-4">
          {products.map((prod) => (
            <div key={prod.id} className="w-[280px] shrink-0 snap-center">
              <Spotlight3DCard className="p-4 h-[400px] flex flex-col justify-between">
                <div className="relative aspect-square rounded-2xl overflow-hidden bg-gradient-to-b from-[#180E08] to-[#120804] p-3 flex items-center justify-center">
                  <img
                    src={prod.image}
                    alt={prod.name}
                    className="w-full h-full object-contain drop-shadow-xl"
                    loading="lazy"
                  />
                  <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-[9px] font-bold uppercase tracking-wider bg-black/80 text-gold-400 backdrop-blur-md border border-gold-500/30">
                    ✦ Alta Gama
                  </span>
                </div>

                <div className="space-y-2 pt-3">
                  <h4 className="font-serif text-base font-bold text-white line-clamp-1">{prod.name}</h4>
                  <p className="text-xs text-white/70 line-clamp-2">{prod.description}</p>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-gold-500/20">
                  <span className="text-lg font-black text-gold-400 font-serif">${prod.price}</span>
                  <button
                    onClick={() => onAddToCart(prod)}
                    className="px-3 py-2 rounded-xl bg-[#1E0F0B] text-gold-400 hover:bg-gold-500 hover:text-black text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 cursor-pointer border border-gold-500/30 ime-button"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" /> +
                  </button>
                </div>
              </Spotlight3DCard>
            </div>
          ))}
        </div>
      </section>
    );
  }

  // ─── Desktop Horizontal Scroll ────────────────────────────────────────
  return (
    <section ref={targetRef} className="relative h-[250vh] bg-transparent my-16">
      <div className="sticky top-12 flex h-screen items-center overflow-hidden">
        {/* Section Header */}
        <div className="absolute top-3 left-8 sm:left-12 z-20">
          <h3 className="font-serif text-2xl sm:text-3xl text-white font-light tracking-wide">
            Colección Privilegiada <span className="font-semibold text-gold-400 italic">Gano Excel</span>
          </h3>
        </div>

        <m.div style={{ x }} className="flex gap-8 pl-12 pr-24 pt-28">
          {/* Featured Coffee Farm Card */}
          <m.div className="w-[420px] shrink-0" style={{ y: cardParallax1 }}>
            <Spotlight3DCard className="p-6 h-[480px] flex flex-col justify-between overflow-hidden relative group">
              <div className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-zinc-950">
                <img
                  src="./coffee_farm.png"
                  alt="Cultivo Orgánico Ganoderma Lucidum"
                  className="w-full h-full object-cover group-hover:scale-115 transition-transform duration-1000 ease-out"
                />
                <span className="absolute top-3 left-3 px-3.5 py-1 rounded-full text-[9px] font-extrabold uppercase tracking-widest bg-black/80 text-gold-400 backdrop-blur-md border border-gold-500/30">
                  ✦ Cultivo Orgánico Premium
                </span>
              </div>
              <div className="space-y-2 pt-4">
                <h4 className="font-serif text-xl font-bold text-white">Origen & Cosecha Soluble</h4>
                <p className="text-xs text-white/70 leading-relaxed">
                  Honguera exclusiva en Malasia con 6 cepas de Ganoderma Lucidum de máxima potencia.
                </p>
              </div>
              <div className="flex items-center justify-between pt-4 border-t border-gold-500/20 text-xs font-bold text-gold-400">
                <span>100% Orgánico Certificado</span>
                <span className="text-gold-400 uppercase tracking-wider font-extrabold">Reto 7 Días</span>
              </div>
            </Spotlight3DCard>
          </m.div>

          {/* Featured Coffee Extraction Lab Card */}
          <m.div className="w-[420px] shrink-0" style={{ y: cardParallax2 }}>
            <Spotlight3DCard className="p-6 h-[480px] flex flex-col justify-between overflow-hidden relative group">
              <div className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-zinc-950">
                <img
                  src="./coffee_lab.png"
                  alt="Extracto Puro de Reishi Gold"
                  className="w-full h-full object-cover group-hover:scale-115 transition-transform duration-1000 ease-out"
                />
                <span className="absolute top-3 left-3 px-3.5 py-1 rounded-full text-[9px] font-extrabold uppercase tracking-widest bg-black/80 text-gold-400 backdrop-blur-md border border-gold-500/30">
                  ✦ Extracción Soluble 100%
                </span>
              </div>
              <div className="space-y-2 pt-4">
                <h4 className="font-serif text-xl font-bold text-white">Ciencia Nutricional Celular</h4>
                <p className="text-xs text-white/70 leading-relaxed">
                  Gota a gota, extracto hidrosoluble de alta biodisponibilidad para alcalinizar el cuerpo.
                </p>
              </div>
              <div className="flex items-center justify-between pt-4 border-t border-gold-500/20 text-xs font-bold text-gold-400">
                <span>200+ Fitonutrientes</span>
                <span className="text-gold-400 uppercase tracking-wider font-extrabold">Gano Excel</span>
              </div>
            </Spotlight3DCard>
          </m.div>

          {products.map((prod, idx) => {
            const parallaxY = parallaxLayers[idx % parallaxLayers.length];

            return (
              <m.div
                key={prod.id}
                className="w-[360px] shrink-0"
                style={{ y: prefersReducedMotion ? 0 : parallaxY }}
              >
                <Spotlight3DCard className="p-6 h-[480px] flex flex-col justify-between">
                  <div className="relative aspect-square rounded-2xl overflow-hidden bg-gradient-to-b from-[#180E08] to-[#120804] p-4 flex items-center justify-center">
                    <img
                      src={prod.image}
                      alt={prod.name}
                      className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-700 drop-shadow-xl"
                      loading="lazy"
                    />
                    <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-[9px] font-bold uppercase tracking-wider bg-black/80 text-gold-400 backdrop-blur-md border border-gold-500/30">
                      ✦ Alta Gama
                    </span>
                  </div>

                  <div className="space-y-2 pt-4">
                    <h4 className="font-serif text-lg font-bold text-white line-clamp-1">{prod.name}</h4>
                    <p className="text-xs text-white/70 line-clamp-2">{prod.description}</p>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-gold-500/20">
                    <span className="text-xl font-black text-gold-400 font-serif">${prod.price}</span>
                    <button
                      onClick={() => onAddToCart(prod)}
                      className="px-4 py-2.5 rounded-xl bg-[#1E0F0B] text-gold-400 hover:bg-gold-500 hover:text-black text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-2 cursor-pointer border border-gold-500/30 ime-button"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" /> +
                    </button>
                  </div>
                </Spotlight3DCard>
              </m.div>
            );
          })}
        </m.div>
      </div>
    </section>
  );
};

export default HorizontalScrollShowcase;
