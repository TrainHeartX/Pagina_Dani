import React, { useState, useId } from 'react';
import { DollarSign, TrendingUp, Users, Package, Award, Sparkles, Download, CheckCircle, ArrowRight, BookOpen, Layers, ShieldCheck, MessageCircle } from 'lucide-react';
import { playGoldChimeSound, playCellularHumSound } from '../../services/spatialAudioEngine';

export default function FinancialROICalculator3D({ onOpenProspectForm }) {
  const [boxesPerMonth, setBoxesPerMonth] = useState(25);
  const [teamMembers, setTeamMembers] = useState(8);
  const [averageMargin, setAverageMargin] = useState(8.5); // USD profit per box

  const boxesInputId = useId();
  const teamInputId = useId();
  const marginInputId = useId();

  // Financial Calculations (USD)
  const directProfitMonthly = boxesPerMonth * averageMargin;
  const networkPointsMonthly = (teamMembers * 60) + (boxesPerMonth * 26);
  const binaryCommissionMonthly = (networkPointsMonthly * 0.15); // 15% binary payout
  const totalMonthlyUSD = directProfitMonthly + binaryCommissionMonthly;
  const totalAnnualUSD = totalMonthlyUSD * 12;

  const handleSliderChange = (setter, val) => {
    setter(val);
    playCellularHumSound();
  };

  const handleWhatsAppConsult = () => {
    playGoldChimeSound();
    const phone = '16264845350';
    const text = encodeURIComponent(`¡Hola Anderson! Estuve usando la Calculadora de Ingresos Gano Excel en tu página y me interesa aprender a generar $${totalMonthlyUSD.toFixed(0)} USD al mes con la distribución y mi propio equipo.`);
    window.open(`https://wa.me/${phone}?text=${text}`, '_blank');
  };

  return (
    <section className="relative w-full py-16 px-4 md:px-8 bg-gradient-to-b from-[#140B07] via-[#1F100A] to-[#120704] text-white rounded-3xl border border-gold-500/30 shadow-2xl my-12 overflow-hidden">
      {/* Glow Orbs */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-gold-500/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-amber-600/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold-500/10 border border-gold-500/30 text-gold-300 text-xs font-bold uppercase tracking-widest mb-3">
            <DollarSign className="w-4 h-4 text-gold-400" /> Simulador de Negocio US Enterprise
          </div>
          <h2 className="text-3xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-gold-200 via-amber-100 to-gold-400 mb-3">
            Calculadora de Ingresos & Proyección Financiera en USD
          </h2>
          <p className="text-zinc-400 text-sm md:text-base max-w-2xl mx-auto">
            Aprende cómo construir una fuente de ingresos rentable y recurrente en Estados Unidos distribuyendo bienestar con Gano Excel.
          </p>
        </div>

        {/* GUÍA EDUCATIVA: ¿Cómo se Generan los Ingresos? */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
          <div className="p-5 rounded-2xl bg-zinc-950/80 border border-gold-500/20 hover:border-gold-500/50 transition-all flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-xl bg-gold-500/15 text-gold-300 flex items-center justify-center font-black text-sm mb-3 border border-gold-500/30">
                1
              </div>
              <h4 className="font-bold text-gold-200 text-base mb-1">Ganancia Directa Inmediata</h4>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Compre a precio mayorista (<span className="text-gold-300 font-semibold">$25 USD</span>) y comercialice al por menor (<span className="text-gold-300 font-semibold">$33 - $40 USD</span>). Obtenga entre <span className="text-emerald-400 font-bold">$8 y $12 USD</span> de margen limpio por caja.
              </p>
            </div>
            <div className="mt-3 pt-3 border-t border-zinc-800/80 text-[11px] text-zinc-500 font-semibold uppercase tracking-wider">
              Ingreso Diario / Semanal
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-zinc-950/80 border border-gold-500/20 hover:border-gold-500/50 transition-all flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-xl bg-gold-500/15 text-gold-300 flex items-center justify-center font-black text-sm mb-3 border border-gold-500/30">
                2
              </div>
              <h4 className="font-bold text-gold-200 text-base mb-1">Comisiones de Red (15% Binario)</h4>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Cada caja genera entre <span className="text-gold-300 font-semibold">17 y 21 Puntos de Volumen (PV/CV)</span>. Al crear un equipo de distribuidores en EE. UU., cobra el 15% del volumen balanceado de su red.
              </p>
            </div>
            <div className="mt-3 pt-3 border-t border-zinc-800/80 text-[11px] text-zinc-500 font-semibold uppercase tracking-wider">
              Regalías Residuales
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-zinc-950/80 border border-gold-500/20 hover:border-gold-500/50 transition-all flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-xl bg-gold-500/15 text-gold-300 flex items-center justify-center font-black text-sm mb-3 border border-gold-500/30">
                3
              </div>
              <h4 className="font-bold text-gold-200 text-base mb-1">Autoconsumo & Duplicación</h4>
              <p className="text-xs text-zinc-400 leading-relaxed">
                El café es el hábito #1 en el mundo. Tus clientes recompran mes tras mes, creando un flujo de <span className="text-emerald-400 font-bold">ingresos pasivos</span> respaldados por una empresa multinacional sólida.
              </p>
            </div>
            <div className="mt-3 pt-3 border-t border-zinc-800/80 text-[11px] text-zinc-500 font-semibold uppercase tracking-wider">
              Libertad Financiera
            </div>
          </div>
        </div>

        {/* Grid: Sliders vs 3D Results Dashboard */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Column: Interactive Sliders */}
          <div className="lg:col-span-6 space-y-6 bg-zinc-950/70 p-6 md:p-8 rounded-3xl border border-gold-500/20 backdrop-blur-md shadow-xl">
            
            {/* Slider 1: Boxes per Month */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-sm">
                <label htmlFor={boxesInputId} className="font-bold text-zinc-200 flex items-center gap-2">
                  <Package className="w-4 h-4 text-gold-400" /> Cajas Vendidas Directamente al Mes:
                </label>
                <span className="text-base font-black text-gold-300 bg-gold-500/10 px-3 py-1 rounded-xl border border-gold-500/30">
                  {boxesPerMonth} cajas
                </span>
              </div>
              <input
                id={boxesInputId}
                type="range"
                min="5"
                max="200"
                step="5"
                value={boxesPerMonth}
                onChange={(e) => handleSliderChange(setBoxesPerMonth, Number(e.target.value))}
                className="w-full h-2.5 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-gold-400"
              />
              <div className="flex justify-between text-[11px] text-zinc-500 font-medium">
                <span>5 cajas</span>
                <span>100 cajas</span>
                <span>200 cajas</span>
              </div>
            </div>

            {/* Slider 2: Team Members */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-sm">
                <label htmlFor={teamInputId} className="font-bold text-zinc-200 flex items-center gap-2">
                  <Users className="w-4 h-4 text-gold-400" /> Equipo de Distribuidores Activos:
                </label>
                <span className="text-base font-black text-gold-300 bg-gold-500/10 px-3 py-1 rounded-xl border border-gold-500/30">
                  {teamMembers} distribuidores
                </span>
              </div>
              <input
                id={teamInputId}
                type="range"
                min="1"
                max="50"
                step="1"
                value={teamMembers}
                onChange={(e) => handleSliderChange(setTeamMembers, Number(e.target.value))}
                className="w-full h-2.5 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-gold-400"
              />
              <div className="flex justify-between text-[11px] text-zinc-500 font-medium">
                <span>1 socio</span>
                <span>25 socios</span>
                <span>50 socios</span>
              </div>
            </div>

            {/* Slider 3: Average Profit Margin */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-sm">
                <label htmlFor={marginInputId} className="font-bold text-zinc-200 flex items-center gap-2">
                  <Award className="w-4 h-4 text-gold-400" /> Margen de Ganancia Directa:
                </label>
                <span className="text-base font-black text-gold-300 bg-gold-500/10 px-3 py-1 rounded-xl border border-gold-500/30">
                  ${averageMargin.toFixed(2)} USD / caja
                </span>
              </div>
              <input
                id={marginInputId}
                type="range"
                min="5"
                max="15"
                step="0.5"
                value={averageMargin}
                onChange={(e) => handleSliderChange(setAverageMargin, Number(e.target.value))}
                className="w-full h-2.5 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-gold-400"
              />
              <div className="flex justify-between text-[11px] text-zinc-500 font-medium">
                <span>$5.00 USD</span>
                <span>$10.00 USD</span>
                <span>$15.00 USD</span>
              </div>
            </div>

            <div className="pt-2 text-xs text-zinc-400 flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-emerald-400 flex-shrink-0" />
              <span>Cálculo basado en el Plan de Compensación Residual Oficial Gano Excel EE. UU. 2026</span>
            </div>
          </div>

          {/* Right Column: 3D Visualization Cards & Projections */}
          <div className="lg:col-span-6 flex flex-col gap-6">
            
            {/* Projected Monthly Card */}
            <div className="relative p-6 rounded-3xl bg-gradient-to-br from-zinc-900 via-zinc-950 to-zinc-900 border border-gold-500/40 shadow-2xl overflow-hidden group hover:border-gold-400 transition-all">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gold-500/10 rounded-full blur-2xl group-hover:bg-gold-500/20 transition-all" />

              <div className="flex justify-between items-start mb-4">
                <div>
                  <span className="text-xs font-bold text-gold-400 uppercase tracking-widest">Ingreso Mensual Estimado</span>
                  <h3 className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-gold-200 to-amber-400 mt-1">
                    ${totalMonthlyUSD.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} <span className="text-sm font-normal text-zinc-400">USD/mes</span>
                  </h3>
                </div>
                <div className="w-12 h-12 rounded-2xl bg-gold-500/20 border border-gold-500/40 flex items-center justify-center text-gold-300">
                  <TrendingUp className="w-6 h-6 animate-pulse" />
                </div>
              </div>

              {/* 3D Growth Bars simulation */}
              <div className="space-y-2 mt-4">
                <div className="flex justify-between text-xs font-medium text-zinc-300">
                  <span>Venta Directa: ${directProfitMonthly.toFixed(2)} USD</span>
                  <span>Comisiones de Red: ${binaryCommissionMonthly.toFixed(2)} USD</span>
                </div>
                <div className="w-full h-3 bg-zinc-800 rounded-full overflow-hidden flex">
                  <div
                    style={{ width: `${(directProfitMonthly / totalMonthlyUSD) * 100}%` }}
                    className="h-full bg-gradient-to-r from-amber-600 to-gold-500"
                    title="Venta Directa"
                  />
                  <div
                    style={{ width: `${(binaryCommissionMonthly / totalMonthlyUSD) * 100}%` }}
                    className="h-full bg-gradient-to-r from-gold-400 to-yellow-300"
                    title="Comisiones de Red"
                  />
                </div>
              </div>
            </div>

            {/* Projected Annual Card */}
            <div className="p-6 rounded-3xl bg-zinc-950/80 border border-gold-500/20 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <span className="text-xs text-zinc-400 uppercase font-bold tracking-wider">Proyección Anual Estimada</span>
                <p className="text-2xl font-black text-white mt-0.5">
                  ${totalAnnualUSD.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} <span className="text-xs text-gold-400 font-bold">USD / año</span>
                </p>
              </div>

              <div className="flex items-center gap-2 w-full sm:w-auto">
                <button
                  onClick={handleWhatsAppConsult}
                  className="flex-1 sm:flex-initial px-5 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-wider transition-all transform hover:scale-105 shadow-lg shadow-emerald-600/20 flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Consultar</span>
                </button>
                <button
                  onClick={() => {
                    playGoldChimeSound();
                    if (onOpenProspectForm) onOpenProspectForm();
                  }}
                  className="flex-1 sm:flex-initial px-5 py-3 rounded-2xl bg-gradient-to-r from-gold-500 to-amber-600 hover:from-gold-400 hover:to-amber-500 text-zinc-950 font-black text-xs uppercase tracking-wider transition-all transform hover:scale-105 shadow-lg shadow-gold-500/20 flex items-center justify-center gap-2"
                >
                  <span>Unirme</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
