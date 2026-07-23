import React from "react";
import { SUPLEMENTOS_FRANK } from "../frankData";
import { Sparkles, Droplet, Apple, ShieldCheck, Zap, Info } from "lucide-react";

export const SupplementsView: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
        <div className="flex items-center gap-2 mb-2">
          <span className="p-2 bg-indigo-500/20 text-indigo-400 rounded-xl border border-indigo-500/30">
            <Zap className="w-5 h-5" />
          </span>
          <h3 className="text-xl font-bold text-white tracking-tight">
            Pilares de Suplementación y Sistema Nervioso
          </h3>
        </div>
        <p className="text-xs text-slate-400 max-w-3xl">
          Según los estudios de Frank Suárez y UNIMETAB, la gran mayoría de personas con "metabolismo lento" o dificultad para adelgazar sufren de deficiencia de Magnesio y Potasio y una sobreestimulación del Sistema Nervioso Excitado.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {SUPLEMENTOS_FRANK.map((sup, idx) => (
          <div key={idx} className="bg-slate-900 border-2 border-slate-800 hover:border-indigo-500/40 rounded-2xl p-5 flex flex-col justify-between space-y-4 transition-all">
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <span className="p-2.5 bg-indigo-950 text-indigo-400 rounded-xl border border-indigo-800/50">
                  {idx === 0 && <Sparkles className="w-5 h-5 text-amber-400" />}
                  {idx === 1 && <Droplet className="w-5 h-5 text-sky-400" />}
                  {idx === 2 && <Apple className="w-5 h-5 text-emerald-400" />}
                </span>
                <h4 className="text-base font-bold text-white">
                  {sup.name}
                </h4>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed">
                {sup.benefit}
              </p>
            </div>

            <div className="pt-3 border-t border-slate-800/80 bg-slate-950/60 p-3 rounded-xl">
              <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-400 block mb-1">
                Dosis / Modo de Uso Recomendado:
              </span>
              <p className="text-xs text-slate-300">
                {sup.dose}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Passive vs Excitated Nervous System Guide */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
        <h4 className="text-lg font-bold text-white flex items-center gap-2">
          <Info className="w-5 h-5 text-sky-400" />
          ¿Cómo saber tu tipo de Sistema Nervioso? (Frank Suárez)
        </h4>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-slate-950 p-5 rounded-xl border border-slate-800 space-y-2">
            <span className="px-3 py-1 bg-amber-500/20 text-amber-400 border border-amber-500/30 text-xs font-black uppercase rounded-lg">
              Sistema Nervioso Excitado (Simpático)
            </span>
            <ul className="text-xs text-slate-300 space-y-1.5 pt-2 list-disc list-inside">
              <li>Digestión pesada con las grasas o carnes rojas.</li>
              <li>Sueño liviano que se interrumpe fácilmente.</li>
              <li>Dificultad para conciliar el sueño por la noche.</li>
              <li>Tendencia a acumular grasa en el abdomen.</li>
              <li><strong className="text-emerald-400">Recomendación:</strong> Más vegetales verdes, más magnesio/potasio, menos grasa saturada.</li>
            </ul>
          </div>

          <div className="bg-slate-950 p-5 rounded-xl border border-slate-800 space-y-2">
            <span className="px-3 py-1 bg-sky-500/20 text-sky-400 border border-sky-500/30 text-xs font-black uppercase rounded-lg">
              Sistema Nervioso Pasivo (Parasimpático)
            </span>
            <ul className="text-xs text-slate-300 space-y-1.5 pt-2 list-disc list-inside">
              <li>Digiere cualquier alimento (incluso carne roja muy tarde).</li>
              <li>Duerme profundamente como un tronco.</li>
              <li>Metabolismo eficiente con carnes, grasas y quesos.</li>
              <li>Tendencia a acumular grasa generalizada.</li>
              <li><strong className="text-sky-400">Recomendación:</strong> Proteínas rojas, carnes magras, vegetales y control estricto de Tipo E.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
