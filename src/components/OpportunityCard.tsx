import React from 'react';
import { TrendingUp, Target, Sparkles } from 'lucide-react';
import { FeasibilityReport, Language } from '../types';
import { getTranslation } from '../utils/translations';

interface OpportunityCardProps {
  opportunity: FeasibilityReport['opportunityAnalysis'];
  currentLanguage: Language;
}

export const OpportunityCard: React.FC<OpportunityCardProps> = ({ opportunity, currentLanguage }) => {
  return (
    <div className="bg-white rounded-xl border border-stone-200 border-t-2 border-t-[#2D5A27] p-6 shadow-xs">
      <div className="flex items-center gap-3 pb-4 mb-4 border-b border-stone-200">
        <div className="w-9 h-9 rounded bg-[#2D5A27] text-white flex items-center justify-center font-bold">
          <TrendingUp className="w-4 h-4" />
        </div>
        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-stone-900">
            {getTranslation(currentLanguage, 'comp2Title')}
          </h3>
          <p className="text-xs text-stone-600">
            Local demand dynamics, underserved gaps, and growth vectors
          </p>
        </div>
      </div>

      <div className="space-y-4 text-xs">
        {/* Potential Demand */}
        <div className="bg-[#FAF9F6] p-3.5 rounded border border-stone-200">
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#2D5A27] block mb-1">
            {getTranslation(currentLanguage, 'comp2Demand')}
          </span>
          <p className="text-sm font-semibold text-stone-900 leading-relaxed">
            {opportunity.potentialDemand}
          </p>
        </div>

        {/* Underserved Needs */}
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-stone-800 block mb-2 flex items-center gap-1.5">
            <Target className="w-3.5 h-3.5 text-[#2D5A27]" />
            <span>{getTranslation(currentLanguage, 'comp2Underserved')}</span>
          </span>
          <ul className="space-y-2">
            {opportunity.underservedNeeds.map((need, idx) => (
              <li key={idx} className="flex items-start gap-2 bg-[#FAF9F6] p-2.5 rounded border border-stone-200">
                <span className="text-[#F27D26] font-bold">★</span>
                <span className="text-stone-800">{need}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Highlights */}
        {opportunity.localOpportunityHighlights && (
          <div className="bg-[#FAF9F6] p-3 rounded border border-stone-200 text-stone-700">
            <div className="flex items-center gap-1.5 font-bold text-stone-900 mb-1 text-[10px] uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-[#F27D26]" />
              <span>{getTranslation(currentLanguage, 'comp2Highlights')}</span>
            </div>
            <p className="text-xs leading-relaxed text-stone-700">{opportunity.localOpportunityHighlights}</p>
          </div>
        )}
      </div>
    </div>
  );
};
