import React, { useMemo } from 'react';
import { X, Scale, Sparkles, CheckCircle2, TrendingUp, ShieldAlert, ArrowRight } from 'lucide-react';
import { Language, UserInputFormState } from '../types';
import { formatLocation } from '../data/gujarat/districts';
import { compareBusinesses } from '../services/reportBuilder';
import { formatINR } from '../utils/formatters';
import { getTranslation } from '../utils/translations';

interface CompareBusinessModalProps {
  isOpen: boolean;
  onClose: () => void;
  input: UserInputFormState;
  currentLanguage: Language;
  onSelectCategory: (category: string) => void;
}

export const CompareBusinessModal: React.FC<CompareBusinessModalProps> = ({
  isOpen,
  onClose,
  input,
  currentLanguage,
  onSelectCategory,
}) => {
  const comparisons = useMemo(
    () => (isOpen ? compareBusinesses({ ...input, language: currentLanguage }) : []),
    [isOpen, input, currentLanguage]
  );

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-stone-950/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-[#FAF9F6] rounded-xl border border-stone-200 border-t-4 border-t-[#2D5A27] shadow-2xl max-w-4xl w-full max-h-[90vh] flex flex-col my-auto">
        {/* Header */}
        <div className="px-6 py-4 border-b border-stone-200 flex items-center justify-between bg-white rounded-t-xl">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded bg-[#F27D26] text-white flex items-center justify-center font-bold">
              <Scale className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-bold uppercase tracking-wider text-stone-900">
                {getTranslation(currentLanguage, 'btnCompareBusinesses')}
              </h3>
              <p className="text-sm text-stone-600">
                {formatLocation(input, currentLanguage)} • {formatINR(input.availableMarginCapital)}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded text-stone-400 hover:text-stone-700 hover:bg-stone-200 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto space-y-4">
          <div className="bg-white border border-[#2D5A27]/20 border-l-4 border-l-[#2D5A27] rounded-lg p-3.5 text-sm text-stone-800 flex items-start gap-2.5 shadow-xs">
            <Sparkles className="w-4 h-4 text-[#F27D26] shrink-0 mt-0.5" />
            <div>
              {getTranslation(currentLanguage, 'cmpNote')}
            </div>
          </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {comparisons.map((item, idx) => (
                <div
                  key={item.category}
                  className={`p-4 rounded-xl border transition-all flex flex-col justify-between ${
                    idx === 0
                      ? 'bg-white border-[#2D5A27] border-t-2 border-t-[#2D5A27] shadow-xs'
                      : 'bg-white border-stone-200 hover:border-stone-300'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-base text-stone-900">{item.label}</span>
                        {idx === 0 && (
                          <span className="text-[13px] uppercase tracking-wider font-extrabold px-1.5 py-0.5 bg-[#2D5A27] text-white rounded">
                            {getTranslation(currentLanguage, 'cmpTop')}
                          </span>
                        )}
                      </div>
                      <span className="text-sm font-bold text-[#2D5A27] bg-[#2D5A27]/10 px-2 py-0.5 rounded border border-[#2D5A27]/20">
                        {item.overallScore}/100
                      </span>
                    </div>

                    <p className="text-sm text-stone-600 mb-3 leading-relaxed">
                      {item.keyHighlight}
                    </p>

                    <div className="grid grid-cols-2 gap-2 text-[13px] bg-[#FAF9F6] p-2.5 rounded border border-stone-200 mb-3">
                      <div>
                        <span className="text-stone-500 block text-[13px] uppercase font-bold tracking-wider">{getTranslation(currentLanguage, 'finProjectCost')}</span>
                        <span className="font-bold text-stone-900">{formatINR(item.projectCost)}</span>
                      </div>
                      <div>
                        <span className="text-stone-500 block text-[13px] uppercase font-bold tracking-wider">{getTranslation(currentLanguage, 'loanWord')}</span>
                        <span className="font-bold text-[#2D5A27]">{formatINR(item.maximumLoan)}</span>
                      </div>
                      <div>
                        <span className="text-stone-500 block text-[13px] uppercase font-bold tracking-wider">{getTranslation(currentLanguage, 'cmpFit')}</span>
                        <span className="font-semibold text-stone-800">{getTranslation(currentLanguage, `level${item.demandLevel}`)}</span>
                      </div>
                      <div>
                        <span className="text-stone-500 block text-[13px] uppercase font-bold tracking-wider">{getTranslation(currentLanguage, 'cmpRisk')}</span>
                        <span className="font-semibold text-stone-800">{getTranslation(currentLanguage, `level${item.riskLevel}`)}</span>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      onSelectCategory(item.category);
                      onClose();
                    }}
                    className="w-full py-2 text-sm font-bold uppercase tracking-wider rounded bg-[#2D5A27] hover:brightness-110 text-white flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                  >
                    <span>{getTranslation(currentLanguage, 'cmpOpen')}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-3 border-t border-stone-200 bg-white rounded-b-xl text-right">
          <button
            onClick={onClose}
            className="px-4 py-1.5 text-sm font-bold uppercase tracking-wider text-stone-700 hover:bg-stone-200 rounded border border-stone-300 transition-colors cursor-pointer"
          >
            {getTranslation(currentLanguage, 'closeWord')}
          </button>
        </div>
      </div>
    </div>
  );
};
