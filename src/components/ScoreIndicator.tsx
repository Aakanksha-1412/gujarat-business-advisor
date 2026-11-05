import React from 'react';
import { CheckCircle2, AlertTriangle, HelpCircle, TrendingUp, Sparkles } from 'lucide-react';
import { FeasibilityScores, Language } from '../types';
import { getTranslation } from '../utils/translations';

interface ScoreIndicatorProps {
  scores: FeasibilityScores;
  currentLanguage: Language;
}

export const ScoreIndicator: React.FC<ScoreIndicatorProps> = ({ scores, currentLanguage }) => {
  const {
    overallScore,
    demandScore,
    competitionScore,
    budgetFitScore,
    marketOpportunityScore,
    riskScore,
    pricingOpportunityScore,
    reasonsForScore,
  } = scores;

  // Determine verdict from overall feasibility score
  let badgeColor = 'bg-[#2D5A27] text-white';
  let verdictKey = 'badgeGoodPotential';

  if (overallScore < 60) {
    badgeColor = 'bg-red-600 text-white';
    verdictKey = 'badgeNotFeasible';
  } else if (overallScore < 75) {
    badgeColor = 'bg-[#F27D26] text-white';
    verdictKey = 'badgeModerate';
  }
  const displayVerdict = getTranslation(currentLanguage, verdictKey);

  const dimensions = [
    { label: getTranslation(currentLanguage, 'scoreDemand'), val: demandScore, color: 'bg-[#2D5A27]' },
    { label: getTranslation(currentLanguage, 'scoreBudgetFit'), val: budgetFitScore, color: 'bg-[#F27D26]' },
    { label: getTranslation(currentLanguage, 'scoreOpportunity'), val: marketOpportunityScore, color: 'bg-[#2D5A27]' },
    { label: getTranslation(currentLanguage, 'scorePricing'), val: pricingOpportunityScore, color: 'bg-[#F27D26]' },
    { label: getTranslation(currentLanguage, 'scoreCompetition'), val: competitionScore, color: 'bg-stone-700' },
    { label: getTranslation(currentLanguage, 'scoreRisk'), val: riskScore, color: 'bg-[#F27D26]' },
  ];

  return (
    <div className="bg-white rounded-xl border border-stone-200 border-t-4 border-t-[#2D5A27] p-6 sm:p-8 shadow-xs">
      {/* Top Banner with Score Gauge */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-6 border-b border-stone-200">
        <div className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-5">
          {/* Circular Score Badge with Geometric Ring */}
          <div className="relative w-28 h-28 flex items-center justify-center rounded-full bg-[#FAF9F6] border-4 border-[#2D5A27] border-r-transparent rotate-45 shadow-inner shrink-0">
            <div className="text-center -rotate-45">
              <span className="text-3xl sm:text-4xl font-extrabold text-[#2D5A27] tracking-tight">
                {overallScore}
              </span>
              <span className="text-[10px] font-bold text-stone-500 block -mt-1 uppercase tracking-wider">/ 100</span>
            </div>
          </div>

          <div>
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 mb-1.5">
              <span className={`px-3 py-1 text-xs font-bold uppercase tracking-wider rounded ${badgeColor}`}>
                {displayVerdict}
              </span>
              <span className="text-[10px] uppercase font-bold tracking-widest text-[#2D5A27] bg-[#2D5A27]/10 px-2 py-0.5 rounded border border-[#2D5A27]/20">
                P11 Advisory Score
              </span>
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-stone-900">
              {getTranslation(currentLanguage, 'feasibilityScoreTitle')}
            </h3>
            <p className="text-xs text-stone-600 max-w-md">
              Synthesized from local consumer density, supply clusters, financial margin fit, and seasonal volatility.
            </p>
          </div>
        </div>

        {/* Prototype scoring notice */}
        <div className="bg-[#FAF9F6] border border-stone-200 rounded p-3 text-[11px] text-stone-600 max-w-xs text-left">
          <div className="flex items-center gap-1 font-bold text-stone-900 mb-1 uppercase tracking-wider text-[10px]">
            <Sparkles className="w-3.5 h-3.5 text-[#F27D26]" />
            <span>Prototype Design Enhancement</span>
          </div>
          Weighted multi-criteria score modeled for this hackathon assistant to illustrate feasibility interpretability.
        </div>
      </div>

      {/* Dimensional Breakdown Bar Chart */}
      <div className="py-6 border-b border-stone-200">
        <h4 className="text-xs font-bold uppercase tracking-wider text-stone-700 mb-4 flex items-center gap-2">
          <TrendingUp className="w-4 h-4 text-[#2D5A27]" />
          <span>{getTranslation(currentLanguage, 'scoreBreakdownTitle')}</span>
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-4">
          {dimensions.map((dim, idx) => (
            <div key={idx} className="bg-stone-50/80 p-3 rounded border border-stone-200">
              <div className="flex justify-between items-center text-xs mb-1.5 font-medium">
                <span className="text-stone-800">{dim.label}</span>
                <span className="font-bold text-stone-900">{dim.val}%</span>
              </div>
              <div className="w-full bg-stone-200 h-2 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${dim.color}`}
                  style={{ width: `${dim.val}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* "Why this score?" Explanation */}
      <div className="pt-6">
        <h4 className="text-xs font-bold uppercase tracking-wider text-stone-900 mb-3 flex items-center gap-2">
          <HelpCircle className="w-4 h-4 text-[#2D5A27]" />
          <span>{getTranslation(currentLanguage, 'whyThisScore')}</span>
        </h4>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Positive Drivers */}
          <div className="bg-[#2D5A27]/5 border border-[#2D5A27]/20 rounded-xl p-4">
            <div className="text-xs font-bold text-[#2D5A27] uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#2D5A27]" />
              <span>{getTranslation(currentLanguage, 'positivesTitle')}</span>
            </div>
            <ul className="space-y-2 text-xs text-stone-800">
              {reasonsForScore.positive.map((reason, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-[#2D5A27] font-bold">✓</span>
                  <span>{reason}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Key Cautions */}
          <div className="bg-[#F27D26]/5 border border-[#F27D26]/20 rounded-xl p-4">
            <div className="text-xs font-bold text-[#F27D26] uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <AlertTriangle className="w-4 h-4 text-[#F27D26]" />
              <span>{getTranslation(currentLanguage, 'cautionsTitle')}</span>
            </div>
            <ul className="space-y-2 text-xs text-stone-800">
              {reasonsForScore.cautions.map((caution, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-[#F27D26] font-bold">⚠</span>
                  <span>{caution}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
