import React from "react";
import { FRANK_SUAREZ_BIO } from "../frankData";
import { Youtube, Award, HeartHandshake, CheckCircle2, BookOpen } from "lucide-react";

export const FrankBanner: React.FC = () => {
  return (
    <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 border-2 border-indigo-500/30 rounded-2xl p-6 mb-8 text-slate-100 shadow-xl relative overflow-hidden">
      {/* Background glow overlay */}
      <div className="absolute -right-10 -bottom-10 w-64 h-64 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute -left-10 -top-10 w-64 h-64 bg-emerald-600/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
        <div className="flex-1 space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-xs px-3 py-1 rounded-full font-bold uppercase tracking-wider flex items-center gap-1.5">
              <Award className="w-3.5 h-3.5 text-emerald-400" />
              Homenaje a Frank Suárez
            </span>
            <span className="bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 text-xs px-3 py-1 rounded-full font-bold uppercase tracking-wider flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5" />
              UNIMETAB • Universidad del Metabolismo
            </span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight flex items-center gap-3">
            El Revoluciónario Método de la Dieta 3x1
          </h2>

          <p className="text-slate-300 text-sm leading-relaxed max-w-3xl">
            {FRANK_SUAREZ_BIO.summary}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2">
            {FRANK_SUAREZ_BIO.benefits.map((benefit, idx) => (
              <div key={idx} className="flex items-center gap-2 text-xs text-slate-200">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>{benefit}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0 w-full lg:w-auto">
          <a
            href="https://www.youtube.com/@MetabolismoTV"
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-3 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-lg shadow-red-600/20"
          >
            <Youtube className="w-4 h-4" />
            Canal Metabolismo TV
          </a>
          <a
            href="https://www.youtube.com/@Dietasymasconem"
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-lg shadow-emerald-600/20"
          >
            <HeartHandshake className="w-4 h-4" />
            Canal Dietasymásconem
          </a>
        </div>
      </div>
    </div>
  );
};
