import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

// Official WhatsApp Vector Icon
export const WhatsAppIcon = ({ className = "w-5 h-5", ...props }) => (
  <svg
    viewBox="0 0 24 24"
    width="24"
    height="24"
    fill="currentColor"
    className={className}
    {...props}
  >
    <path d="M12.012 2c-5.506 0-9.989 4.478-9.99 9.984 0 1.76.459 3.474 1.333 4.988l-1.417 5.176 5.297-1.389c1.458.796 3.104 1.215 4.774 1.216h.004c5.505 0 9.988-4.478 9.989-9.985 0-2.668-1.039-5.176-2.926-7.061a9.925 9.925 0 0 0-7.063-2.929zm5.71 14.15c-.235.662-1.365 1.267-1.89 1.344-.492.072-1.127.103-1.815-.117-.416-.134-.951-.309-1.636-.605-2.883-1.248-4.757-4.175-4.901-4.368-.144-.193-1.168-1.556-1.168-2.967 0-1.411.737-2.106 1.002-2.394.265-.288.578-.36.77-.36.193 0 .385.002.553.01.18.008.421-.068.66.505.241.577.818 1.996.89 2.14.072.144.12.312.024.504-.096.192-.144.312-.288.48-.144.168-.303.376-.433.505-.144.144-.294.301-.126.589.168.288.747 1.233 1.603 1.996 1.101.982 2.03 1.286 2.318 1.43.288.144.456.12.624-.072.168-.192.72-.84.912-1.128.192-.288.384-.24.648-.144.264.096 1.68.792 1.968.936.288.144.48.216.552.336.072.12.072.696-.163 1.358z"/>
  </svg>
);

export const WhatsAppFloatingPulse = ({ language }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-[60] flex flex-col items-end">
      {/* Popover Preview Card */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            className="mb-4 w-72 sm:w-80 rounded-3xl bg-[#1E0F0B]/95 backdrop-blur-2xl border border-gold-500/40 p-6 shadow-2xl text-white space-y-4"
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-emerald-400">En Línea — EE. UU.</span>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1 text-zinc-400 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-2">
              <h4 className="font-serif text-base font-bold text-gold-400">Anderson Ballen</h4>
              <p className="text-[11px] text-zinc-300 leading-relaxed">
                {language === 'es'
                  ? '¿Tienes preguntas sobre el Reto de 7 Días o la oportunidad de negocio en EE. UU.? Escríbeme directamente por WhatsApp.'
                  : 'Have questions about the 7-Day Challenge or the USA business opportunity? Message me directly on WhatsApp.'}
              </p>
            </div>

            <a
              href="https://wa.me/19093298849"
              target="_blank"
              rel="noreferrer"
              className="w-full py-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-[0_0_20px_rgba(16,185,129,0.4)] cursor-pointer"
            >
              <WhatsAppIcon className="w-4 h-4 fill-current" /> {language === 'es' ? 'Abrir Chat de WhatsApp' : 'Open WhatsApp Chat'}
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Radar Button */}
      <div className="relative flex items-center justify-center">
        {/* Concentric Aura Pulse Ring */}
        <span className="absolute inset-0 rounded-full bg-emerald-500/30 animate-ping" style={{ animationDuration: '2.5s' }} />
        <span className="absolute -inset-2 rounded-full bg-emerald-500/15 animate-pulse" />

        <motion.button
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.92 }}
          onClick={() => setIsOpen(!isOpen)}
          className="relative w-14 h-14 rounded-full bg-gradient-to-tr from-emerald-600 via-emerald-500 to-emerald-400 text-white shadow-[0_10px_30px_rgba(16,185,129,0.5)] flex items-center justify-center border-2 border-white/30 cursor-pointer"
        >
          {isOpen ? <X className="w-6 h-6" /> : <WhatsAppIcon className="w-7 h-7 fill-current" />}
        </motion.button>
      </div>
    </div>
  );
};

export default WhatsAppFloatingPulse;
