import React from 'react';
import { FeasibilityReport, Language } from '../types';
import { formatINR } from '../utils/formatters';
import { formatLocation } from '../data/gujarat/districts';
import { getTranslation } from '../utils/translations';

interface PrintableReportProps {
  report: FeasibilityReport;
  currentLanguage: Language;
}

export const PrintableReport: React.FC<PrintableReportProps> = ({ report, currentLanguage }) => {
  const t = (key: string) => getTranslation(currentLanguage, key);
  const { location, businessCategoryLabel, availableMarginCapital, financialPlan, feasibilityScore } = report;

  return (
    <div className="hidden print:block p-8 bg-white text-stone-900 font-sans text-xs leading-relaxed max-w-4xl mx-auto">
      {/* Header Banner */}
      <div className="border-b-2 border-[#2D5A27] pb-4 mb-6 flex justify-between items-start">
        <div>
          <h1 className="text-xl font-bold text-stone-950 uppercase tracking-tight">
            {t('resultsTitle')}
          </h1>
          <p className="text-xs text-stone-600 mt-1">
            {t('appTitle')} • {t(report.isAiGenerated ? 'resAi' : 'resRules')}
          </p>
        </div>
        <div className="text-right">
          <div className="text-sm font-bold text-[#2D5A27]">
            {t('scTag')}: {feasibilityScore.overallScore}/100
          </div>
          <div className="text-[10px] text-stone-500">{new Date(report.timestamp).toLocaleDateString('en-IN')}</div>
        </div>
      </div>

      {/* Profile Summary Grid */}
      <div className="grid grid-cols-4 gap-3 bg-stone-50 p-3 rounded border border-stone-200 mb-6 text-[11px]">
        <div>
          <span className="font-semibold text-stone-500 block">{t('resLoc')}</span>
          <span className="font-bold text-stone-900">
            {formatLocation(location, currentLanguage)}
          </span>
        </div>
        <div>
          <span className="font-semibold text-stone-500 block">{t('resBiz')}</span>
          <span className="font-bold text-stone-900">{businessCategoryLabel}</span>
        </div>
        <div>
          <span className="font-semibold text-stone-500 block">{t('resOwn')}</span>
          <span className="font-bold text-stone-900">{formatINR(availableMarginCapital)}</span>
        </div>
        <div>
          <span className="font-semibold text-stone-500 block">{t('finProjectCost')}</span>
          <span className="font-bold text-emerald-900">{formatINR(financialPlan.feasibleProjectCost)}</span>
        </div>
      </div>

      {/* Financial Structuring Box */}
      <div className="border border-stone-300 rounded p-4 mb-6">
        <h2 className="text-xs font-bold text-emerald-900 uppercase border-b border-stone-200 pb-1 mb-2">
          {t('finTitle')}
        </h2>
        <div className="grid grid-cols-4 gap-2 text-[11px] mb-3">
          <div>
            <span className="text-stone-500 block">{t('finScheme')}</span>
            <span className="font-bold">{t(financialPlan.schemeCategory === 'Micro Finance Scheme' ? 'schemeMicro' : 'schemeTerm')}</span>
          </div>
          <div>
            <span className="text-stone-500 block">{t('loanWord')}</span>
            <span className="font-bold text-emerald-800">{formatINR(financialPlan.maximumLoan)}</span>
          </div>
          <div>
            <span className="text-stone-500 block">{t('finInterest')}</span>
            <span className="font-bold">{financialPlan.interestRatePercent}% {t('perYear')}</span>
          </div>
          <div>
            <span className="text-stone-500 block">{t('finTenure')} / {t('finMoratorium')}</span>
            <span className="font-bold">
              {financialPlan.tenureYears} {t('yearsWord')} / {financialPlan.moratoriumMonths} {t('monthsWord')}
            </span>
          </div>
        </div>
        <div className="text-[11px] bg-stone-50 p-2 rounded">
          <strong>{t('finEmi')}:</strong> {formatINR(financialPlan.monthlyEmiPostMoratorium)} |{' '}
          <strong>{t('fTotPay')}:</strong> {formatINR(financialPlan.totalPayment)}
        </div>
        <div className="text-[11px] bg-stone-50 p-2 rounded mt-2">
          <strong>{t('finEquipment')}:</strong> {formatINR(financialPlan.equipmentCost)} |{' '}
          <strong>{t('finWorkingCapital')}:</strong> {formatINR(financialPlan.workingCapital)} |{' '}
          <strong>{t('finOperating')}:</strong> {formatINR(financialPlan.monthlyOperatingBudget)}
          {financialPlan.fundingShortfall > 0 && (
            <p className="mt-1">
              {t('finShortfall')
                .replace('{loan}', formatINR(financialPlan.maximumLoan))
                .replace('{amount}', formatINR(financialPlan.fundingShortfall))}
            </p>
          )}
        </div>
        <h3 className="font-bold text-stone-900 mt-3 mb-1">{t('finQuarterlyTitle')}</h3>
        <table className="w-full text-[10px] text-left">
          <thead>
            <tr className="border-b border-stone-300">
              <th>{t('finQuarter')}</th>
              <th>{t('principal')}</th>
              <th>{t('interest')}</th>
              <th>{t('finQuarterPayment')}</th>
              <th>{t('balance')}</th>
            </tr>
          </thead>
          <tbody>
            {financialPlan.quarterlySchedule.map((q) => (
              <tr key={q.quarter} className="border-b border-stone-100">
                <td>{q.quarter}{q.isMoratorium ? ` - ${t('finPhaseMoratorium')}` : ''}</td>
                <td>{formatINR(q.principal)}</td>
                <td>{formatINR(q.interest)}</td>
                <td>{formatINR(q.totalPayment)}</td>
                <td>{formatINR(q.balance)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* 6 Mandatory Components Condensed */}
      <div className="space-y-4">
        {/* Market Reach & Opportunity */}
        <div className="grid grid-cols-2 gap-4">
          <div className="border border-stone-200 p-3 rounded">
            <h3 className="font-bold text-stone-900 border-b pb-1 mb-1">{t('comp1Title')}</h3>
            <p>{report.marketReach.estimatedLocalReach}</p>
            <p>{t('c1Note')}</p>
            <p><strong>{t('comp1Target')}:</strong> {report.marketReach.targetCustomers.join('; ')}</p>
            <p><strong>{t('comp1Channels')}:</strong> {report.marketReach.distributionChannels.join('; ')}</p>
          </div>
          <div className="border border-stone-200 p-3 rounded">
            <h3 className="font-bold text-stone-900 border-b pb-1 mb-1">{t('comp2Title')}</h3>
            <p>{report.opportunityAnalysis.potentialDemand}</p>
            <p>{report.opportunityAnalysis.localOpportunityHighlights}</p>
            <p><strong>{t('comp2Underserved')}:</strong> {report.opportunityAnalysis.underservedNeeds.join('; ')}</p>
          </div>
        </div>

        {/* SWOT Analysis */}
        <div className="border border-stone-200 p-3 rounded">
          <h3 className="font-bold text-stone-900 border-b pb-1 mb-2">{t('comp3Title')}</h3>
          <div className="grid grid-cols-2 gap-2 text-[10px]">
            <div>
              <strong>{t('swotStrengths')}:</strong>
              <ul className="list-disc pl-4">
                {report.swotAnalysis.strengths.map((s, i) => (
                  <li key={i}>{s}</li>
                ))}
              </ul>
            </div>
            <div>
              <strong>{t('swotWeaknesses')}:</strong>
              <ul className="list-disc pl-4">
                {report.swotAnalysis.weaknesses.map((w, i) => (
                  <li key={i}>{w}</li>
                ))}
              </ul>
            </div>
            <div>
              <strong>{t('swotOpportunities')}:</strong>
              <ul className="list-disc pl-4">
                {report.swotAnalysis.opportunities.map((o, i) => (
                  <li key={i}>{o}</li>
                ))}
              </ul>
            </div>
            <div>
              <strong>{t('swotThreats')}:</strong>
              <ul className="list-disc pl-4">
                {report.swotAnalysis.threats.map((t, i) => (
                  <li key={i}>{t}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Threats & Competitors: required parts 4 and 5 */}
        <div className="grid grid-cols-2 gap-4">
          <div className="border border-stone-200 p-3 rounded">
            <h3 className="font-bold text-stone-900 border-b pb-1 mb-1">{t('comp4Title')}</h3>
            <ul className="list-disc pl-4">
              {[
                ...report.threatIdentification.supplyChainRisks,
                ...report.threatIdentification.seasonalRisks,
                ...report.threatIdentification.competitionRisks,
                ...report.threatIdentification.localOperationalRisks,
              ].map((risk, i) => (
                <li key={i}>{risk}</li>
              ))}
            </ul>
          </div>
          <div className="border border-stone-200 p-3 rounded">
            <h3 className="font-bold text-stone-900 border-b pb-1 mb-1">{t('comp5Title')}</h3>
            <p>
              <strong>{t('compLevel')}:</strong>{' '}
              {t(`level${report.competitorMapping.competitionLevel.replace(' ', '')}`)}
            </p>
            <p>{report.competitorMapping.estimatedDensityNote}</p>
            <p><strong>{t('compDiff')}:</strong> {report.competitorMapping.differentiationStrategy}</p>
          </div>
        </div>

        {/* Pricing & Next Steps */}
        <div className="grid grid-cols-2 gap-4">
          <div className="border border-stone-200 p-3 rounded">
            <h3 className="font-bold text-stone-900 border-b pb-1 mb-1">{t('comp6Title')}</h3>
            <p><strong>{t('priceSuggested')}:</strong> {report.productPricing.suggestedPriceRange} {report.productPricing.pricingUnit}</p>
            <p><strong>{t('priceRationale')}:</strong> {report.productPricing.pricingRationale}</p>
          </div>
          <div className="border border-stone-200 p-3 rounded">
            <h3 className="font-bold text-stone-900 border-b pb-1 mb-1">{t('nextStepsTitle')}</h3>
            <ol className="list-decimal pl-4 space-y-1">
              {report.recommendedNextSteps.map((step) => (
                <li key={step.stepNumber}>
                  <strong>{step.title}</strong> ({step.actionableTimeline})
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>

      {/* Footer Notice */}
      <div className="mt-8 pt-4 border-t border-stone-300 text-[10px] text-stone-500 text-center">
        {t('trustNotice2')}
      </div>
    </div>
  );
};
