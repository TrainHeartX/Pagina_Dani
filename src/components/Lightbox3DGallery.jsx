import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sparkles } from 'lucide-react';

export const Lightbox3DGallery = ({ activeLightboxImage, setActiveLightboxImage }) => {
  return (
    <AnimatePresence>
      {activeLightboxImage && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.95 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveLightboxImage(null)}
            className="absolute inset-0 bg-[#1E0F0B]/95 backdrop-blur-2xl cursor-pointer"
          />

          <motion.div
            initial={{ scale: 0.8, opacity: 0, rotateX: 15 }}
            animate={{ scale: 1, opacity: 1, rotateX: 0 }}
            exit={{ scale: 0.8, opacity: 0, rotateX: -15 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            className="relative max-w-4xl w-full flex flex-col items-center gap-4 z-10 [perspective:1000px]"
          >
            <button
              onClick={() => setActiveLightboxImage(null)}
              className="absolute -top-12 right-0 p-2.5 rounded-full border border-gold-500/40 bg-[#1E0F0B] text-gold-400 hover:bg-gold-500 hover:text-luxury-black transition-all cursor-pointer shadow-xl"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative rounded-3xl overflow-hidden border-2 border-gold-500/30 shadow-[0_25px_60px_rgba(0,0,0,0.8)] max-h-[75vh]">
              <img
                src={activeLightboxImage.img}
                alt={activeLightboxImage.desc}
                className="max-h-[75vh] w-auto object-contain rounded-3xl select-none"
              />
            </div>

            <div className="bg-white/95 backdrop-blur-xl border border-zinc-200/80 px-6 py-3.5 rounded-2xl max-w-xl text-center shadow-2xl flex items-center gap-3">
              <Sparkles className="w-4 h-4 text-gano-red shrink-0" />
              <p className="text-xs text-[#1E0F0B] font-bold tracking-wide leading-relaxed">
                {activeLightboxImage.desc}
              </p>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default Lightbox3DGallery;
