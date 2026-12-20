/**
 * AwwwardsChapterDivider — Monumental Editorial Chapter Header between Acts
 * Features giant outlined Roman numerals, timecode telemetry, and accent aura.
 */
import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { CINEMA_ACTS } from './chaptersConfig';

export default function AwwwardsChapterDivider({ actId, language = 'es' }) {
  const act = CINEMA_ACTS.find((a) => a.id === actId) || CINEMA_ACTS[0];
  const copy = act[language] || act.es;

  return (
    <div className="relative w-full py-16 sm:py-24 px-6 overflow-hidden border-t border-b border-[#D4A342]/15 bg-gradient-to-b from-[#040201] via-[#0B0503] to-[#050301]">
      {/* Ambient Radial Aura */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[300px] rounded-full blur-3xl pointer-events-none opacity-25"
        style={{ background: act.accent }}
      />

      {/* Giant Outlined Roman Numeral Watermark */}
      <div
        aria-hidden="true"
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden"
      >
        <span
          className="font-serif font-black tracking-tighter leading-none"
          style={{
            fontSize: 'clamp(6rem, 22vw, 18rem)',
            color: 'transparent',
            WebkitTextStroke: `1px ${act.accent}22`,
          }}
        >
          {act.roman}
        </span>
      </div>

      {/* Foreground Editorial Content */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 max-w-4xl mx-auto text-center space-y-4"
      >
        <div className="inline-flex items-center gap-2.5 px-4 py-1 rounded-full bg-black/70 border border-[#D4A342]/35 backdrop-blur-md">
          <Sparkles className="w-3.5 h-3.5" style={{ color: act.accent }} />
          <span
            className="font-mono text-[10px] font-black uppercase tracking-[0.3em]"
            style={{ color: act.accent }}
          >
            {act.roman} // {copy.badge} · {act.timecode}
          </span>
        </div>

        <h2
          className="font-serif font-black text-white tracking-tight leading-none"
          style={{ fontSize: 'clamp(2rem, 5vw, 4rem)' }}
        >
          {copy.title}
        </h2>

        <p className="text-xs sm:text-sm md:text-base text-[#C5A880] max-w-2xl mx-auto font-light leading-relaxed">
          {copy.description}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
          {copy.metrics.map((m, idx) => (
            <span
              key={idx}
              className="px-3 py-1 rounded-xl bg-white/[0.03] border border-white/10 font-mono text-[10px] font-bold uppercase tracking-wider text-[#F0D080]"
            >
              ✦ {m}
            </span>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
