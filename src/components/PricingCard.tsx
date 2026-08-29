import React from 'react';
import { IndianRupee, Tag, Scale, Check } from 'lucide-react';
import { FeasibilityReport, Language } from '../types';
import { getTranslation } from '../utils/translations';

interface PricingCardProps {
  pricing: FeasibilityReport['productPricing'];
  currentLanguage: Language;
}

export const PricingCard: React.FC<PricingCardProps> = ({ pricing, currentLanguage }) => {
  return (
    <div className="bg-white rounded-xl border border-stone-200 border-t-2 border-t-[#F27D26] p-6 shadow-xs">
      <div className="flex items-center gap-3 pb-4 mb-4 border-b border-stone-200">
        <div className="w-9 h-9 rounded bg-[#F27D26] text-white flex items-center justify-center font-bold">
          <IndianRupee className="w-4 h-4" />
        </div>
        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-stone-900">
            {getTranslation(currentLanguage, 'comp6Title')}
          </h3>
          <p className="text-xs text-stone-600">
            Suggested benchmark pricing, metric unit, and rural willingness-to-pay
          </p>
        </div>
      </div>

      <div className="space-y-4 text-xs">
        {/* Suggested Price Range Banner */}
        <div className="bg-[#FAF9F6] border border-stone-200 p-4 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-stone-600 block mb-0.5">
              {getTranslation(currentLanguage, 'priceSuggested')}
            </span>
            <div className="text-xl sm:text-2xl font-extrabold text-[#F27D26]">
              {pricing.suggestedPriceRange}
            </div>
          </div>
          <div className="text-left sm:text-right">
            <span className="text-[10px] font-bold uppercase tracking-wider text-stone-500 block">
              {getTranslation(currentLanguage, 'priceUnit')}
            </span>
            <span className="text-xs font-bold text-stone-900 bg-white px-2.5 py-1 rounded border border-stone-200 inline-block mt-0.5">
              {pricing.pricingUnit}
            </span>
          </div>
        </div>

        {/* Pricing Rationale */}
        <div className="bg-[#FAF9F6] p-3.5 rounded border border-stone-200">
          <span className="text-[10px] font-bold uppercase tracking-wider text-stone-800 block mb-1 flex items-center gap-1.5">
            <Tag className="w-3.5 h-3.5 text-stone-600" />
            <span>{getTranslation(currentLanguage, 'priceRationale')}</span>
          </span>
          <p className="text-stone-700 leading-relaxed">{pricing.pricingRationale}</p>
        </div>

        {/* Market Factors */}
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-stone-800 block mb-2 flex items-center gap-1.5">
            <Scale className="w-3.5 h-3.5 text-stone-600" />
            <span>{getTranslation(currentLanguage, 'priceFactors')}</span>
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            {pricing.relevantMarketFactors.map((factor, idx) => (
              <div key={idx} className="bg-[#FAF9F6] p-2.5 rounded border border-stone-200 text-stone-700 flex items-start gap-1.5">
                <Check className="w-3.5 h-3.5 text-[#2D5A27] shrink-0 mt-0.5" />
                <span>{factor}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
