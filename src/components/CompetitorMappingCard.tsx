import React from 'react';
import { Eye, Shield, Award } from 'lucide-react';
import { FeasibilityReport, Language } from '../types';
import { getTranslation } from '../utils/translations';

interface CompetitorMappingCardProps {
  competitor: FeasibilityReport['competitorMapping'];
  currentLanguage: Language;
}

export const CompetitorMappingCard: React.FC<CompetitorMappingCardProps> = ({ competitor, currentLanguage }) => {
  let badgeColor = 'bg-[#2D5A27]/10 text-[#2D5A27] border-[#2D5A27]/20';
  if (competitor.competitionLevel === 'Unknown') {
    badgeColor = 'bg-stone-100 text-stone-600 border-stone-300';
  }
  if (competitor.competitionLevel === 'High' || competitor.competitionLevel === 'Very High') {
    badgeColor = 'bg-[#F27D26]/10 text-[#F27D26] border-[#F27D26]/30';
  }

  return (
    <div className="bg-white rounded-xl border border-stone-200 border-t-2 border-t-[#2D5A27] p-6 shadow-xs">
      <div className="flex items-center justify-between pb-4 mb-4 border-b border-stone-200">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded bg-[#2D5A27] text-white flex items-center justify-center font-bold">
            <Eye className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-base font-bold uppercase tracking-wider text-stone-900">
              {getTranslation(currentLanguage, 'comp5Title')}
            </h3>
            <p className="text-sm text-stone-600">
              {getTranslation(currentLanguage, 'c5Sub')}
            </p>
          </div>
        </div>

        <div className="text-right">
          <span className="text-[13px] uppercase tracking-widest text-stone-500 font-bold block">
            {getTranslation(currentLanguage, 'compLevel')}
          </span>
          <span className={`inline-block px-2.5 py-0.5 rounded text-sm font-bold uppercase tracking-wider border mt-0.5 ${badgeColor}`}>
            {getTranslation(currentLanguage, `level${competitor.competitionLevel.replace(' ', '')}`)}
          </span>
        </div>
      </div>

      <div className="space-y-4 text-sm">
        {/* Density Note */}
        <div className="bg-[#FAF9F6] p-3.5 rounded border border-stone-200">
          <span className="text-[13px] font-bold uppercase tracking-wider text-stone-800 block mb-1">
            {getTranslation(currentLanguage, 'compDensity')}
          </span>
          <p className="text-stone-700 leading-relaxed">
            {competitor.estimatedDensityNote}
          </p>
          <a
            href={competitor.searchUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-2 font-bold text-[#2D5A27] underline"
          >
            {getTranslation(currentLanguage, 'c5Search')}
          </a>
        </div>

        {/* Competitor Profile */}
        <div>
          <span className="text-[13px] font-bold uppercase tracking-wider text-stone-800 block mb-1 flex items-center gap-1.5">
            <Shield className="w-3.5 h-3.5 text-stone-600" />
            <span>{getTranslation(currentLanguage, 'compProfile')}</span>
          </span>
          <p className="text-stone-700 bg-[#FAF9F6] p-3 rounded border border-stone-200 leading-relaxed">
            {competitor.competitorProfile}
          </p>
        </div>

        {/* Differentiation Strategy */}
        <div className="bg-[#2D5A27]/5 p-3.5 rounded border border-[#2D5A27]/20">
          <span className="text-[13px] font-bold uppercase tracking-wider text-[#2D5A27] block mb-1 flex items-center gap-1.5">
            <Award className="w-3.5 h-3.5 text-[#2D5A27]" />
            <span>{getTranslation(currentLanguage, 'compDiff')}</span>
          </span>
          <p className="text-stone-900 font-medium leading-relaxed">
            {competitor.differentiationStrategy}
          </p>
        </div>
      </div>
    </div>
  );
};
