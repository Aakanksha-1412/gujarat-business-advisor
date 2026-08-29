import React, { useState, useEffect } from 'react';
import { X, Scale, Sparkles, CheckCircle2, TrendingUp, ShieldAlert, ArrowRight, Loader2 } from 'lucide-react';
import { BusinessComparisonItem, Language } from '../types';
import { AiService } from '../services/aiService';
import { formatINR } from '../utils/formatters';
import { getTranslation } from '../utils/translations';

interface CompareBusinessModalProps {
  isOpen: boolean;
  onClose: () => void;
  district: string;
  taluka: string;
  village: string;
  capital: number;
  currentLanguage: Language;
  onSelectCategory: (category: string) => void;
}

export const CompareBusinessModal: React.FC<CompareBusinessModalProps> = ({
  isOpen,
  onClose,
  district,
  taluka,
  village,
  capital,
  currentLanguage,
  onSelectCategory,
}) => {
  const [loading, setLoading] = useState(false);
  const [comparisons, setComparisons] = useState<BusinessComparisonItem[]>([]);

  useEffect(() => {
    if (isOpen) {
      setLoading(true);
      AiService.compareBusinesses(district, taluka, village, capital, currentLanguage)
        .then((items) => {
          setComparisons(items);
          setLoading(false);
        })
        .catch(() => setLoading(false));
    }
  }, [isOpen, district, taluka, village, capital, currentLanguage]);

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
              <h3 className="text-sm font-bold uppercase tracking-wider text-stone-900">
                {getTranslation(currentLanguage, 'btnCompareBusinesses')}
              </h3>
              <p className="text-xs text-stone-600">
                Multi-category viability matrix for {village}, {district} with {formatINR(capital)} Margin Capital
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
          <div className="bg-white border border-[#2D5A27]/20 border-l-4 border-l-[#2D5A27] rounded-lg p-3.5 text-xs text-stone-800 flex items-start gap-2.5 shadow-xs">
            <Sparkles className="w-4 h-4 text-[#F27D26] shrink-0 mt-0.5" />
            <div>
              <span className="font-bold block text-stone-900 uppercase tracking-wider text-[10px] mb-0.5">
                Comparative Decision Support
              </span>
              Calculated dynamically using Gujarat district economic clusters and the P11 deterministic 90% loan structuring engine.
            </div>
          </div>

          {loading ? (
            <div className="py-16 text-center space-y-3">
              <Loader2 className="w-8 h-8 animate-spin text-[#2D5A27] mx-auto" />
              <p className="text-xs text-stone-600 font-medium">
                Evaluating 5 rural business sectors across {district}...
              </p>
            </div>
          ) : (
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
                        <span className="font-bold text-sm text-stone-900">{item.label}</span>
                        {idx === 0 && (
                          <span className="text-[9px] uppercase tracking-wider font-extrabold px-1.5 py-0.5 bg-[#2D5A27] text-white rounded">
                            Top Match
                          </span>
                        )}
                      </div>
                      <span className="text-xs font-bold text-[#2D5A27] bg-[#2D5A27]/10 px-2 py-0.5 rounded border border-[#2D5A27]/20">
                        {item.overallScore}/100
                      </span>
                    </div>

                    <p className="text-xs text-stone-600 mb-3 leading-relaxed">
                      {item.keyHighlight}
                    </p>

                    <div className="grid grid-cols-2 gap-2 text-[11px] bg-[#FAF9F6] p-2.5 rounded border border-stone-200 mb-3">
                      <div>
                        <span className="text-stone-500 block text-[10px] uppercase font-bold tracking-wider">Project Cost:</span>
                        <span className="font-bold text-stone-900">{formatINR(item.projectCost)}</span>
                      </div>
                      <div>
                        <span className="text-stone-500 block text-[10px] uppercase font-bold tracking-wider">Max 90% Loan:</span>
                        <span className="font-bold text-[#2D5A27]">{formatINR(item.projectCost * 0.9)}</span>
                      </div>
                      <div>
                        <span className="text-stone-500 block text-[10px] uppercase font-bold tracking-wider">Local Demand:</span>
                        <span className="font-semibold text-stone-800">{item.demandLevel}</span>
                      </div>
                      <div>
                        <span className="text-stone-500 block text-[10px] uppercase font-bold tracking-wider">Risk Level:</span>
                        <span className="font-semibold text-stone-800">{item.riskLevel}</span>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      onSelectCategory(item.category);
                      onClose();
                    }}
                    className="w-full py-2 text-xs font-bold uppercase tracking-wider rounded bg-[#2D5A27] hover:brightness-110 text-white flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                  >
                    <span>Analyze {item.label}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-3 border-t border-stone-200 bg-white rounded-b-xl text-right">
          <button
            onClick={onClose}
            className="px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-stone-700 hover:bg-stone-200 rounded border border-stone-300 transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
