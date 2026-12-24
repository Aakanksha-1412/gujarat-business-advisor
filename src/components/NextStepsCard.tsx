import React from 'react';
import { Calendar, CheckCircle2, ArrowRight, FileCheck } from 'lucide-react';
import { RecommendedNextStep, Language } from '../types';
import { getTranslation } from '../utils/translations';

interface NextStepsCardProps {
  steps: RecommendedNextStep[];
  currentLanguage: Language;
}

export const NextStepsCard: React.FC<NextStepsCardProps> = ({ steps, currentLanguage }) => {
  return (
    <div className="bg-white rounded-xl border border-stone-200 border-t-4 border-t-[#2D5A27] p-6 sm:p-8 shadow-xs">
      <div className="flex items-center justify-between pb-4 mb-6 border-b border-stone-200">
        <div>
          <h3 className="text-base font-bold uppercase tracking-wider text-stone-900">
            {getTranslation(currentLanguage, 'nextStepsTitle')}
          </h3>
          <p className="text-sm text-stone-600">
            {getTranslation(currentLanguage, 'nextStepsDesc')}
          </p>
        </div>
        <span className="text-[13px] font-bold uppercase tracking-widest bg-[#2D5A27]/10 text-[#2D5A27] px-2.5 py-1 rounded border border-[#2D5A27]/20">
          {getTranslation(currentLanguage, 'stepsTag')}
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {steps.map((step) => (
          <div
            key={step.stepNumber}
            className="bg-[#FAF9F6] hover:bg-stone-100/80 border border-stone-200 rounded-xl p-4 transition-all duration-200 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="w-7 h-7 rounded bg-[#2D5A27] text-white font-extrabold text-sm flex items-center justify-center">
                  0{step.stepNumber}
                </span>
                <span className="inline-flex items-center gap-1 text-[13px] font-bold uppercase tracking-wider text-[#F27D26] bg-[#F27D26]/10 px-2 py-0.5 rounded border border-[#F27D26]/20">
                  <Calendar className="w-3 h-3" />
                  <span>{step.actionableTimeline}</span>
                </span>
              </div>

              <h4 className="text-base font-bold text-stone-900 mb-1.5 leading-snug">
                {step.title}
              </h4>
              <p className="text-sm text-stone-600 leading-relaxed">
                {step.description}
              </p>
            </div>

            <div className="pt-3 mt-3 border-t border-stone-200 flex items-center gap-1 text-[13px] font-bold uppercase tracking-wider text-[#2D5A27]">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>{getTranslation(currentLanguage, 'stepWord')} {step.stepNumber}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
