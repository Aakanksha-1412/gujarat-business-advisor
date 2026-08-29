import React from 'react';
import { ShieldCheck, AlertCircle, Sparkles, AlertTriangle } from 'lucide-react';
import { SWOTAnalysis, Language } from '../types';
import { getTranslation } from '../utils/translations';

interface SWOTGridProps {
  swot: SWOTAnalysis;
  currentLanguage: Language;
}

export const SWOTGrid: React.FC<SWOTGridProps> = ({ swot, currentLanguage }) => {
  return (
    <div className="bg-white rounded-xl border border-stone-200 border-t-4 border-t-[#2D5A27] p-6 sm:p-8 shadow-xs">
      <div className="flex items-center justify-between pb-4 mb-6 border-b border-stone-200">
        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-stone-900">
            {getTranslation(currentLanguage, 'comp3Title')}
          </h3>
          <p className="text-xs text-stone-600">
            Structured 4-quadrant strategic evaluation for rural venture viability
          </p>
        </div>
        <span className="text-[10px] font-bold uppercase tracking-widest bg-[#2D5A27]/10 text-[#2D5A27] px-2.5 py-1 rounded border border-[#2D5A27]/20">
          Core Feasibility Framework
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Strengths */}
        <div className="bg-[#FAF9F6] border border-[#2D5A27]/30 border-t-2 border-t-[#2D5A27] rounded-xl p-4 sm:p-5">
          <div className="flex items-center gap-2 text-[#2D5A27] font-bold text-xs uppercase tracking-wider mb-3">
            <ShieldCheck className="w-4 h-4 text-[#2D5A27]" />
            <span>{getTranslation(currentLanguage, 'swotStrengths')}</span>
          </div>
          <ul className="space-y-2 text-xs text-stone-800">
            {swot.strengths.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2 bg-white p-2.5 rounded border border-stone-200">
                <span className="text-[#2D5A27] font-bold">✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Weaknesses */}
        <div className="bg-[#FAF9F6] border border-stone-300 border-t-2 border-t-stone-600 rounded-xl p-4 sm:p-5">
          <div className="flex items-center gap-2 text-stone-800 font-bold text-xs uppercase tracking-wider mb-3">
            <AlertCircle className="w-4 h-4 text-stone-600" />
            <span>{getTranslation(currentLanguage, 'swotWeaknesses')}</span>
          </div>
          <ul className="space-y-2 text-xs text-stone-800">
            {swot.weaknesses.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2 bg-white p-2.5 rounded border border-stone-200">
                <span className="text-stone-500 font-bold">•</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Opportunities */}
        <div className="bg-[#FAF9F6] border border-[#2D5A27]/30 border-t-2 border-t-[#2D5A27] rounded-xl p-4 sm:p-5">
          <div className="flex items-center gap-2 text-[#2D5A27] font-bold text-xs uppercase tracking-wider mb-3">
            <Sparkles className="w-4 h-4 text-[#2D5A27]" />
            <span>{getTranslation(currentLanguage, 'swotOpportunities')}</span>
          </div>
          <ul className="space-y-2 text-xs text-stone-800">
            {swot.opportunities.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2 bg-white p-2.5 rounded border border-stone-200">
                <span className="text-[#2D5A27] font-bold">↗</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Threats */}
        <div className="bg-[#FAF9F6] border border-[#F27D26]/30 border-t-2 border-t-[#F27D26] rounded-xl p-4 sm:p-5">
          <div className="flex items-center gap-2 text-[#F27D26] font-bold text-xs uppercase tracking-wider mb-3">
            <AlertTriangle className="w-4 h-4 text-[#F27D26]" />
            <span>{getTranslation(currentLanguage, 'swotThreats')}</span>
          </div>
          <ul className="space-y-2 text-xs text-stone-800">
            {swot.threats.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2 bg-white p-2.5 rounded border border-stone-200">
                <span className="text-[#F27D26] font-bold">⚠</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};
