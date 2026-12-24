import React from 'react';
import { Landmark, Globe, Sparkles, Scale, BookOpen, Layers } from 'lucide-react';
import { Language } from '../types';
import { getTranslation } from '../utils/translations';

interface NavbarProps {
  currentLanguage: Language;
  onLanguageChange: (lang: Language) => void;
  onOpenHowItWorks: () => void;
  onOpenCompare: () => void;
  onTriggerDemo: () => void;
  onNavigateHome: () => void;
  activeView: 'home' | 'form' | 'results';
}

export const Navbar: React.FC<NavbarProps> = ({
  currentLanguage,
  onLanguageChange,
  onOpenHowItWorks,
  onOpenCompare,
  onTriggerDemo,
  onNavigateHome,
  activeView,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-[#2D5A27] text-white border-b-4 border-[#F27D26] shadow-md">
      {/* Top micro banner */}
      <div className="bg-[#1F401B] text-emerald-100 text-sm px-4 py-1.5 flex items-center justify-between border-b border-[#2D5A27]/60 font-medium">
        <div className="flex items-center gap-2 max-w-7xl mx-auto w-full">
          <span className="inline-flex items-center gap-1.5 bg-[#F27D26]/20 text-[#F27D26] px-2 py-0.5 rounded text-[13px] font-bold border border-[#F27D26]/30">
            {getTranslation(currentLanguage, 'navTag')}
          </span>
          <span className="hidden sm:inline text-stone-200 text-sm">
            {getTranslation(currentLanguage, 'navBanner')}
          </span>
          <div className="ml-auto flex items-center gap-3">
            <button
              onClick={onTriggerDemo}
              className="text-[#F27D26] hover:text-amber-300 underline text-sm font-bold flex items-center gap-1 cursor-pointer transition-colors"
              title={getTranslation(currentLanguage, 'homeDemoTitle')}
            >
              <Sparkles className="w-3.5 h-3.5 text-[#F27D26]" />
              <span>{getTranslation(currentLanguage, 'homeDemoBtn')}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-16 py-2 flex flex-wrap items-center justify-between gap-2">
        {/* Brand */}
        <button
          onClick={onNavigateHome}
          className="flex items-center gap-3 text-left group focus:outline-none cursor-pointer"
        >
          <div className="w-9 h-9 rounded bg-white text-[#2D5A27] flex items-center justify-center font-black text-lg shadow-sm group-hover:scale-105 transition-transform">
            <span>G</span>
          </div>
          <div>
            <div className="text-sm sm:text-lg font-bold tracking-tight text-white flex items-center gap-2 leading-tight">
              <span>{getTranslation(currentLanguage, 'appTitle')}</span>
              <span className="hidden md:inline-block text-[13px] uppercase tracking-wider px-1.5 py-0.5 bg-[#1F401B] text-emerald-300 rounded border border-[#2D5A27]">
                P11 Advisory
              </span>
            </div>
            <p className="text-[13px] text-emerald-200/80 hidden sm:block">
              {getTranslation(currentLanguage, 'navSub')}
            </p>
          </div>
        </button>

        {/* Actions & Language Selector */}
        <div className="flex items-center gap-2 sm:gap-4">
          <button
            onClick={onOpenCompare}
            className="hidden md:flex items-center gap-1.5 text-sm font-semibold text-emerald-100 hover:text-white px-3 py-1.5 rounded bg-[#1F401B] hover:bg-[#163013] border border-[#2D5A27]/60 transition-colors cursor-pointer"
          >
            <Scale className="w-3.5 h-3.5 text-[#F27D26]" />
            <span>{getTranslation(currentLanguage, 'btnCompareBusinesses')}</span>
          </button>

          <button
            onClick={onOpenHowItWorks}
            className="hidden sm:flex items-center gap-1.5 text-sm font-semibold text-emerald-100 hover:text-white px-3 py-1.5 rounded bg-[#1F401B] hover:bg-[#163013] border border-[#2D5A27]/60 transition-colors cursor-pointer"
          >
            <BookOpen className="w-3.5 h-3.5 text-emerald-300" />
            <span>{getTranslation(currentLanguage, 'heroCtaHowItWorks')}</span>
          </button>

          {/* Language Selector Pill */}
          <div className="flex items-center bg-[#1F401B] rounded px-1 py-1 border border-[#2D5A27]">
            {(['en', 'gu', 'hi'] as Language[]).map((lang) => (
              <button
                key={lang}
                onClick={() => onLanguageChange(lang)}
                className={`px-3 py-1 text-sm font-semibold rounded transition-all cursor-pointer ${
                  currentLanguage === lang
                    ? 'bg-[#2D5A27] text-white shadow-sm'
                    : 'text-white/70 hover:text-white'
                }`}
              >
                {lang === 'en' ? 'ENGLISH' : lang === 'gu' ? 'ગુજરાતી' : 'हिन्दी'}
              </button>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
};
