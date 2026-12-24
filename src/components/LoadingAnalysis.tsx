import React, { useEffect, useState } from 'react';
import { CheckCircle2, Loader2, Sparkles, Database, Landmark, ShieldAlert, TrendingUp } from 'lucide-react';
import { Language } from '../types';
import { getTranslation } from '../utils/translations';

interface LoadingAnalysisProps {
  currentLanguage: Language;
  onComplete?: () => void;
}

export const LoadingAnalysis: React.FC<LoadingAnalysisProps> = ({ currentLanguage }) => {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    { text: getTranslation(currentLanguage, 'loadingStep1'), icon: Database },
    { text: getTranslation(currentLanguage, 'loadingStep2'), icon: Sparkles },
    { text: getTranslation(currentLanguage, 'loadingStep3'), icon: TrendingUp },
    { text: getTranslation(currentLanguage, 'loadingStep4'), icon: TrendingUp },
    { text: getTranslation(currentLanguage, 'loadingStep5'), icon: ShieldAlert },
    { text: getTranslation(currentLanguage, 'loadingStep6'), icon: Landmark },
    { text: getTranslation(currentLanguage, 'loadingStep7'), icon: CheckCircle2 },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStep((prev) => {
        if (prev < steps.length - 1) {
          return prev + 1;
        }
        return prev;
      });
    }, 450);

    return () => clearInterval(interval);
  }, [steps.length]);

  return (
    <div className="max-w-2xl mx-auto my-12 p-8 bg-white rounded-xl border border-stone-200 border-t-4 border-t-[#2D5A27] shadow-sm text-center">
      {/* Header */}
      <div className="inline-flex items-center justify-center w-14 h-14 rounded-lg bg-[#2D5A27]/10 text-[#2D5A27] mb-4">
        <Loader2 className="w-7 h-7 animate-spin text-[#2D5A27]" />
      </div>

      <h2 className="text-lg sm:text-xl font-bold uppercase tracking-wider text-stone-900 mb-1">
        {getTranslation(currentLanguage, 'loadingHeader')}
      </h2>
      <p className="text-xs text-stone-600 mb-8 max-w-md mx-auto">
        {getTranslation(currentLanguage, 'loadingSub')}
      </p>

      {/* Checklist items */}
      <div className="space-y-2.5 text-left max-w-lg mx-auto bg-[#FAF9F6] p-4 rounded-xl border border-stone-200">
        {steps.map((step, idx) => {
          const isDone = idx < activeStep;
          const isCurrent = idx === activeStep;

          return (
            <div
              key={idx}
              className={`flex items-center justify-between p-2 rounded transition-all duration-300 ${
                isCurrent
                  ? 'bg-white border border-[#2D5A27] font-bold text-stone-900 shadow-xs'
                  : isDone
                  ? 'text-stone-800'
                  : 'text-stone-400 opacity-60'
              }`}
            >
              <div className="flex items-center gap-3">
                {isDone ? (
                  <CheckCircle2 className="w-4 h-4 text-[#2D5A27] shrink-0" />
                ) : isCurrent ? (
                  <Loader2 className="w-4 h-4 text-[#F27D26] animate-spin shrink-0" />
                ) : (
                  <div className="w-4 h-4 rounded-full border border-stone-300 shrink-0" />
                )}
                <span className="text-xs font-medium">{step.text}</span>
              </div>

              {isDone && (
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#2D5A27] bg-[#2D5A27]/10 px-1.5 py-0.5 rounded border border-[#2D5A27]/20">
                  {getTranslation(currentLanguage, 'loadDone')}
                </span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
