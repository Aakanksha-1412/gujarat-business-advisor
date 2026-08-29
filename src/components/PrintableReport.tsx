import React from 'react';
import { FeasibilityReport, Language } from '../types';
import { formatINR } from '../utils/formatters';

interface PrintableReportProps {
  report: FeasibilityReport;
  currentLanguage: Language;
}

export const PrintableReport: React.FC<PrintableReportProps> = ({ report }) => {
  const { location, businessCategoryLabel, availableMarginCapital, financialPlan, feasibilityScore } = report;

  return (
    <div className="hidden print:block p-8 bg-white text-stone-900 font-sans text-xs leading-relaxed max-w-4xl mx-auto">
      {/* Header Banner */}
      <div className="border-b-2 border-[#2D5A27] pb-4 mb-6 flex justify-between items-start">
        <div>
          <h1 className="text-xl font-bold text-stone-950 uppercase tracking-tight">
            Gujarat Rural Enterprise Feasibility & Financial Report
          </h1>
          <p className="text-xs text-stone-600 mt-1">
            Generated via AI-Driven Advisory Assistant • Problem Statement P11
          </p>
        </div>
        <div className="text-right">
          <div className="text-sm font-bold text-[#2D5A27]">
            Score: {feasibilityScore.overallScore}/100 ({feasibilityScore.verdictLabel})
          </div>
          <div className="text-[10px] text-stone-500">{new Date(report.timestamp).toLocaleDateString()}</div>
        </div>
      </div>

      {/* Profile Summary Grid */}
      <div className="grid grid-cols-4 gap-3 bg-stone-50 p-3 rounded border border-stone-200 mb-6 text-[11px]">
        <div>
          <span className="font-semibold text-stone-500 block">Location:</span>
          <span className="font-bold text-stone-900">
            {location.village}, {location.taluka}, {location.district}
          </span>
        </div>
        <div>
          <span className="font-semibold text-stone-500 block">Business Category:</span>
          <span className="font-bold text-stone-900">{businessCategoryLabel}</span>
        </div>
        <div>
          <span className="font-semibold text-stone-500 block">Margin Capital (10%):</span>
          <span className="font-bold text-stone-900">{formatINR(availableMarginCapital)}</span>
        </div>
        <div>
          <span className="font-semibold text-stone-500 block">Feasible Project Cost:</span>
          <span className="font-bold text-emerald-900">{formatINR(financialPlan.feasibleProjectCost)}</span>
        </div>
      </div>

      {/* Financial Structuring Box */}
      <div className="border border-stone-300 rounded p-4 mb-6">
        <h2 className="text-xs font-bold text-emerald-900 uppercase border-b border-stone-200 pb-1 mb-2">
          Financial Structuring & Scheme Eligibility (Deterministic Formula)
        </h2>
        <div className="grid grid-cols-4 gap-2 text-[11px] mb-3">
          <div>
            <span className="text-stone-500 block">Scheme Name:</span>
            <span className="font-bold">{financialPlan.schemeName}</span>
          </div>
          <div>
            <span className="text-stone-500 block">Maximum Loan (90%):</span>
            <span className="font-bold text-emerald-800">{formatINR(financialPlan.maximumLoan)}</span>
          </div>
          <div>
            <span className="text-stone-500 block">Interest Rate:</span>
            <span className="font-bold">{financialPlan.interestRatePercent}% p.a.</span>
          </div>
          <div>
            <span className="text-stone-500 block">Tenure / Moratorium:</span>
            <span className="font-bold">
              {financialPlan.tenureYears} Yrs ({financialPlan.moratoriumMonths} Mo Grace)
            </span>
          </div>
        </div>
        <div className="text-[11px] bg-stone-50 p-2 rounded">
          <strong>Monthly EMI (Post-Moratorium):</strong> {formatINR(financialPlan.monthlyEmiPostMoratorium)} |{' '}
          <strong>Total Outflow:</strong> {formatINR(financialPlan.totalPayment)}
        </div>
      </div>

      {/* 6 Mandatory Components Condensed */}
      <div className="space-y-4">
        {/* Market Reach & Opportunity */}
        <div className="grid grid-cols-2 gap-4">
          <div className="border border-stone-200 p-3 rounded">
            <h3 className="font-bold text-stone-900 border-b pb-1 mb-1">1. Market Reach</h3>
            <p><strong>Reach:</strong> {report.marketReach.estimatedLocalReach}</p>
            <p><strong>Radius:</strong> {report.marketReach.coverageRadiusKm}</p>
          </div>
          <div className="border border-stone-200 p-3 rounded">
            <h3 className="font-bold text-stone-900 border-b pb-1 mb-1">2. Opportunity Analysis</h3>
            <p>{report.opportunityAnalysis.potentialDemand}</p>
          </div>
        </div>

        {/* SWOT Analysis */}
        <div className="border border-stone-200 p-3 rounded">
          <h3 className="font-bold text-stone-900 border-b pb-1 mb-2">3. SWOT Analysis</h3>
          <div className="grid grid-cols-2 gap-2 text-[10px]">
            <div>
              <strong>Strengths:</strong>
              <ul className="list-disc pl-4">
                {report.swotAnalysis.strengths.slice(0, 2).map((s, i) => (
                  <li key={i}>{s}</li>
                ))}
              </ul>
            </div>
            <div>
              <strong>Weaknesses:</strong>
              <ul className="list-disc pl-4">
                {report.swotAnalysis.weaknesses.slice(0, 2).map((w, i) => (
                  <li key={i}>{w}</li>
                ))}
              </ul>
            </div>
            <div>
              <strong>Opportunities:</strong>
              <ul className="list-disc pl-4">
                {report.swotAnalysis.opportunities.slice(0, 2).map((o, i) => (
                  <li key={i}>{o}</li>
                ))}
              </ul>
            </div>
            <div>
              <strong>Threats:</strong>
              <ul className="list-disc pl-4">
                {report.swotAnalysis.threats.slice(0, 2).map((t, i) => (
                  <li key={i}>{t}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Pricing & Next Steps */}
        <div className="grid grid-cols-2 gap-4">
          <div className="border border-stone-200 p-3 rounded">
            <h3 className="font-bold text-stone-900 border-b pb-1 mb-1">6. Product Pricing</h3>
            <p><strong>Suggested Range:</strong> {report.productPricing.suggestedPriceRange}</p>
            <p><strong>Rationale:</strong> {report.productPricing.pricingRationale}</p>
          </div>
          <div className="border border-stone-200 p-3 rounded">
            <h3 className="font-bold text-stone-900 border-b pb-1 mb-1">Recommended Next Steps</h3>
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
        Notice: This report is generated for preliminary planning purposes. Formal loan sanctions are subject to bank credit appraisal.
      </div>
    </div>
  );
};
