import React from 'react';
import { MapPin, TrendingUp, Landmark, FileText, ArrowRight } from 'lucide-react';
import { Language } from '../types';
import { getTranslation } from '../utils/translations';

interface StepIndicatorProps {
  currentLanguage: Language;
  currentStep?: 1 | 2 | 3 | 4;
  interactive?: boolean;
}

export const StepIndicator: React.FC<StepIndicatorProps> = ({ currentLanguage, currentStep = 1 }) => {
  const steps = [
    {
      num: 1,
      icon: MapPin,
      title: getTranslation(currentLanguage, 'step1Title'),
      desc: getTranslation(currentLanguage, 'step1Desc'),
    },
    {
      num: 2,
      icon: TrendingUp,
      title: getTranslation(currentLanguage, 'step2Title'),
      desc: getTranslation(currentLanguage, 'step2Desc'),
    },
    {
      num: 3,
      icon: Landmark,
      title: getTranslation(currentLanguage, 'step3Title'),
      desc: getTranslation(currentLanguage, 'step3Desc'),
    },
    {
      num: 4,
      icon: FileText,
      title: getTranslation(currentLanguage, 'step4Title'),
      desc: getTranslation(currentLanguage, 'step4Desc'),
    },
  ];

  return (
    <div className="w-full">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {steps.map((s, idx) => {
          const Icon = s.icon;
          const isActive = currentStep === s.num;
          const isPassed = currentStep > s.num;

          return (
            <div
              key={s.num}
              className={`relative rounded-xl p-4 transition-all duration-200 border ${
                isActive
                  ? 'bg-[#2D5A27]/5 border-[#2D5A27] shadow-xs'
                  : isPassed
                  ? 'bg-white border-stone-200 shadow-xs'
                  : 'bg-white border-stone-200 opacity-80'
              }`}
            >
              <div className="flex items-center gap-3 mb-2">
                <div
                  className={`w-8 h-8 rounded flex items-center justify-center font-bold text-sm shrink-0 ${
                    isActive
                      ? 'bg-[#2D5A27] text-white'
                      : isPassed
                      ? 'bg-[#2D5A27]/10 text-[#2D5A27]'
                      : 'bg-stone-100 text-stone-600'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                </div>
                <span className="font-bold text-base text-stone-900 leading-snug">
                  {s.title}
                </span>
              </div>
              <p className="text-sm text-stone-600 leading-relaxed pl-1">
                {s.desc}
              </p>

              {/* Step connector arrow for desktop */}
              {idx < steps.length - 1 && (
                <div className="hidden lg:block absolute -right-3 top-1/2 -translate-y-1/2 z-10 text-stone-400 bg-white rounded-full p-0.5 border border-stone-200 shadow-xs">
                  <ArrowRight className="w-3 h-3" />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
