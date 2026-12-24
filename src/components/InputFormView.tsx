import React, { useState, useEffect } from 'react';
import { MapPin, Briefcase, IndianRupee, Globe, Sparkles, ArrowRight, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { UserInputFormState, Language, BusinessCategoryKey } from '../types';
import { GUJARAT_DISTRICTS, getDistrictById, getTalukaById, placeName } from '../data/gujarat/districts';
import { BUSINESS_CATEGORIES } from '../data/businesses/categories';
import { BUSINESS_LOCAL_TEXT } from '../data/businesses/localText';
import { localizeActivities } from '../data/gujarat/activityNames';
import { TALUKA_CENSUS } from '../data/gujarat/census';
import { FinancialService } from '../services/financialService';
import { formatINR } from '../utils/formatters';
import { getTranslation } from '../utils/translations';

/** Dropdown value for a village that is not in the census list. */
const OTHER_VILLAGE = '__other__';

interface InputFormViewProps {
  currentLanguage: Language;
  initialValues?: UserInputFormState;
  onSubmit: (formData: UserInputFormState) => void;
  onTriggerDemo: () => void;
}

export const InputFormView: React.FC<InputFormViewProps> = ({
  currentLanguage,
  initialValues,
  onSubmit,
  onTriggerDemo,
}) => {
  const [districtId, setDistrictId] = useState<string>(initialValues?.district || 'anand');
  const [talukaId, setTalukaId] = useState<string>(initialValues?.taluka || 'anand');
  const [villageName, setVillageName] = useState<string>(initialValues?.village || 'Mogar');
  const [businessCategory, setBusinessCategory] = useState<BusinessCategoryKey>(
    (initialValues?.businessCategory as BusinessCategoryKey) || 'dairy'
  );
  const [customCategoryName, setCustomCategoryName] = useState<string>(initialValues?.customCategoryName || '');
  const [availableMarginCapital, setAvailableMarginCapital] = useState<number>(
    initialValues?.availableMarginCapital || 100000
  );
  const [knownCompetitors, setKnownCompetitors] = useState<string>(
    initialValues?.knownCompetitors?.toString() ?? ''
  );
  const [selectedLanguage, setSelectedLanguage] = useState<Language>(initialValues?.language || currentLanguage);

  // Changing the site language also changes the report language
  useEffect(() => setSelectedLanguage(currentLanguage), [currentLanguage]);

  // Selected district & taluka objects for cascading dropdowns
  const currentDistrictObj = getDistrictById(districtId) || GUJARAT_DISTRICTS[0];
  const availableTalukas = currentDistrictObj.talukas;
  const currentTalukaObj = getTalukaById(districtId, talukaId) || availableTalukas[0];
  const availableVillages = TALUKA_CENSUS[currentTalukaObj.id].villages;
  const censusVillage = availableVillages.find(
    ([name]) => name.toLowerCase() === villageName.trim().toLowerCase()
  );

  // The user's village is not in the list, so they type its name
  const [isOtherVillage, setIsOtherVillage] = useState<boolean>(Boolean(villageName.trim()) && !censusVillage);

  // Sync taluka when district changes
  const handleDistrictChange = (newDistrictId: string) => {
    setDistrictId(newDistrictId);
    setKnownCompetitors('');
    const dist = getDistrictById(newDistrictId);
    if (dist && dist.talukas.length > 0) {
      setTalukaId(dist.talukas[0].id);
      setVillageName('');
      setIsOtherVillage(false);
    }
  };

  // Sync village when taluka changes
  const handleTalukaChange = (newTalukaId: string) => {
    setTalukaId(newTalukaId);
    setKnownCompetitors('');
    setVillageName('');
    setIsOtherVillage(false);
  };

  const handleVillageChange = (value: string) => {
    setIsOtherVillage(value === OTHER_VILLAGE);
    setVillageName(value === OTHER_VILLAGE ? '' : value);
  };

  // Translated message for an empty village, kept clear of the fixed header
  const showVillageError = (e: React.FormEvent<HTMLSelectElement | HTMLInputElement>, key: string) => {
    e.currentTarget.setCustomValidity(getTranslation(currentLanguage, key));
    e.currentTarget.scrollIntoView({ block: 'center' });
  };

  const handlePresetCapital = (amount: number) => {
    setAvailableMarginCapital(amount);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      district: currentDistrictObj.name,
      taluka: currentTalukaObj.name,
      village: villageName.trim(),
      knownCompetitors: knownCompetitors === '' ? undefined : Number(knownCompetitors),
      availableMarginCapital: Number(availableMarginCapital) || 100000,
      businessCategory,
      customCategoryName: businessCategory === 'other' ? customCategoryName : undefined,
      language: selectedLanguage,
    });
  };

  // Live preview calculations
  const previewPlan = FinancialService.calculateFinancialPlan(Number(availableMarginCapital) || 100000);
  const previewProjectCost = previewPlan.feasibleProjectCost;
  const previewMaxLoan = previewPlan.maximumLoan;
  const previewScheme = `${getTranslation(currentLanguage, previewPlan.schemeCategory === 'Micro Finance Scheme' ? 'schemeMicro' : 'schemeTerm')} (${previewPlan.interestRatePercent}%)`;

  return (
    <div className="max-w-4xl mx-auto py-8 px-4 sm:px-6">
      {/* Header Banner */}
      <div className="bg-white rounded-xl border border-stone-200 border-t-4 border-t-[#2D5A27] p-6 sm:p-8 mb-8 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded text-[13px] font-bold uppercase tracking-widest bg-[#F27D26]/10 text-[#F27D26] border border-[#F27D26]/30 mb-2">
              <Sparkles className="w-3.5 h-3.5 text-[#F27D26]" />
              <span>{getTranslation(currentLanguage, 'inTag')}</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-stone-900 tracking-tight">
              {getTranslation(currentLanguage, 'formTitle')}
            </h2>
            <p className="text-sm sm:text-base text-stone-600 mt-1">
              {getTranslation(currentLanguage, 'formSubtitle')}
            </p>
          </div>

          <button
            type="button"
            onClick={onTriggerDemo}
            className="self-start sm:self-center px-4 py-2 text-sm font-bold uppercase tracking-wider bg-[#F27D26] hover:brightness-110 text-white rounded transition-all shadow-xs flex items-center gap-1.5 cursor-pointer shrink-0"
          >
            <Sparkles className="w-4 h-4 text-white" />
            <span>{getTranslation(currentLanguage, 'btnDemoFill')}</span>
          </button>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* SECTION A: LOCATION */}
        <div className="bg-white rounded-xl border border-stone-200 border-t-2 border-t-[#2D5A27] p-6 sm:p-8 shadow-xs">
          <div className="flex items-center gap-3 pb-4 mb-5 border-b border-stone-200">
            <div className="w-8 h-8 rounded bg-[#2D5A27] text-white flex items-center justify-center font-bold text-sm">
              A
            </div>
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-stone-900">
                {getTranslation(currentLanguage, 'secALabel')}
              </h3>
              <p className="text-sm text-stone-500">
                {getTranslation(currentLanguage, 'inA')}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {/* District */}
            <div>
              <label className="block text-sm font-bold text-stone-700 mb-1.5">
                {getTranslation(currentLanguage, 'districtLabel')} <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <select
                  value={currentDistrictObj.id}
                  onChange={(e) => handleDistrictChange(e.target.value)}
                  className="w-full bg-stone-50 border border-stone-300 rounded px-3.5 py-2.5 text-sm text-stone-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2D5A27] font-medium"
                >
                  {GUJARAT_DISTRICTS.map((d) => (
                    <option key={d.id} value={d.id}>
                      {placeName(d, currentLanguage)}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Taluka */}
            <div>
              <label className="block text-sm font-bold text-stone-700 mb-1.5">
                {getTranslation(currentLanguage, 'talukaLabel')} <span className="text-red-500">*</span>
              </label>
              <select
                value={currentTalukaObj.id}
                onChange={(e) => handleTalukaChange(e.target.value)}
                className="w-full bg-stone-50 border border-stone-300 rounded px-3.5 py-2.5 text-sm text-stone-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2D5A27] font-medium"
              >
                {availableTalukas.map((t) => (
                  <option key={t.id} value={t.id}>
                    {placeName(t, currentLanguage)}
                  </option>
                ))}
              </select>
            </div>

            {/* Village */}
            <div>
              <label className="block text-sm font-bold text-stone-700 mb-1.5">
                {getTranslation(currentLanguage, 'villageLabel')} <span className="text-red-500">*</span>
              </label>
              <select
                required
                value={isOtherVillage ? OTHER_VILLAGE : censusVillage?.[0] ?? ''}
                onChange={(e) => {
                  e.target.setCustomValidity('');
                  handleVillageChange(e.target.value);
                }}
                onInvalid={(e) => showVillageError(e, 'villagePlaceholder')}
                className="scroll-mt-48 w-full bg-stone-50 border border-stone-300 rounded px-3.5 py-2.5 text-sm text-stone-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2D5A27] font-medium"
              >
                <option value="" disabled>
                  {getTranslation(currentLanguage, 'villagePlaceholder')}
                </option>
                <option value={OTHER_VILLAGE}>{getTranslation(currentLanguage, 'inOtherVillage')}</option>
                {availableVillages.map(([name]) => (
                  <option key={name} value={name}>
                    {name}
                  </option>
                ))}
              </select>
              {isOtherVillage && (
                <input
                  type="text"
                  required
                  autoFocus
                  maxLength={80}
                  value={villageName}
                  onChange={(e) => {
                    e.target.setCustomValidity('');
                    setVillageName(e.target.value);
                  }}
                  onInvalid={(e) => showVillageError(e, 'inVillage')}
                  aria-label={getTranslation(currentLanguage, 'inVillage')}
                  placeholder={getTranslation(currentLanguage, 'inVillage')}
                  className="mt-2 scroll-mt-48 w-full bg-stone-50 border border-stone-300 rounded px-3.5 py-2.5 text-sm text-stone-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2D5A27] font-medium"
                />
              )}
              {villageName.trim() && (
                <p className="mt-1 text-[13px] text-stone-500">
                  {censusVillage
                    ? getTranslation(currentLanguage, 'inPop').replace('{n}', censusVillage[1].toLocaleString('en-IN'))
                    : getTranslation(currentLanguage, 'inNoPop')}
                </p>
              )}
            </div>
          </div>

          {/* Micro Location Info Pill */}
          <div className="mt-4 p-3 bg-[#FAF9F6] rounded border border-stone-200 text-sm text-stone-600 flex flex-wrap items-center gap-x-4 gap-y-1">
            <span>
              <strong>{getTranslation(currentLanguage, 'inProduce')}:</strong> {localizeActivities(currentDistrictObj.marketCharacteristics.majorProduce, currentLanguage).join(', ')}
            </span>
          </div>
        </div>

        {/* SECTION B: PROPOSED BUSINESS CATEGORY */}
        <div className="bg-white rounded-xl border border-stone-200 border-t-2 border-t-[#2D5A27] p-6 sm:p-8 shadow-xs">
          <div className="flex items-center gap-3 pb-4 mb-5 border-b border-stone-200">
            <div className="w-8 h-8 rounded bg-[#2D5A27] text-white flex items-center justify-center font-bold text-sm">
              B
            </div>
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-stone-900">
                {getTranslation(currentLanguage, 'secBLabel')}
              </h3>
              <p className="text-sm text-stone-500">
                {getTranslation(currentLanguage, 'inB')}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            {BUSINESS_CATEGORIES.map((cat) => {
              const isSelected = businessCategory === cat.key;
              return (
                <button
                  key={cat.key}
                  type="button"
                  onClick={() => {
                    if (cat.key === businessCategory) return;
                    setBusinessCategory(cat.key);
                    setKnownCompetitors(''); // the count was for the other business
                  }}
                  className={`text-left p-3.5 rounded border transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#2D5A27]/5 border-[#2D5A27] ring-1 ring-[#2D5A27]'
                      : 'bg-stone-50/70 border-stone-200 hover:bg-white hover:border-stone-300'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="font-bold text-sm text-stone-900">{BUSINESS_LOCAL_TEXT[cat.key].name[currentLanguage]}</span>
                    {isSelected && <CheckCircle2 className="w-4 h-4 text-[#2D5A27]" />}
                  </div>
                  <p className="text-[13px] text-stone-500 line-clamp-2 leading-relaxed">
                    {BUSINESS_LOCAL_TEXT[cat.key].desc[currentLanguage]}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Custom Category Input if 'other' is selected */}
          {businessCategory === 'other' && (
            <div className="mt-4">
              <label className="block text-sm font-bold text-stone-700 mb-1.5">
                {getTranslation(currentLanguage, 'inCustom')}
              </label>
              <input
                type="text"
                required
                value={customCategoryName}
                onChange={(e) => setCustomCategoryName(e.target.value)}
                placeholder={getTranslation(currentLanguage, 'inCustomEx')}
                maxLength={80}
                className="w-full bg-stone-50 border border-stone-300 rounded px-4 py-2.5 text-sm text-stone-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2D5A27]"
              />
            </div>
          )}

          {/* Optional competitor count, used for the competition level */}
          <div className="mt-5">
            <label htmlFor="known-competitors" className="block text-sm font-bold text-stone-700 mb-1.5">
              {getTranslation(currentLanguage, 'inComp')}
            </label>
            <input
              id="known-competitors"
              type="number"
              min="0"
              max="1000"
              step="1"
              value={knownCompetitors}
              onChange={(e) => setKnownCompetitors(e.target.value)}
              className="w-32 bg-stone-50 border border-stone-300 rounded px-3.5 py-2.5 text-sm text-stone-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2D5A27]"
            />
            <p className="mt-1 text-[13px] text-stone-500">{getTranslation(currentLanguage, 'inCompHelp')}</p>
          </div>
        </div>

        {/* SECTION C: AVAILABLE MARGIN CAPITAL */}
        <div className="bg-white rounded-xl border border-stone-200 border-t-2 border-t-[#2D5A27] p-6 sm:p-8 shadow-xs">
          <div className="flex items-center gap-3 pb-4 mb-5 border-b border-stone-200">
            <div className="w-8 h-8 rounded bg-[#2D5A27] text-white flex items-center justify-center font-bold text-sm">
              C
            </div>
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-stone-900">
                {getTranslation(currentLanguage, 'secCLabel')}
              </h3>
              <p className="text-sm text-stone-500">
                {getTranslation(currentLanguage, 'marginHelpText')}
              </p>
            </div>
          </div>

          {/* Amount Input & Preset Buttons */}
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-bold text-stone-700 mb-1.5">
                {getTranslation(currentLanguage, 'marginCapitalLabel')} <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-stone-500 font-bold">
                  ₹
                </div>
                <input
                  type="number"
                  min="5000"
                  max="5000000"
                  step="1"
                  required
                  value={availableMarginCapital}
                  onChange={(e) => setAvailableMarginCapital(Number(e.target.value))}
                  className="w-full pl-8 pr-4 py-3 bg-stone-50 border border-stone-300 rounded text-base font-extrabold text-stone-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2D5A27]"
                />
              </div>
            </div>

            {/* Quick Presets */}
            <div className="flex flex-wrap gap-2">
              <span className="text-sm text-stone-500 self-center mr-1">{getTranslation(currentLanguage, 'inQuick')}</span>
              {[5000, 10000, 15000, 30000, 50000, 100000, 200000, 500000].map((amt) => (
                <button
                  key={amt}
                  type="button"
                  onClick={() => handlePresetCapital(amt)}
                  className={`px-3 py-1.5 text-sm font-bold rounded border transition-all cursor-pointer ${
                    availableMarginCapital === amt
                      ? 'bg-[#2D5A27] text-white border-[#2D5A27]'
                      : 'bg-stone-100 text-stone-700 border-stone-200 hover:bg-stone-200'
                  }`}
                >
                  {formatINR(amt)}
                </button>
              ))}
            </div>

            {/* Real-time Math Preview Box */}
            <div className="bg-[#FAF9F6] border border-[#2D5A27]/20 rounded-xl p-4 text-sm">
              <div className="text-[#2D5A27] font-bold mb-2 flex items-center gap-1.5 uppercase tracking-wider text-[13px]">
                <ShieldCheck className="w-4 h-4 text-[#2D5A27]" />
                <span>{getTranslation(currentLanguage, 'inPreview')}</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <span className="text-stone-500 block">{getTranslation(currentLanguage, 'finProjectCost')}</span>
                  <span className="text-base font-extrabold text-stone-900">{formatINR(previewProjectCost)}</span>
                </div>
                <div>
                  <span className="text-stone-500 block">{getTranslation(currentLanguage, 'loanWord')}</span>
                  <span className="text-base font-extrabold text-[#2D5A27]">{formatINR(previewMaxLoan)}</span>
                </div>
                <div>
                  <span className="text-stone-500 block">{getTranslation(currentLanguage, 'finScheme')}</span>
                  <span className="text-sm font-bold text-stone-800 block mt-0.5">{previewScheme}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* SECTION D: PREFERRED LANGUAGE */}
        <div className="bg-white rounded-xl border border-stone-200 border-t-2 border-t-[#2D5A27] p-6 sm:p-8 shadow-xs">
          <div className="flex items-center gap-3 pb-4 mb-5 border-b border-stone-200">
            <div className="w-8 h-8 rounded bg-[#2D5A27] text-white flex items-center justify-center font-bold text-sm">
              D
            </div>
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-stone-900">
                {getTranslation(currentLanguage, 'secDLabel')}
              </h3>
              <p className="text-sm text-stone-500">
                {getTranslation(currentLanguage, 'inD')}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            {[
              { code: 'en', label: 'English', sub: 'Full report in English' },
              { code: 'gu', label: 'ગુજરાતી', sub: 'સંપૂર્ણ ગુજરાતી અહેવાલ' },
              { code: 'hi', label: 'हिन्दी', sub: 'सम्पूर्ण हिन्दी रिपोर्ट' },
            ].map((lang) => {
              const isSelected = selectedLanguage === lang.code;
              return (
                <button
                  key={lang.code}
                  type="button"
                  onClick={() => setSelectedLanguage(lang.code as Language)}
                  className={`p-3.5 text-center rounded border transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#2D5A27] text-white border-[#2D5A27] shadow-xs'
                      : 'bg-stone-50 text-stone-700 border-stone-200 hover:bg-stone-100'
                  }`}
                >
                  <div className="font-bold text-sm uppercase tracking-wider">{lang.label}</div>
                  <div className={`text-[13px] mt-0.5 ${isSelected ? 'text-emerald-100' : 'text-stone-500'}`}>
                    {lang.sub}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* SUBMIT BUTTON */}
        <div className="pt-2">
          <button
            type="submit"
            className="w-full py-4 px-6 rounded bg-[#F27D26] hover:brightness-110 text-white font-bold text-sm uppercase tracking-widest flex items-center justify-center gap-2 shadow-md hover:scale-[1.005] transition-all cursor-pointer"
          >
            <span>{getTranslation(selectedLanguage, 'btnGenerate')}</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </form>
    </div>
  );
};
