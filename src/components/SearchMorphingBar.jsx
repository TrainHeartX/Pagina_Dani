import React from 'react';
import { motion } from 'framer-motion';
import { Search, Sparkles, Coffee, Users, Package } from 'lucide-react';

export const SearchMorphingBar = ({
  searchQuery,
  setSearchQuery,
  selectedCategory,
  setSelectedCategory,
  selectedSeller,
  setSelectedSeller,
  uiTranslations,
  language
}) => {
  const categories = [
    { id: 'all', label: uiTranslations[language].todas, icon: Sparkles },
    { id: 'bebida', label: uiTranslations[language].cafeyte, icon: Coffee },
    { id: 'oportunidad', label: uiTranslations[language].oportunidad, icon: Users }
  ];

  return (
    <div className="space-y-6 max-w-4xl mx-auto mb-10">
      {/* Search Input with Animated Glow Focus Ring */}
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gold-400/90" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder={uiTranslations[language].buscar_placeholder}
          className="w-full pl-12 pr-4 py-4 rounded-2xl bg-[#180E0A]/85 backdrop-blur-xl border border-gold-500/30 text-sm text-white placeholder-zinc-400 focus:outline-none focus:border-gold-400 focus:ring-4 focus:ring-gold-500/20 shadow-[0_10px_35px_rgba(0,0,0,0.6)] transition-all duration-300"
        />
      </div>

      {/* Category Pills with Morphing Layout Animation */}
      <div className="flex flex-wrap items-center justify-center gap-3">
        {categories.map((cat) => {
          const Icon = cat.icon;
          const isActive = selectedCategory === cat.id;

          return (
            <button
              key={cat.id}
              onClick={() => {
                setSelectedCategory(cat.id);
                if (cat.id === 'bebida') setSelectedSeller('gano');
                else if (cat.id === 'all') setSelectedSeller('all');
              }}
              className={`relative px-6 py-3 rounded-full text-xs font-black uppercase tracking-wider transition-all duration-300 flex items-center gap-2.5 cursor-pointer backdrop-blur-md shadow-lg ${
                isActive
                  ? 'text-[#1E0F0B] shadow-[0_0_25px_rgba(212,163,66,0.4)]'
                  : 'text-zinc-300 hover:text-white bg-[#1A0E0A]/75 border border-gold-500/20 hover:border-gold-400/60 hover:bg-[#26150F]/90'
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="activeCategoryPill"
                  className="absolute inset-0 bg-gradient-to-r from-gold-400 via-[#D4A342] to-gold-500 rounded-full border border-gold-300/60 -z-10"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
              <Icon className={`w-4 h-4 ${isActive ? 'text-[#1E0F0B]' : 'text-gold-400'}`} />
              <span>{cat.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default SearchMorphingBar;
