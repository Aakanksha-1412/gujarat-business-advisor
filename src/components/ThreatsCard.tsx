import React from 'react';
import { ShieldAlert, RefreshCw, Sun, Users2, Zap } from 'lucide-react';
import { FeasibilityReport, Language } from '../types';
import { getTranslation } from '../utils/translations';

interface ThreatsCardProps {
  threats: FeasibilityReport['threatIdentification'];
  currentLanguage: Language;
}

export const ThreatsCard: React.FC<ThreatsCardProps> = ({ threats, currentLanguage }) => {
  return (
    <div className="bg-white rounded-xl border border-stone-200 border-t-2 border-t-[#F27D26] p-6 shadow-xs">
      <div className="flex items-center gap-3 pb-4 mb-4 border-b border-stone-200">
        <div className="w-9 h-9 rounded bg-[#F27D26] text-white flex items-center justify-center font-bold">
          <ShieldAlert className="w-4 h-4" />
        </div>
        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-stone-900">
            {getTranslation(currentLanguage, 'comp4Title')}
          </h3>
          <p className="text-xs text-stone-600">
            Proactive mitigation checklist for supply chain, seasonal cycles, and market dynamics
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
        {/* Supply Chain */}
        <div className="bg-[#FAF9F6] p-3.5 rounded border border-stone-200">
          <span className="text-[10px] font-bold uppercase tracking-wider text-stone-900 mb-2 flex items-center gap-1.5">
            <RefreshCw className="w-3.5 h-3.5 text-stone-600" />
            <span>{getTranslation(currentLanguage, 'threatSupply')}</span>
          </span>
          <ul className="space-y-1.5 text-stone-700">
            {threats.supplyChainRisks.map((item, idx) => (
              <li key={idx} className="flex items-start gap-1.5">
                <span className="text-[#F27D26] font-bold">•</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Seasonal */}
        <div className="bg-[#FAF9F6] p-3.5 rounded border border-stone-200">
          <span className="text-[10px] font-bold uppercase tracking-wider text-stone-900 mb-2 flex items-center gap-1.5">
            <Sun className="w-3.5 h-3.5 text-[#F27D26]" />
            <span>{getTranslation(currentLanguage, 'threatSeasonal')}</span>
          </span>
          <ul className="space-y-1.5 text-stone-700">
            {threats.seasonalRisks.map((item, idx) => (
              <li key={idx} className="flex items-start gap-1.5">
                <span className="text-[#F27D26] font-bold">•</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Competition */}
        <div className="bg-[#FAF9F6] p-3.5 rounded border border-stone-200">
          <span className="text-[10px] font-bold uppercase tracking-wider text-stone-900 mb-2 flex items-center gap-1.5">
            <Users2 className="w-3.5 h-3.5 text-stone-600" />
            <span>{getTranslation(currentLanguage, 'threatCompetition')}</span>
          </span>
          <ul className="space-y-1.5 text-stone-700">
            {threats.competitionRisks.map((item, idx) => (
              <li key={idx} className="flex items-start gap-1.5">
                <span className="text-[#F27D26] font-bold">•</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Operational */}
        <div className="bg-[#FAF9F6] p-3.5 rounded border border-stone-200">
          <span className="text-[10px] font-bold uppercase tracking-wider text-stone-900 mb-2 flex items-center gap-1.5">
            <Zap className="w-3.5 h-3.5 text-stone-600" />
            <span>{getTranslation(currentLanguage, 'threatOperational')}</span>
          </span>
          <ul className="space-y-1.5 text-stone-700">
            {threats.localOperationalRisks.map((item, idx) => (
              <li key={idx} className="flex items-start gap-1.5">
                <span className="text-[#F27D26] font-bold">•</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};
