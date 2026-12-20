import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Crown, Sparkles, X, Gift } from 'lucide-react';

export const PromoBannerCountdown = ({ isPromoBannerOpen, setIsPromoBannerOpen, promotionsList = [] }) => {
  const [timeLeft, setTimeLeft] = useState({ hours: 14, minutes: 32, seconds: 45 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: 59, seconds: 59 };
        if (prev.hours > 0) return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <AnimatePresence>
      {isPromoBannerOpen && (
        <div className="fixed inset-0 z-[65] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.9 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsPromoBannerOpen(false)}
            className="absolute inset-0 bg-[#1E0F0B]/90 backdrop-blur-xl cursor-pointer"
          />

          <motion.div
            initial={{ scale: 0.85, opacity: 0, y: 30 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.85, opacity: 0, y: 30 }}
            className="relative max-w-lg w-full bg-gradient-to-br from-[#2A1712] via-[#1E0F0B] to-[#2A1712] border-2 border-gold-500/40 rounded-3xl p-8 shadow-2xl text-white space-y-6 z-10 overflow-hidden"
          >
            {/* Top Glow & Badge */}
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div className="flex items-center gap-2">
                <Crown className="w-5 h-5 text-gold-400 animate-bounce" />
                <span className="font-serif text-lg font-bold text-gold-400">Invitación Especial Reservada</span>
              </div>
              <button
                onClick={() => setIsPromoBannerOpen(false)}
                className="p-1 text-zinc-400 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Countdown Flip Clock Display */}
            <div className="space-y-2 text-center">
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-gold-400">
                ⌛ La Oferta Expirará En:
              </span>
              <div className="flex justify-center items-center gap-3 pt-2">
                {[
                  { label: 'HORAS', val: timeLeft.hours },
                  { label: 'MINUTOS', val: timeLeft.minutes },
                  { label: 'SEGUNDOS', val: timeLeft.seconds }
                ].map((unit, idx) => (
                  <div key={idx} className="flex flex-col items-center">
                    <div className="w-14 h-14 rounded-2xl bg-[#1E0F0B] border border-gold-500/30 flex items-center justify-center font-mono font-black text-2xl text-gold-300 shadow-inner">
                      {String(unit.val).padStart(2, '0')}
                    </div>
                    <span className="text-[9px] font-bold text-zinc-400 mt-1">{unit.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Promo Offers List */}
            <div className="space-y-3 py-2">
              <p className="text-xs text-zinc-300 leading-relaxed text-center">
                Has recibido acceso preferencial en nuestro selecto catálogo de café y té saludable.
              </p>

              {promotionsList.map((promo, idx) => (
                <div key={promo.id || idx} className="p-4 bg-black/60 border border-gold-500/20 rounded-2xl flex items-center justify-between">
                  <div className="space-y-1">
                    <p className="text-[10px] uppercase text-gold-400 font-bold">Producto Seleccionado</p>
                    <p className="text-sm font-bold text-white font-serif">{promo.productName}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-zinc-400">Precio Privilegiado</p>
                    <p className="text-xl font-black text-gold-300">${promo.discountValue}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col gap-2 pt-2">
              <button
                onClick={() => setIsPromoBannerOpen(false)}
                className="w-full py-4 bg-gradient-to-r from-gold-500 to-gold-400 hover:from-gold-400 hover:to-gold-300 text-luxury-black font-bold rounded-2xl text-xs uppercase tracking-wider transition-all shadow-xl shadow-gold-500/20 cursor-pointer flex items-center justify-center gap-2"
              >
                <Gift className="w-4 h-4" /> Aprovechar Oferta Especial
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default PromoBannerCountdown;
