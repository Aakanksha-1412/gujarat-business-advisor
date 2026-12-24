import React from 'react';
import { ShieldCheck, Info, CheckCircle2 } from 'lucide-react';
import { Language } from '../types';
import { getTranslation } from '../utils/translations';

interface FooterProps {
  currentLanguage: Language;
  onOpenHowItWorks: () => void;
  onTriggerDemo: () => void;
}

export const Footer: React.FC<FooterProps> = ({ currentLanguage, onOpenHowItWorks, onTriggerDemo }) => {
  return (
    <footer className="bg-white text-stone-700 border-t border-stone-200 mt-16 pt-12 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Trust & Safety Banner */}
        <div className="bg-[#FAF9F6] border border-[#2D5A27]/20 rounded-xl p-5 mb-10 shadow-xs">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 mb-3">
            <div className="flex items-center gap-2 text-[#2D5A27] font-bold text-base">
              <ShieldCheck className="w-5 h-5 text-[#2D5A27]" />
              <span className="uppercase tracking-wider text-sm font-bold">{getTranslation(currentLanguage, 'footNotice')}</span>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-stone-700">
            <div className="flex items-start gap-2 bg-white p-3 rounded-lg border border-stone-200 shadow-xs">
              <Info className="w-4 h-4 text-[#2D5A27] shrink-0 mt-0.5" />
              <span>{getTranslation(currentLanguage, 'trustNotice1')}</span>
            </div>
            <div className="flex items-start gap-2 bg-white p-3 rounded-lg border border-stone-200 shadow-xs">
              <CheckCircle2 className="w-4 h-4 text-[#F27D26] shrink-0 mt-0.5" />
              <span>{getTranslation(currentLanguage, 'trustNotice2')}</span>
            </div>
            <div className="flex items-start gap-2 bg-white p-3 rounded-lg border border-stone-200 shadow-xs">
              <Info className="w-4 h-4 text-[#2D5A27] shrink-0 mt-0.5" />
              <span>{getTranslation(currentLanguage, 'trustNotice3')}</span>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-6 border-t border-stone-200 text-sm text-stone-500">
          <div>
            <span className="font-bold text-[#2D5A27]">{getTranslation(currentLanguage, 'appTitle')}</span> • {getTranslation(currentLanguage, 'footProto')}
          </div>
          <div className="flex items-center gap-6">
            <button onClick={onOpenHowItWorks} className="text-[#2D5A27] hover:underline font-bold text-sm uppercase tracking-wider cursor-pointer">
              {getTranslation(currentLanguage, 'heroCtaHowItWorks')}
            </button>
            <button onClick={onTriggerDemo} className="text-[#F27D26] hover:underline font-bold text-sm uppercase tracking-wider cursor-pointer">
              {getTranslation(currentLanguage, 'homeDemoBtn')}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
