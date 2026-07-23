import React, { useState } from "react";
import { MENU_SEMANAL_3X1, Day3x1Plan } from "../frankData";
import { Calendar, Utensils, CheckCircle2, AlertCircle, ShoppingBag, Youtube, ExternalLink, Heart, Sparkles } from "lucide-react";

interface WeeklyMenu3x1Props {
  onAddIngredientsToCart: (ingredients: string[]) => void;
}

export const WeeklyMenu3x1: React.FC<WeeklyMenu3x1Props> = ({ onAddIngredientsToCart }) => {
  const [selectedDayIndex, setSelectedDayIndex] = useState<number>(0);
  const currentDayPlan = MENU_SEMANAL_3X1[selectedDayIndex];

  const handleAddDayToCart = () => {
    const day = MENU_SEMANAL_3X1[selectedDayIndex];
    const ingredients = [
      ...day.breakfast.typeA,
      ...day.breakfast.typeE,
      ...day.lunch.typeA,
      ...day.lunch.typeE,
      ...day.dinner.typeA,
      ...day.dinner.typeE
    ].filter(i => !i.toLowerCase().includes("ninguno"));

    onAddIngredientsToCart(ingredients);
  };

  return (
    <div className="space-y-6">
      {/* Instructions header */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-xs font-black uppercase rounded-lg">
              Plan Efectivo 7 Días
            </span>
            <h3 className="text-xl font-bold text-white tracking-tight">
              Menú Semanal Dieta 3x1
            </h3>
          </div>
          <p className="text-xs text-slate-400 max-w-2xl">
            Sigue el menú al pie de la letra. Si algún alimento no está disponible en tu país, puedes sustituirlo por uno equivalente del mismo grupo (A por A, E por E).
          </p>
        </div>

        <button
          onClick={handleAddDayToCart}
          className="px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs uppercase tracking-wider flex items-center gap-2 transition-all shadow-lg shadow-emerald-500/20 shrink-0"
        >
          <ShoppingBag className="w-4 h-4" />
          Añadir Ingredientes del {currentDayPlan.dayName} a Lista
        </button>
      </div>

      {/* Days Tabs (Day 1 to 7) */}
      <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-2">
        {MENU_SEMANAL_3X1.map((plan, idx) => {
          const isSelected = selectedDayIndex === idx;
          return (
            <button
              key={plan.dayNumber}
              onClick={() => setSelectedDayIndex(idx)}
              className={`p-3 rounded-xl border font-bold text-xs flex flex-col items-center justify-center transition-all ${
                isSelected
                  ? "bg-emerald-500 text-slate-950 border-emerald-400 shadow-lg shadow-emerald-500/20 scale-105"
                  : "bg-slate-900 text-slate-300 border-slate-800 hover:border-slate-700 hover:text-white"
              }`}
            >
              <span className="text-[10px] uppercase font-mono opacity-80">Día {plan.dayNumber}</span>
              <span className="text-sm font-black">{plan.dayName}</span>
            </button>
          );
        })}
      </div>

      {/* Daily Meals Breakdown (Breakfast, Lunch, Dinner) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Desayuno */}
        <div className="bg-slate-900 border-2 border-slate-800 rounded-2xl p-5 flex flex-col justify-between space-y-4 hover:border-emerald-500/30 transition-all">
          <div className="space-y-3">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <span className="px-3 py-1 bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xs font-black uppercase rounded-lg flex items-center gap-1.5">
                <Utensils className="w-3.5 h-3.5" /> Desayuno
              </span>
              <span className="text-[10px] text-slate-400 font-mono">Día {currentDayPlan.dayNumber}</span>
            </div>

            <h4 className="text-lg font-bold text-white">
              {currentDayPlan.breakfast.title}
            </h4>

            <p className="text-xs text-slate-300 leading-relaxed">
              {currentDayPlan.breakfast.description}
            </p>
          </div>

          <div className="space-y-2 pt-3 border-t border-slate-800/80">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400 block mb-1">
                Alimentos Tipo A (Amigos):
              </span>
              <div className="flex flex-wrap gap-1">
                {currentDayPlan.breakfast.typeA.map((item, i) => (
                  <span key={i} className="text-[11px] bg-emerald-950/60 text-emerald-300 border border-emerald-800/60 px-2 py-0.5 rounded font-medium">
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400 block mb-1">
                Alimentos Tipo E (Máx 1/4):
              </span>
              <div className="flex flex-wrap gap-1">
                {currentDayPlan.breakfast.typeE.map((item, i) => (
                  <span key={i} className="text-[11px] bg-amber-950/60 text-amber-300 border border-amber-800/60 px-2 py-0.5 rounded font-medium">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Almuerzo */}
        <div className="bg-slate-900 border-2 border-slate-800 rounded-2xl p-5 flex flex-col justify-between space-y-4 hover:border-emerald-500/30 transition-all">
          <div className="space-y-3">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <span className="px-3 py-1 bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-black uppercase rounded-lg flex items-center gap-1.5">
                <Utensils className="w-3.5 h-3.5" /> Almuerzo
              </span>
              <span className="text-[10px] text-slate-400 font-mono">Día {currentDayPlan.dayNumber}</span>
            </div>

            <h4 className="text-lg font-bold text-white">
              {currentDayPlan.lunch.title}
            </h4>

            <p className="text-xs text-slate-300 leading-relaxed">
              {currentDayPlan.lunch.description}
            </p>
          </div>

          <div className="space-y-2 pt-3 border-t border-slate-800/80">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400 block mb-1">
                Alimentos Tipo A (Amigos):
              </span>
              <div className="flex flex-wrap gap-1">
                {currentDayPlan.lunch.typeA.map((item, i) => (
                  <span key={i} className="text-[11px] bg-emerald-950/60 text-emerald-300 border border-emerald-800/60 px-2 py-0.5 rounded font-medium">
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400 block mb-1">
                Alimentos Tipo E (Máx 1/4):
              </span>
              <div className="flex flex-wrap gap-1">
                {currentDayPlan.lunch.typeE.map((item, i) => (
                  <span key={i} className="text-[11px] bg-amber-950/60 text-amber-300 border border-amber-800/60 px-2 py-0.5 rounded font-medium">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Cena */}
        <div className="bg-slate-900 border-2 border-slate-800 rounded-2xl p-5 flex flex-col justify-between space-y-4 hover:border-emerald-500/30 transition-all">
          <div className="space-y-3">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <span className="px-3 py-1 bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 text-xs font-black uppercase rounded-lg flex items-center gap-1.5">
                <Utensils className="w-3.5 h-3.5" /> Cena
              </span>
              <span className="text-[10px] text-slate-400 font-mono">Día {currentDayPlan.dayNumber}</span>
            </div>

            <h4 className="text-lg font-bold text-white">
              {currentDayPlan.dinner.title}
            </h4>

            <p className="text-xs text-slate-300 leading-relaxed">
              {currentDayPlan.dinner.description}
            </p>
          </div>

          <div className="space-y-2 pt-3 border-t border-slate-800/80">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400 block mb-1">
                Alimentos Tipo A (Amigos):
              </span>
              <div className="flex flex-wrap gap-1">
                {currentDayPlan.dinner.typeA.map((item, i) => (
                  <span key={i} className="text-[11px] bg-emerald-950/60 text-emerald-300 border border-emerald-800/60 px-2 py-0.5 rounded font-medium">
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400 block mb-1">
                Alimentos Tipo E (Máx 1/4):
              </span>
              <div className="flex flex-wrap gap-1">
                {currentDayPlan.dinner.typeE.map((item, i) => (
                  <span key={i} className="text-[11px] bg-amber-950/60 text-amber-300 border border-amber-800/60 px-2 py-0.5 rounded font-medium">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Youtube Channel Recommendation Box */}
      <div className="bg-gradient-to-r from-red-950/40 via-slate-900 to-slate-900 border border-red-500/30 rounded-2xl p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-red-600/20 text-red-400 rounded-xl border border-red-500/30">
            <Youtube className="w-6 h-6" />
          </div>
          <div>
            <h5 className="text-sm font-bold text-white">
              ¿Quieres más recetas, trucos y dietas similares?
            </h5>
            <p className="text-xs text-slate-400 mt-0.5">
              Visita el canal de YouTube <span className="text-red-400 font-bold">Dietasymásconem</span> para más consejos de aceleración del metabolismo.
            </p>
          </div>
        </div>

        <a
          href="https://www.youtube.com/@Dietasymasconem"
          target="_blank"
          rel="noopener noreferrer"
          className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold text-xs uppercase tracking-wider flex items-center gap-1.5 transition-all shrink-0"
        >
          Ir al Canal <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>
    </div>
  );
};
