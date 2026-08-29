import React from 'react';
import { ArrowRight, Sparkles, Landmark, ShieldCheck, TrendingUp, Users, Scale, BookOpen, Layers } from 'lucide-react';
import { Language } from '../types';
import { getTranslation } from '../utils/translations';
import { StepIndicator } from './StepIndicator';

interface HomePageProps {
  currentLanguage: Language;
  onStartAnalysis: () => void;
  onTriggerDemo: () => void;
  onOpenHowItWorks: () => void;
  onOpenCompare: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  currentLanguage,
  onStartAnalysis,
  onTriggerDemo,
  onOpenHowItWorks,
  onOpenCompare,
}) => {
  return (
    <div className="space-y-12 pb-12">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-[#2D5A27] text-white pt-12 pb-16 px-4 sm:px-6 lg:px-8 border-b-4 border-[#F27D26] shadow-sm">
        {/* Subtle decorative geometric background */}
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#F27D26_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none" />

        <div className="max-w-5xl mx-auto relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded text-[11px] font-bold uppercase tracking-widest bg-[#1F401B] text-[#F27D26] border border-[#F27D26]/40 mb-6">
            <Sparkles className="w-3.5 h-3.5 text-[#F27D26]" />
            <span>Problem Statement P11 • Gujarat Rural Enterprise Innovation</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white max-w-4xl mx-auto leading-tight">
            {getTranslation(currentLanguage, 'appTitle')}
          </h1>

          <p className="text-base sm:text-lg text-emerald-100 font-medium max-w-3xl mx-auto mt-4 leading-relaxed">
            {getTranslation(currentLanguage, 'appSubtitle')}
          </p>

          <p className="text-xs sm:text-sm text-stone-200 max-w-2xl mx-auto mt-2 leading-relaxed">
            {getTranslation(currentLanguage, 'appShortDesc')}
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 mt-8">
            <button
              onClick={onStartAnalysis}
              className="px-6 py-3.5 rounded bg-[#F27D26] hover:brightness-110 text-white font-bold text-xs uppercase tracking-wider shadow-lg flex items-center gap-2 transition-all hover:scale-105 cursor-pointer"
            >
              <span>{getTranslation(currentLanguage, 'heroCtaStart')}</span>
              <ArrowRight className="w-4 h-4 text-white" />
            </button>

            <button
              onClick={onTriggerDemo}
              className="px-5 py-3.5 rounded bg-[#1F401B] hover:bg-[#163013] text-[#F27D26] font-bold text-xs uppercase tracking-wider border border-[#F27D26]/40 flex items-center gap-2 transition-all cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-[#F27D26]" />
              <span>{getTranslation(currentLanguage, 'heroCtaDemo')}</span>
            </button>

            <button
              onClick={onOpenHowItWorks}
              className="px-5 py-3.5 rounded bg-[#1F401B]/80 hover:bg-[#163013] text-emerald-100 font-bold text-xs uppercase tracking-wider border border-[#2D5A27] flex items-center gap-2 transition-all cursor-pointer"
            >
              <BookOpen className="w-4 h-4 text-emerald-300" />
              <span>{getTranslation(currentLanguage, 'heroCtaHowItWorks')}</span>
            </button>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* 4-STEP FLOW */}
        <section className="bg-white rounded-xl border border-stone-200 border-t-4 border-t-[#2D5A27] p-6 sm:p-8 shadow-xs">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#2D5A27] bg-[#2D5A27]/10 px-2.5 py-1 rounded border border-[#2D5A27]/20">
              Simple 4-Step Process
            </span>
            <h2 className="text-xl sm:text-2xl font-bold text-stone-900 mt-2">
              From Location Input to Bank-Ready Feasibility Plan
            </h2>
          </div>

          <StepIndicator currentLanguage={currentLanguage} currentStep={1} />
        </section>

        {/* 4 CORE CAPABILITIES GRID */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white rounded-xl border border-stone-200 border-t-2 border-t-[#2D5A27] p-6 shadow-xs hover:shadow-md transition-shadow">
            <div className="w-10 h-10 rounded bg-[#2D5A27]/10 text-[#2D5A27] flex items-center justify-center font-bold mb-4">
              <TrendingUp className="w-5 h-5" />
            </div>
            <span className="text-[10px] uppercase tracking-widest text-[#2D5A27] font-bold block mb-1">
              GEO INTEL
            </span>
            <h3 className="text-base font-bold text-stone-900 mb-2">
              Hyper-Local Market Analysis
            </h3>
            <p className="text-xs text-stone-600 leading-relaxed">
              Considers Gujarat district agricultural output, taluka commercial clusters, and village road infrastructure.
            </p>
          </div>

          <div className="bg-white rounded-xl border border-stone-200 border-t-2 border-t-[#2D5A27] p-6 shadow-xs hover:shadow-md transition-shadow">
            <div className="w-10 h-10 rounded bg-[#F27D26]/10 text-[#F27D26] flex items-center justify-center font-bold mb-4">
              <Landmark className="w-5 h-5" />
            </div>
            <span className="text-[10px] uppercase tracking-widest text-[#F27D26] font-bold block mb-1">
              DETERMINISTIC
            </span>
            <h3 className="text-base font-bold text-stone-900 mb-2">
              90% Loan Financial Engine
            </h3>
            <p className="text-xs text-stone-600 leading-relaxed">
              Deterministic calculations structure your 10% margin into project cost, calculate 90% loan eligibility and EMI.
            </p>
          </div>

          <div className="bg-white rounded-xl border border-stone-200 border-t-2 border-t-[#2D5A27] p-6 shadow-xs hover:shadow-md transition-shadow">
            <div className="w-10 h-10 rounded bg-[#2D5A27]/10 text-[#2D5A27] flex items-center justify-center font-bold mb-4">
              <Scale className="w-5 h-5" />
            </div>
            <span className="text-[10px] uppercase tracking-widest text-[#2D5A27] font-bold block mb-1">
              COMPREHENSIVE
            </span>
            <h3 className="text-base font-bold text-stone-900 mb-2">
              6 Feasibility Dimensions
            </h3>
            <p className="text-xs text-stone-600 leading-relaxed">
              Complete evaluation covering Market Reach, Opportunities, SWOT, Threats, Competitor Mapping, and Pricing.
            </p>
          </div>

          <div className="bg-white rounded-xl border border-stone-200 border-t-2 border-t-[#2D5A27] p-6 shadow-xs hover:shadow-md transition-shadow">
            <div className="w-10 h-10 rounded bg-[#F27D26]/10 text-[#F27D26] flex items-center justify-center font-bold mb-4">
              <Users className="w-5 h-5" />
            </div>
            <span className="text-[10px] uppercase tracking-widest text-[#F27D26] font-bold block mb-1">
              TRILINGUAL
            </span>
            <h3 className="text-base font-bold text-stone-900 mb-2">
              Multilingual Gujarati / Hindi
            </h3>
            <p className="text-xs text-stone-600 leading-relaxed">
              Full native translations ensure rural entrepreneurs understand the report in Gujarati, Hindi, or English.
            </p>
          </div>
        </section>

        {/* QUICK DEMO PREVIEW CARD */}
        <section className="bg-white rounded-xl border border-[#2D5A27]/20 border-l-4 border-l-[#F27D26] p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xs">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[10px] font-bold text-[#F27D26] uppercase tracking-widest mb-2">
              <Sparkles className="w-4 h-4 text-[#F27D26]" />
              <span>Instant Hackathon Evaluation Example</span>
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-stone-900">
              Anand District • Dairy Farming • ₹1,00,000 Margin Capital
            </h3>
            <p className="text-xs text-stone-600 max-w-xl mt-1 leading-relaxed">
              See how the assistant analyzes local AMUL cooperative collection hubs, structures ₹10 Lakh total project cost, and maps 90% loan eligibility under the Term Loan Scheme.
            </p>
          </div>

          <button
            onClick={onTriggerDemo}
            className="px-6 py-3 rounded bg-[#2D5A27] hover:bg-[#1F401B] text-white font-bold text-xs uppercase tracking-wider shadow-sm shrink-0 flex items-center gap-2 cursor-pointer transition-all hover:scale-105"
          >
            <span>Run Anand Demo Now</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </section>
      </div>
    </div>
  );
};
