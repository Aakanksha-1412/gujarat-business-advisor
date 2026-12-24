import React from 'react';
import { AlertTriangle, ArrowRight } from 'lucide-react';
import { FeasibilityReport, Language } from '../types';
import { formatINR } from '../utils/formatters';
import { getTranslation } from '../utils/translations';
import { formatLocation } from '../data/gujarat/districts';
import { getVerdict } from './ScoreIndicator';

interface SummaryCardProps {
  report: FeasibilityReport;
  currentLanguage: Language;
}

/** The main answer of the report, readable in a few seconds. */
export const SummaryCard: React.FC<SummaryCardProps> = ({ report, currentLanguage }) => {
  const t = (key: string) => getTranslation(currentLanguage, key);
  const { financialPlan: plan, feasibilityScore, recommendedNextSteps } = report;
  const verdict = getVerdict(feasibilityScore.overallScore);

  const amounts = [
    { label: t('resOwn'), value: report.availableMarginCapital },
    { label: t('sumLoan'), value: plan.maximumLoan },
    { label: t('sumCost'), value: plan.feasibleProjectCost },
    {
      label: t('sumEmi'),
      value: plan.monthlyEmiPostMoratorium,
      note: t('sumFrom').replace('{month}', String(plan.moratoriumMonths + 1)),
    },
  ];

  return (
    <section className="bg-[#2D5A27] text-white rounded-xl p-5 sm:p-6 border border-[#1F401B] shadow-sm space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-lg sm:text-xl font-bold">{t('sumTitle')}</h2>
          <p className="text-base text-emerald-100 break-words">
            {report.businessCategoryLabel} • {formatLocation(report.location, currentLanguage)}
          </p>
        </div>
        <span className={`px-3 py-1.5 rounded text-base font-bold border border-white/40 ${verdict.color}`}>
          {t(verdict.key)} • {feasibilityScore.overallScore}/100
        </span>
      </div>

      <dl className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {amounts.map(({ label, value, note }) => (
          <div key={label}>
            <dt className="text-sm text-emerald-100">{label}</dt>
            <dd className="text-lg sm:text-xl font-extrabold">{formatINR(value)}</dd>
            {note && <dd className="text-sm text-emerald-100">{note}</dd>}
          </div>
        ))}
      </dl>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-base text-stone-900">
        <div className="bg-white rounded-lg p-4">
          <h3 className="font-bold flex items-center gap-2 mb-1">
            <AlertTriangle className="w-5 h-5 text-[#F27D26] shrink-0" />
            {t('sumRisk')}
          </h3>
          <p>{report.mainRisk}</p>
        </div>
        <div className="bg-white rounded-lg p-4">
          <h3 className="font-bold flex items-center gap-2 mb-1">
            <ArrowRight className="w-5 h-5 text-[#2D5A27] shrink-0" />
            {t('sumFirst')}
          </h3>
          <p>{recommendedNextSteps[0].description}</p>
        </div>
      </div>
    </section>
  );
};
