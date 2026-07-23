import React, { useState } from "react";
import { ALIMENTOS_TIPO_A, ALIMENTOS_TIPO_E, FoodItem } from "../frankData";
import { Utensils, ShieldCheck, AlertTriangle, RefreshCw, CheckCircle2, Info, Plus, X } from "lucide-react";

export const Plate3x1Simulator: React.FC = () => {
  const [slotA1, setSlotA1] = useState<FoodItem | null>(ALIMENTOS_TIPO_A[0]); // Pechuga de pollo
  const [slotA2, setSlotA2] = useState<FoodItem | null>(ALIMENTOS_TIPO_A[8]); // Brócoli
  const [slotA3, setSlotA3] = useState<FoodItem | null>(ALIMENTOS_TIPO_A[10]); // Aguacate
  const [slotE, setSlotE] = useState<FoodItem | null>(ALIMENTOS_TIPO_E[0]); // Arroz

  const [activeSelector, setActiveSelector] = useState<'A1' | 'A2' | 'A3' | 'E' | null>(null);

  const resetPlate = () => {
    setSlotA1(null);
    setSlotA2(null);
    setSlotA3(null);
    setSlotE(null);
  };

  const isPlateValid3x1 = slotA1 && slotA2 && slotE;

  return (
    <div className="bg-slate-900 border-2 border-emerald-500/30 rounded-2xl p-6 mb-8 text-slate-100 shadow-xl">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-6 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 bg-emerald-500/20 text-emerald-400 rounded-xl border border-emerald-500/30">
              <Utensils className="w-5 h-5" />
            </span>
            <h3 className="text-xl font-bold text-white tracking-tight">
              Simulador Interactivo de Plato 3x1
            </h3>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Arma tu plato: <span className="text-emerald-400 font-bold">3/4 Partes Tipo A</span> (Amigos) + <span className="text-amber-400 font-bold">1/4 Parte Tipo E</span> (Enemigos/Moderar).
          </p>
        </div>

        <button
          onClick={resetPlate}
          className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-300 flex items-center gap-1.5 border border-slate-700 transition-colors"
        >
          <RefreshCw className="w-3.5 h-3.5" /> Limpiar Plato
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-6 items-center">
        {/* Visual Plate Representation */}
        <div className="lg:col-span-6 flex flex-col items-center justify-center space-y-4">
          <div className="relative w-72 h-72 sm:w-80 sm:h-80 rounded-full border-8 border-slate-700 bg-slate-950 p-3 shadow-2xl flex flex-col justify-between overflow-hidden">
            {/* Top 75% Area: Tipo A */}
            <div className="h-3/4 w-full bg-emerald-950/40 border-b-4 border-emerald-500/50 rounded-t-full p-3 flex flex-col justify-center items-center text-center space-y-2 relative">
              <span className="absolute top-2 bg-emerald-500 text-slate-950 font-black text-[10px] px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                3/4 ALIMENTOS TIPO A (Amigos)
              </span>

              <div className="grid grid-cols-3 gap-2 w-full pt-4">
                {/* Slot A1 */}
                <button
                  onClick={() => setActiveSelector('A1')}
                  className={`p-2 rounded-xl text-xs font-bold border flex flex-col items-center justify-center transition-all ${
                    slotA1
                      ? "bg-emerald-900/60 border-emerald-500 text-emerald-200"
                      : "bg-slate-900 border-dashed border-slate-700 text-slate-500 hover:text-white"
                  }`}
                >
                  {slotA1 ? (
                    <>
                      <span className="truncate w-full text-center">{slotA1.name}</span>
                      <span className="text-[9px] text-emerald-400 font-normal">Tipo A</span>
                    </>
                  ) : (
                    <span className="flex items-center gap-1 text-[10px]"><Plus className="w-3 h-3" /> Añadir A</span>
                  )}
                </button>

                {/* Slot A2 */}
                <button
                  onClick={() => setActiveSelector('A2')}
                  className={`p-2 rounded-xl text-xs font-bold border flex flex-col items-center justify-center transition-all ${
                    slotA2
                      ? "bg-emerald-900/60 border-emerald-500 text-emerald-200"
                      : "bg-slate-900 border-dashed border-slate-700 text-slate-500 hover:text-white"
                  }`}
                >
                  {slotA2 ? (
                    <>
                      <span className="truncate w-full text-center">{slotA2.name}</span>
                      <span className="text-[9px] text-emerald-400 font-normal">Tipo A</span>
                    </>
                  ) : (
                    <span className="flex items-center gap-1 text-[10px]"><Plus className="w-3 h-3" /> Añadir A</span>
                  )}
                </button>

                {/* Slot A3 */}
                <button
                  onClick={() => setActiveSelector('A3')}
                  className={`p-2 rounded-xl text-xs font-bold border flex flex-col items-center justify-center transition-all ${
                    slotA3
                      ? "bg-emerald-900/60 border-emerald-500 text-emerald-200"
                      : "bg-slate-900 border-dashed border-slate-700 text-slate-500 hover:text-white"
                  }`}
                >
                  {slotA3 ? (
                    <>
                      <span className="truncate w-full text-center">{slotA3.name}</span>
                      <span className="text-[9px] text-emerald-400 font-normal">Tipo A</span>
                    </>
                  ) : (
                    <span className="flex items-center gap-1 text-[10px]"><Plus className="w-3 h-3" /> Añadir A</span>
                  )}
                </button>
              </div>
            </div>

            {/* Bottom 25% Area: Tipo E */}
            <div className="h-1/4 w-full bg-amber-950/40 border-t-2 border-amber-500/50 rounded-b-full p-2 flex items-center justify-center relative">
              <span className="absolute top-1 bg-amber-500 text-slate-950 font-black text-[9px] px-2 py-0.2 rounded-full uppercase tracking-wider">
                1/4 ALIMENTO TIPO E (Máximo)
              </span>

              <button
                onClick={() => setActiveSelector('E')}
                className={`w-4/5 py-1.5 px-2 rounded-lg text-xs font-bold border flex items-center justify-center transition-all mt-2 ${
                  slotE
                    ? "bg-amber-900/60 border-amber-500 text-amber-200"
                    : "bg-slate-900 border-dashed border-slate-700 text-slate-500 hover:text-white"
                }`}
              >
                {slotE ? (
                  <span className="truncate">{slotE.name} (Max 25%)</span>
                ) : (
                  <span className="flex items-center gap-1 text-[10px]"><Plus className="w-3 h-3" /> Elegir Carbohidrato E</span>
                )}
              </button>
            </div>
          </div>

          <div className="text-center">
            <span className="text-xs text-slate-400">
              Haz clic en cualquier cuadrante para cambiar el alimento.
            </span>
          </div>
        </div>

        {/* Right Column: Selector / Evaluation */}
        <div className="lg:col-span-6 space-y-4">
          {activeSelector ? (
            <div className="bg-slate-950 p-5 rounded-xl border border-slate-800 space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                <span className="text-xs font-bold text-slate-200 uppercase tracking-wider">
                  {activeSelector.startsWith('A') 
                    ? "Selecciona un Alimento Tipo A (Amigo del Metabolismo)" 
                    : "Selecciona un Alimento Tipo E (Enemigo - Limitar a 1/4)"}
                </span>
                <button 
                  onClick={() => setActiveSelector(null)}
                  className="text-slate-400 hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-2 max-h-56 overflow-y-auto pr-1">
                {(activeSelector.startsWith('A') ? ALIMENTOS_TIPO_A : ALIMENTOS_TIPO_E).map((food) => (
                  <button
                    key={food.id}
                    onClick={() => {
                      if (activeSelector === 'A1') setSlotA1(food);
                      if (activeSelector === 'A2') setSlotA2(food);
                      if (activeSelector === 'A3') setSlotA3(food);
                      if (activeSelector === 'E') setSlotE(food);
                      setActiveSelector(null);
                    }}
                    className={`p-2.5 rounded-xl text-left text-xs font-bold border transition-all ${
                      food.category === 'A'
                        ? "bg-slate-900 border-slate-800 hover:border-emerald-500 hover:bg-emerald-950/30 text-slate-200"
                        : "bg-slate-900 border-slate-800 hover:border-amber-500 hover:bg-amber-950/30 text-slate-200"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span>{food.name}</span>
                      <span className={`text-[9px] px-1.5 py-0.5 rounded font-black ${
                        food.category === 'A' ? "bg-emerald-500/20 text-emerald-400" : "bg-amber-500/20 text-amber-400"
                      }`}>
                        Tipo {food.category}
                      </span>
                    </div>
                    <p className="text-[10px] text-slate-400 font-normal mt-1 line-clamp-1">
                      {food.description}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="bg-slate-950 p-5 rounded-xl border border-slate-800 space-y-4">
              <h4 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                Evaluación Metabólica de este Plato
              </h4>

              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-slate-900 rounded-xl border border-slate-800">
                  <span className="text-xs text-slate-300">Respuesta de Insulina:</span>
                  <span className="text-xs font-extrabold text-emerald-400 uppercase bg-emerald-950/60 px-2.5 py-1 rounded border border-emerald-800">
                    Baja / Saludable (Sin picos)
                  </span>
                </div>

                <div className="flex items-center justify-between p-3 bg-slate-900 rounded-xl border border-slate-800">
                  <span className="text-xs text-slate-300">Control de Glucosa y Diabetes:</span>
                  <span className="text-xs font-extrabold text-sky-400 uppercase bg-sky-950/60 px-2.5 py-1 rounded border border-sky-800">
                    Óptimo (3/4 Amigos A)
                  </span>
                </div>

                <div className="flex items-center justify-between p-3 bg-slate-900 rounded-xl border border-slate-800">
                  <span className="text-xs text-slate-300">Quema de Grasa Corporal:</span>
                  <span className="text-xs font-extrabold text-amber-400 uppercase bg-amber-950/60 px-2.5 py-1 rounded border border-amber-800">
                    Activada (Metabolismo Acelerado)
                  </span>
                </div>
              </div>

              <div className="p-3 bg-emerald-950/30 border border-emerald-800/40 rounded-xl text-xs text-emerald-300 space-y-1">
                <p className="font-bold">Regla de Frank Suárez:</p>
                <p className="text-slate-300 text-[11px]">
                  Al limitar los alimentos de Tipo E a solo 1/4 del plato, la producción de insulina cae drásticamente. Sin exceso de insulina, el cuerpo recurre a la grasa almacenada para obtener energía.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
