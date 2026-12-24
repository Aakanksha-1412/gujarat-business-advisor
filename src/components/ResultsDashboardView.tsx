import React from 'react';
import { Printer, Scale, Edit3, ArrowLeft, Download, CheckCircle, MapPin, Building, IndianRupee, Sparkles } from 'lucide-react';
import { FeasibilityReport, Language, UserInputFormState } from '../types';
import { getTranslation } from '../utils/translations';
import { ScoreIndicator } from './ScoreIndicator';
import { FinancialDashboard } from './FinancialDashboard';
import { MarketReachCard } from './MarketReachCard';
import { OpportunityCard } from './OpportunityCard';
import { SWOTGrid } from './SWOTGrid';
import { ThreatsCard } from './ThreatsCard';
import { CompetitorMappingCard } from './CompetitorMappingCard';
import { PricingCard } from './PricingCard';
import { NextStepsCard } from './NextStepsCard';
import { PrintableReport } from './PrintableReport';
import { SummaryCard } from './SummaryCard';
import { AskAdvisorCard } from './AskAdvisorCard';

interface ResultsDashboardViewProps {
  report: FeasibilityReport;
  input: UserInputFormState;
  currentLanguage: Language;
  onEditInputs: () => void;
  onOpenCompare: () => void;
}

export const ResultsDashboardView: React.FC<ResultsDashboardViewProps> = ({
  report,
  input,
  currentLanguage,
  onEditInputs,
  onOpenCompare,
}) => {
  const handlePrint = () => {
    window.print();
  };

  const { financialPlan, feasibilityScore } = report;

  return (
    <div className="max-w-6xl mx-auto py-8 px-4 sm:px-6">
      {/* Printable template for browser print/PDF */}
      <PrintableReport report={report} currentLanguage={currentLanguage} />

      {/* Screen Layout */}
      <div className="print:hidden space-y-8">
        {/* Top Control Bar */}
        <div className="bg-white rounded-xl border border-stone-200 border-t-4 border-t-[#2D5A27] p-4 sm:p-6 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="shrink-0 px-2 py-0.5 rounded text-[13px] font-bold uppercase tracking-widest bg-[#2D5A27]/10 text-[#2D5A27] border border-[#2D5A27]/20">
                {getTranslation(currentLanguage, 'resTag')}
              </span>
              <span className="text-sm text-stone-500">
                {getTranslation(currentLanguage, report.isAiGenerated ? 'resAi' : 'resRules')} • {new Date(report.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </span>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold text-stone-900 tracking-tight">
              {getTranslation(currentLanguage, 'resultsTitle')}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2 sm:gap-3 w-full md:w-auto">
            <button
              onClick={onEditInputs}
              className="flex-1 sm:flex-none px-3.5 py-2 text-sm font-bold uppercase tracking-wider text-stone-700 bg-stone-100 hover:bg-stone-200 rounded border border-stone-300 transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Edit3 className="w-4 h-4 shrink-0" />
              <span>{getTranslation(currentLanguage, 'btnEditInputs')}</span>
            </button>

            <button
              onClick={onOpenCompare}
              className="flex-1 sm:flex-none px-3.5 py-2 text-sm font-bold uppercase tracking-wider text-[#2D5A27] bg-[#2D5A27]/10 hover:bg-[#2D5A27]/20 rounded border border-[#2D5A27]/30 transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Scale className="w-4 h-4 shrink-0 text-[#F27D26]" />
              <span>{getTranslation(currentLanguage, 'btnCompareBusinesses')}</span>
            </button>

            <button
              onClick={handlePrint}
              className="flex-1 sm:flex-none px-4 py-2 text-sm font-bold uppercase tracking-wider text-white bg-[#F27D26] hover:brightness-110 rounded shadow-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Printer className="w-4 h-4 shrink-0" />
              <span>{getTranslation(currentLanguage, 'btnDownloadPdf')}</span>
            </button>
          </div>
        </div>

        <SummaryCard report={report} currentLanguage={currentLanguage} />

        {/* 1. FEASIBILITY SCORE & REASONS */}
        <ScoreIndicator scores={feasibilityScore} currentLanguage={currentLanguage} />

        {/* 2. DETERMINISTIC FINANCIAL STRUCTURING & REPAYMENT */}
        <FinancialDashboard financialPlan={financialPlan} currentLanguage={currentLanguage} />

        {/* 3. 6 CORE FEASIBILITY COMPONENTS */}
        <div className="space-y-6">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-5 bg-[#2D5A27] rounded-sm"></span>
            <h2 className="text-sm font-bold uppercase tracking-wider text-stone-900">
              {getTranslation(currentLanguage, 'resSix')}
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Component 1: Market Reach */}
            <MarketReachCard marketReach={report.marketReach} currentLanguage={currentLanguage} />

            {/* Component 2: Opportunity Analysis */}
            <OpportunityCard opportunity={report.opportunityAnalysis} currentLanguage={currentLanguage} />
          </div>

          {/* Component 3: SWOT Analysis (4 Quadrants) */}
          <SWOTGrid swot={report.swotAnalysis} currentLanguage={currentLanguage} />

          {/* Component 4: Threat Identification */}
          <ThreatsCard threats={report.threatIdentification} currentLanguage={currentLanguage} />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Component 5: Competitor Mapping */}
            <CompetitorMappingCard competitor={report.competitorMapping} currentLanguage={currentLanguage} />

            {/* Component 6: Product Pricing */}
            <PricingCard pricing={report.productPricing} currentLanguage={currentLanguage} />
          </div>
        </div>

        {/* Free-text questions */}
        <AskAdvisorCard input={input} currentLanguage={currentLanguage} />

        {/* 4. RECOMMENDED NEXT STEPS */}
        <NextStepsCard steps={report.recommendedNextSteps} currentLanguage={currentLanguage} />

        {/* Bottom CTA & DIC Notice */}
        <div className="bg-white border border-stone-200 border-t-2 border-t-[#2D5A27] rounded-xl p-6 text-center space-y-4 shadow-xs">
          <h3 className="text-base font-bold text-stone-900">
            {getTranslation(currentLanguage, 'resReady')}
          </h3>
          <p className="text-sm text-stone-600 max-w-xl mx-auto">
            {getTranslation(currentLanguage, 'resReadyDesc')}
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <button
              onClick={handlePrint}
              className="px-6 py-2.5 text-sm font-bold uppercase tracking-wider text-white bg-[#F27D26] hover:brightness-110 rounded shadow-xs transition-colors flex items-center gap-2 cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              <span>{getTranslation(currentLanguage, 'btnDownloadPdf')}</span>
            </button>
            <button
              onClick={onOpenCompare}
              className="px-6 py-2.5 text-sm font-bold uppercase tracking-wider text-[#2D5A27] bg-[#2D5A27]/10 hover:bg-[#2D5A27]/20 border border-[#2D5A27]/30 rounded transition-colors flex items-center gap-2 cursor-pointer"
            >
              <Scale className="w-4 h-4 text-[#F27D26]" />
              <span>{getTranslation(currentLanguage, 'btnCompareBusinesses')}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
