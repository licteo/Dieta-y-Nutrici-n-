import React, { useState } from "react";
import { Droplet, Check, RefreshCw, Flame, Award, Sparkles } from "lucide-react";

export const WaterCalculator: React.FC = () => {
  const [unit, setUnit] = useState<"kg" | "lbs">("kg");
  const [weight, setWeight] = useState<number>(70);
  const [consumedGlasses, setConsumedGlasses] = useState<number>(0);

  // Formulas by Frank Suárez:
  // KG: Weight / 7 = glasses of 250ml
  // LBS: Weight / 16 = glasses of 8oz (250ml)
  const totalGlasses = unit === "kg" 
    ? Math.max(1, Math.round(weight / 7))
    : Math.max(1, Math.round(weight / 16));

  const totalLiters = (totalGlasses * 0.25).toFixed(2);

  const toggleGlass = (index: number) => {
    if (consumedGlasses === index + 1) {
      setConsumedGlasses(index);
    } else {
      setConsumedGlasses(index + 1);
    }
  };

  return (
    <div className="bg-slate-900 border-2 border-sky-500/30 rounded-2xl p-6 mb-8 text-slate-100 shadow-xl">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-6 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 bg-sky-500/20 text-sky-400 rounded-xl border border-sky-500/30">
              <Droplet className="w-5 h-5" />
            </span>
            <h3 className="text-xl font-bold text-white tracking-tight">
              Calculadora de Agua de Frank Suárez
            </h3>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            "El agua activa la molécula de ATP celular y acelera la quema de grasa" — UNIMETAB
          </p>
        </div>

        {/* Unit switch */}
        <div className="flex items-center bg-slate-800 p-1 rounded-xl border border-slate-700">
          <button
            onClick={() => setUnit("kg")}
            className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${
              unit === "kg"
                ? "bg-sky-500 text-slate-950 shadow"
                : "text-slate-400 hover:text-white"
            }`}
          >
            Kilogramos (kg)
          </button>
          <button
            onClick={() => setUnit("lbs")}
            className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${
              unit === "lbs"
                ? "bg-sky-500 text-slate-950 shadow"
                : "text-slate-400 hover:text-white"
            }`}
          >
            Libras (lbs)
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 pt-6">
        {/* Input section */}
        <div className="space-y-4 bg-slate-950 p-5 rounded-xl border border-slate-800 flex flex-col justify-between">
          <div>
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
              Ingresa tu peso actual ({unit.toUpperCase()})
            </label>
            <div className="flex items-center gap-3">
              <input
                type="number"
                min="30"
                max="300"
                value={weight}
                onChange={(e) => setWeight(Number(e.target.value) || 0)}
                className="w-full bg-slate-900 border-2 border-slate-700 focus:border-sky-500 rounded-xl px-4 py-3 text-2xl font-black text-sky-400 text-center outline-none transition-all"
              />
              <span className="text-sm font-bold text-slate-400">{unit}</span>
            </div>
          </div>

          <div className="p-4 bg-sky-950/40 border border-sky-800/40 rounded-xl space-y-1">
            <p className="text-xs text-sky-300 font-medium">
              Fórmula Frank Suárez:
            </p>
            <p className="text-xs text-slate-300">
              {unit === "kg" ? "Peso en kg ÷ 7" : "Peso en lbs ÷ 16"} = vasos de 250ml al día.
            </p>
          </div>
        </div>

        {/* Results section */}
        <div className="bg-gradient-to-br from-sky-950/60 to-slate-950 p-5 rounded-xl border border-sky-800/40 flex flex-col items-center justify-center text-center space-y-2">
          <span className="text-xs uppercase font-extrabold tracking-widest text-sky-400">
            Tu Meta Diaria Recomendada
          </span>
          <div className="text-5xl font-black text-white flex items-baseline justify-center gap-2">
            <span>{totalGlasses}</span>
            <span className="text-lg font-bold text-sky-400">Vasos</span>
          </div>
          <div className="text-sm font-bold text-slate-300">
            Equivalente a <span className="text-sky-400 font-extrabold">{totalLiters} Litros</span> de agua
          </div>
          <p className="text-xs text-slate-400 max-w-xs pt-2">
            Toma tu primer vaso al despertar y distribúyelos antes de cada comida.
          </p>
        </div>

        {/* Interactive Glass Tracker */}
        <div className="bg-slate-950 p-5 rounded-xl border border-slate-800 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                Progreso de Hoy ({consumedGlasses} / {totalGlasses})
              </span>
              <button
                onClick={() => setConsumedGlasses(0)}
                className="text-xs text-slate-400 hover:text-sky-400 flex items-center gap-1 transition-colors"
                title="Reiniciar contador"
              >
                <RefreshCw className="w-3 h-3" /> Reiniciar
              </button>
            </div>

            <div className="grid grid-cols-4 sm:grid-cols-5 gap-2 max-h-48 overflow-y-auto p-1">
              {Array.from({ length: totalGlasses }).map((_, idx) => {
                const isDrunk = idx < consumedGlasses;
                return (
                  <button
                    key={idx}
                    onClick={() => toggleGlass(idx)}
                    className={`p-2.5 rounded-xl flex flex-col items-center justify-center gap-1 transition-all border ${
                      isDrunk
                        ? "bg-sky-500 text-slate-950 border-sky-400 shadow-md shadow-sky-500/20"
                        : "bg-slate-900 text-slate-500 border-slate-800 hover:border-slate-700 hover:text-slate-300"
                    }`}
                  >
                    <Droplet className={`w-5 h-5 ${isDrunk ? "fill-slate-950" : ""}`} />
                    <span className="text-[10px] font-bold">#{idx + 1}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="pt-3 text-center border-t border-slate-800/80 mt-3">
            {consumedGlasses >= totalGlasses ? (
              <span className="text-xs font-bold text-emerald-400 flex items-center justify-center gap-1">
                <Check className="w-4 h-4" /> ¡Excelente! Has cumplido tu meta diaria de hidratación.
              </span>
            ) : (
              <span className="text-xs text-slate-400">
                Haz clic en cada vaso para marcar tu avance del día.
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
