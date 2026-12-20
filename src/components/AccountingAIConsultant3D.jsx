import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Bot, Sparkles, DollarSign, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import Spotlight3DCard from './Spotlight3DCards';

export const AccountingAIConsultant3D = ({
  accountingTransactions = [],
  financialAnalysis,
  isAnalyzingFinances,
  handleAnalyzeFinances
}) => {
  const totalIngresos = accountingTransactions
    .filter((t) => t.type === 'Ingreso')
    .reduce((acc, curr) => acc + (parseFloat(curr.amount) || 0), 0);

  const totalEgresos = accountingTransactions
    .filter((t) => t.type === 'Egreso')
    .reduce((acc, curr) => acc + (parseFloat(curr.amount) || 0), 0);

  const balance = totalIngresos - totalEgresos;

  return (
    <div className="space-y-8">
      {/* 3D Financial Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Spotlight3DCard className="p-6 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-600">Ingresos Totales (USD)</span>
            <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-600">
              <ArrowUpRight className="w-5 h-5" />
            </div>
          </div>
          <p className="text-3xl font-black text-emerald-600 font-serif">
            ${totalIngresos.toLocaleString('en-US')}
          </p>
          <p className="text-[10px] text-zinc-500">Ventas de productos & afiliaciones EE. UU.</p>
        </Spotlight3DCard>

        <Spotlight3DCard className="p-6 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-wider text-rose-600">Egresos Totales (USD)</span>
            <div className="p-2 rounded-xl bg-rose-500/10 text-rose-600">
              <ArrowDownRight className="w-5 h-5" />
            </div>
          </div>
          <p className="text-3xl font-black text-rose-600 font-serif">
            ${totalEgresos.toLocaleString('en-US')}
          </p>
          <p className="text-[10px] text-zinc-500">Logística, envíos e insumos</p>
        </Spotlight3DCard>

        <Spotlight3DCard className="p-6 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-wider text-gold-600">Balance Neto (USD)</span>
            <div className="p-2 rounded-xl bg-gold-500/10 text-gold-600">
              <DollarSign className="w-5 h-5" />
            </div>
          </div>
          <p className="text-3xl font-black text-luxury-black font-serif">
            ${balance.toLocaleString('en-US')}
          </p>
          <p className="text-[10px] text-zinc-500">Rentabilidad operativa real</p>
        </Spotlight3DCard>
      </div>

      {/* 3D Animated Bar Chart Visualizer */}
      <Spotlight3DCard className="p-8 space-y-6">
        <div className="flex items-center justify-between border-b border-zinc-100 pb-4">
          <div className="space-y-1">
            <h3 className="font-serif text-lg font-bold text-luxury-black flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-gano-red" /> Rendimiento Financiero 3D
            </h3>
            <p className="text-xs text-zinc-500">Comparativa gráfica de ingresos vs egresos en USD.</p>
          </div>
          <span className="px-3 py-1 rounded-full text-[10px] font-bold uppercase bg-gano-brown/10 text-gano-brown">
            Auditoría en Tiempo Real
          </span>
        </div>

        <div className="h-48 flex items-end justify-center gap-12 pt-6">
          {/* Ingresos Bar */}
          <div className="flex flex-col items-center gap-2">
            <span className="text-xs font-bold text-emerald-600">${totalIngresos}</span>
            <motion.div
              initial={{ height: 0 }}
              animate={{ height: `${Math.min(160, Math.max(20, (totalIngresos / (totalIngresos + totalEgresos || 1)) * 160))}px` }}
              transition={{ duration: 1, ease: 'easeOut' }}
              className="w-16 rounded-2xl bg-gradient-to-t from-emerald-700 via-emerald-500 to-emerald-400 shadow-lg shadow-emerald-500/20"
            />
            <span className="text-[10px] font-bold uppercase text-zinc-500">Ingresos</span>
          </div>

          {/* Egresos Bar */}
          <div className="flex flex-col items-center gap-2">
            <span className="text-xs font-bold text-rose-600">${totalEgresos}</span>
            <motion.div
              initial={{ height: 0 }}
              animate={{ height: `${Math.min(160, Math.max(20, (totalEgresos / (totalIngresos + totalEgresos || 1)) * 160))}px` }}
              transition={{ duration: 1, ease: 'easeOut', delay: 0.2 }}
              className="w-16 rounded-2xl bg-gradient-to-t from-rose-700 via-rose-500 to-rose-400 shadow-lg shadow-rose-500/20"
            />
            <span className="text-[10px] font-bold uppercase text-zinc-500">Egresos</span>
          </div>
        </div>
      </Spotlight3DCard>

      {/* Gemini CFO AI Assistant Trigger Box */}
      <Spotlight3DCard className="p-8 bg-gradient-to-br from-[#1E0F0B] via-[#2A1712] to-[#1E0F0B] text-white border-gold-500/30 space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-white/10 pb-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gold-500/20 border border-gold-400/40 flex items-center justify-center text-gold-400">
              <Bot className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <h4 className="font-serif text-lg font-bold text-gold-400">CFO Virtual Gemini IA</h4>
              <p className="text-xs text-zinc-400">Análisis prospectivo y estrategia contable para Anderson Ballen.</p>
            </div>
          </div>

          <button
            onClick={handleAnalyzeFinances}
            disabled={isAnalyzingFinances}
            className="px-6 py-3 bg-gradient-to-r from-gold-500 to-gold-400 hover:from-gold-400 hover:to-gold-300 text-luxury-black font-bold rounded-2xl text-xs uppercase tracking-wider transition-all shadow-lg shadow-gold-500/20 disabled:opacity-50 cursor-pointer flex items-center gap-2"
          >
            <Sparkles className="w-4 h-4" /> {isAnalyzingFinances ? 'Analizando cifras...' : 'Generar Diagnóstico CFO'}
          </button>
        </div>

        {financialAnalysis && (
          <div className="p-6 rounded-2xl bg-black/40 border border-gold-500/20 space-y-3 text-xs text-zinc-300 leading-relaxed font-sans">
            <p className="font-bold text-gold-400 text-sm">💡 Dictamen de Inferencia Financiera:</p>
            <p>{financialAnalysis}</p>
          </div>
        )}
      </Spotlight3DCard>
    </div>
  );
};

export default AccountingAIConsultant3D;
