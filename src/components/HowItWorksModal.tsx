import React from 'react';
import { X, Layers } from 'lucide-react';
import { Language } from '../types';
import { getTranslation } from '../utils/translations';

interface HowItWorksModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentLanguage: Language;
}

export const HowItWorksModal: React.FC<HowItWorksModalProps> = ({ isOpen, onClose, currentLanguage }) => {
  if (!isOpen) return null;
  const t = (key: string) => getTranslation(currentLanguage, key);

  return (
    <div className="fixed inset-0 z-50 bg-stone-950/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-[#FAF9F6] rounded-xl border border-stone-200 border-t-4 border-t-[#2D5A27] shadow-2xl max-w-3xl w-full max-h-[90vh] flex flex-col my-auto">
        <div className="px-6 py-4 border-b border-stone-200 flex items-center justify-between bg-white rounded-t-xl">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded bg-[#2D5A27] text-white flex items-center justify-center">
              <Layers className="w-4 h-4" />
            </div>
            <h3 className="text-base font-bold text-stone-900">{t('heroCtaHowItWorks')}</h3>
          </div>
          <button
            onClick={onClose}
            aria-label={t('closeWord')}
            className="p-1.5 rounded text-stone-400 hover:text-stone-700 hover:bg-stone-200 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-3">
          {['hwA', 'hwB', 'hwC', 'hwD'].map((key, index) => (
            <div key={key} className="bg-white border border-stone-200 p-4 rounded-lg">
              <h4 className="font-bold text-base text-[#2D5A27] mb-1">
                {index + 1}. {t(`${key}T`)}
              </h4>
              <p className="text-base text-stone-700 leading-relaxed">{t(`${key}D`)}</p>
            </div>
          ))}
        </div>

        <div className="px-6 py-3 border-t border-stone-200 bg-white rounded-b-xl text-right">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm font-bold bg-[#2D5A27] hover:brightness-110 text-white rounded transition-colors cursor-pointer"
          >
            {t('closeWord')}
          </button>
        </div>
      </div>
    </div>
  );
};
