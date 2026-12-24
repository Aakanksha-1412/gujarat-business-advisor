import React from 'react';
import { Users, Truck, Compass, CheckCircle } from 'lucide-react';
import { FeasibilityReport, Language } from '../types';
import { getTranslation } from '../utils/translations';

interface MarketReachCardProps {
  marketReach: FeasibilityReport['marketReach'];
  currentLanguage: Language;
}

export const MarketReachCard: React.FC<MarketReachCardProps> = ({ marketReach, currentLanguage }) => {
  return (
    <div className="bg-white rounded-xl border border-stone-200 border-t-2 border-t-[#2D5A27] p-6 shadow-xs">
      <div className="flex items-center gap-3 pb-4 mb-4 border-b border-stone-200">
        <div className="w-9 h-9 rounded bg-[#2D5A27] text-white flex items-center justify-center font-bold">
          <Users className="w-4 h-4" />
        </div>
        <div>
          <h3 className="text-base font-bold uppercase tracking-wider text-stone-900">
            {getTranslation(currentLanguage, 'comp1Title')}
          </h3>
          <p className="text-sm text-stone-600">
            {getTranslation(currentLanguage, 'c1Sub')}
          </p>
        </div>
      </div>

      <div className="space-y-4 text-sm">
        {/* Estimated Reach */}
        <div className="bg-[#FAF9F6] p-3.5 rounded border border-stone-200">
          <span className="text-[13px] font-bold uppercase tracking-wider text-stone-600 block mb-1">
            {getTranslation(currentLanguage, 'comp1Reach')}
          </span>
          <p className="text-base font-bold text-stone-900">
            {marketReach.estimatedLocalReach}
          </p>
          <div className="mt-2 inline-flex items-center gap-1.5 text-[13px] text-[#2D5A27] bg-[#2D5A27]/10 px-2 py-0.5 rounded font-bold uppercase tracking-wider">
            <Compass className="w-3.5 h-3.5" />
            <span>{getTranslation(currentLanguage, 'comp1Radius')}: {marketReach.coverageRadiusKm}</span>
          </div>
          <p className="mt-2 text-[13px] text-stone-500 leading-relaxed">{getTranslation(currentLanguage, 'c1Note')}</p>
        </div>

        {/* Target Customers */}
        <div>
          <span className="text-[13px] font-bold uppercase tracking-wider text-stone-800 block mb-2">
            {getTranslation(currentLanguage, 'comp1Target')}
          </span>
          <ul className="space-y-2">
            {marketReach.targetCustomers.map((cust, idx) => (
              <li key={idx} className="flex items-start gap-2 bg-[#FAF9F6] p-2.5 rounded border border-stone-200">
                <CheckCircle className="w-4 h-4 text-[#2D5A27] shrink-0 mt-0.5" />
                <span className="text-stone-800">{cust}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Distribution Channels */}
        <div>
          <span className="text-[13px] font-bold uppercase tracking-wider text-stone-800 block mb-2 flex items-center gap-1.5">
            <Truck className="w-3.5 h-3.5 text-stone-600" />
            <span>{getTranslation(currentLanguage, 'comp1Channels')}</span>
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {marketReach.distributionChannels.map((channel, idx) => (
              <div key={idx} className="bg-[#2D5A27]/5 border border-[#2D5A27]/20 p-2.5 rounded text-stone-900 font-medium">
                • {channel}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
