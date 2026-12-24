import React, { useState } from 'react';
import { Landmark, IndianRupee, Clock, ShieldCheck, HelpCircle, ChevronDown, ChevronUp, BarChart3, Calculator } from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend } from 'recharts';
import { FinancialPlan, Language } from '../types';
import { formatINR } from '../utils/formatters';
import { getTranslation } from '../utils/translations';

interface FinancialDashboardProps {
  financialPlan: FinancialPlan;
  currentLanguage: Language;
}

export const FinancialDashboard: React.FC<FinancialDashboardProps> = ({ financialPlan, currentLanguage }) => {
  const [showMonthlySchedule, setShowMonthlySchedule] = useState(false);

  const {
    feasibleProjectCost,
    maximumLoan,
    ownContribution,
    fundingShortfall,
    surplusMargin,
    equipmentCost,
    workingCapital,
    monthlyOperatingBudget,
    monthlyCashNeedAfterMoratorium,
    schemeCategory,
    interestRatePercent,
    tenureYears,
    moratoriumMonths,
    monthlyEmiPostMoratorium,
    monthlyInterestDuringMoratorium,
    totalInterestPayable,
    totalPayment,
    amortizationSchedule,
    quarterlySchedule,
    monthlySampleSchedule,
  } = financialPlan;

  const t = (key: string) => getTranslation(currentLanguage, key);

  // Chart data for yearly amortization
  const chartData = amortizationSchedule.map((item) => ({
    name: `${t('year')} ${item.year}`,
    principal: item.principalPaid,
    interest: item.interestPaid,
  }));

  return (
    <div className="bg-white rounded-xl border border-stone-200 border-t-4 border-t-[#2D5A27] p-6 sm:p-8 shadow-xs">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-6 border-b border-stone-200">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 text-[13px] font-bold uppercase tracking-widest bg-[#2D5A27] text-white rounded">
              {getTranslation(currentLanguage, 'fTag')}
            </span>
            <span className="text-sm font-semibold text-stone-500">
              {getTranslation(currentLanguage, 'fFormula')}
            </span>
          </div>
          <h3 className="text-lg sm:text-xl font-bold text-stone-900 mt-1">
            {getTranslation(currentLanguage, 'finTitle')}
          </h3>
          <p className="text-sm text-stone-600">
            {getTranslation(currentLanguage, 'finSubtitle')}
          </p>
        </div>

        <div className="bg-[#FAF9F6] border border-[#2D5A27]/20 rounded px-4 py-2 text-right shrink-0">
          <span className="text-[13px] font-bold text-[#2D5A27] uppercase tracking-wider block">
            {getTranslation(currentLanguage, 'finScheme')}
          </span>
          <span className="text-base font-extrabold text-stone-900">
            {t(schemeCategory === 'Micro Finance Scheme' ? 'schemeMicro' : 'schemeTerm')}
          </span>
        </div>
      </div>

      {/* 3 Core Highlight Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {/* Your Contribution (10%) */}
        <div className="bg-[#FAF9F6] border border-stone-200 rounded-xl p-4">
          <span className="text-[13px] font-bold uppercase tracking-widest text-stone-500 block mb-1">
            {getTranslation(currentLanguage, 'finYourContrib')}
          </span>
          <div className="text-2xl font-extrabold text-stone-900">
            {formatINR(ownContribution)}
          </div>
          <span className="text-[13px] text-stone-500 mt-1 block">
            {getTranslation(currentLanguage, 'fOwn')}
          </span>
        </div>

        {/* Feasible Project Cost */}
        <div className="bg-[#FAF9F6] border border-[#2D5A27]/20 rounded-xl p-4">
          <span className="text-[13px] font-bold uppercase tracking-widest text-[#2D5A27] block mb-1">
            {getTranslation(currentLanguage, 'finProjectCost')}
          </span>
          <div className="text-2xl font-extrabold text-stone-900">
            {formatINR(feasibleProjectCost)}
          </div>
          <span className="text-[13px] text-stone-600 mt-1 block">
            {getTranslation(currentLanguage, 'fCost')}
          </span>
        </div>

        {/* Maximum Loan (90%) */}
        <div className="bg-[#2D5A27]/5 border-2 border-[#2D5A27] rounded-xl p-4">
          <span className="text-[13px] font-bold uppercase tracking-widest text-[#2D5A27] block mb-1">
            {getTranslation(currentLanguage, 'finMaxLoan')}
          </span>
          <div className="text-2xl font-extrabold text-[#2D5A27]">
            {formatINR(maximumLoan)}
          </div>
          <span className="text-[13px] text-[#2D5A27] font-bold mt-1 block">
            {t(fundingShortfall > 0 ? 'fLimit' : 'fNinety')} • {t(schemeCategory === 'Micro Finance Scheme' ? 'schemeMicro' : 'schemeTerm')}
          </span>
        </div>
      </div>

      {/* Scheme limit notice */}
      {(fundingShortfall > 0 || surplusMargin > 0) && (
        <div className="bg-[#F27D26]/5 border border-[#F27D26]/30 rounded-xl p-4 mb-6 text-sm text-stone-800">
          {fundingShortfall > 0
            ? t('finShortfall')
                .replace('{loan}', formatINR(maximumLoan))
                .replace('{amount}', formatINR(fundingShortfall))
            : t('finSurplus')
                .replace('{cost}', formatINR(feasibleProjectCost))
                .replace('{own}', formatINR(ownContribution))
                .replace('{amount}', formatINR(surplusMargin))}
        </div>
      )}

      {/* Loan Terms Summary Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-4 bg-[#FAF9F6] rounded-xl border border-stone-200 mb-6 text-sm">
        <div>
          <span className="text-[13px] font-bold uppercase tracking-wider text-stone-500 block">
            {getTranslation(currentLanguage, 'finInterest')}
          </span>
          <span className="text-base font-extrabold text-stone-900">
            {interestRatePercent}% {t('perYear')}
          </span>
        </div>

        <div>
          <span className="text-[13px] font-bold uppercase tracking-wider text-stone-500 block">
            {getTranslation(currentLanguage, 'finTenure')}
          </span>
          <span className="text-base font-extrabold text-stone-900">
            {tenureYears} {t('yearsWord')}
          </span>
        </div>

        <div>
          <span className="text-[13px] font-bold uppercase tracking-wider text-stone-500 block">
            {getTranslation(currentLanguage, 'finMoratorium')}
          </span>
          <span className="text-base font-extrabold text-[#2D5A27]">
            {moratoriumMonths} {t('monthsWord')}
          </span>
        </div>

        <div>
          <span className="text-[13px] font-bold uppercase tracking-wider text-stone-500 block">
            {getTranslation(currentLanguage, 'finEmi')}
          </span>
          <span className="text-base font-extrabold text-stone-900">
            {formatINR(monthlyEmiPostMoratorium)}
          </span>
        </div>
      </div>

      {/* Moratorium Explanation Banner */}
      <div className="bg-[#FAF9F6] border border-[#2D5A27]/20 rounded-xl p-4 mb-6 text-sm text-stone-800 flex items-start gap-3">
        <ShieldCheck className="w-5 h-5 text-[#2D5A27] shrink-0 mt-0.5" />
        <div>
          <span className="font-bold block text-[#2D5A27] uppercase tracking-wider text-[13px] mb-0.5">
            {t('finMoratorium')}: {moratoriumMonths} {t('monthsWord')}
          </span>
          {t('fMoratorium')
            .replace('{months}', String(moratoriumMonths))
            .replace('{interest}', formatINR(monthlyInterestDuringMoratorium))
            .replace('{emi}', formatINR(monthlyEmiPostMoratorium))
            .replace('{start}', String(moratoriumMonths + 1))}
        </div>
      </div>

      {/* Working Capital & Operating Costs */}
      <div className="border border-stone-200 rounded-xl p-4 sm:p-5 mb-6">
        <h4 className="text-sm font-bold uppercase tracking-wider text-stone-900 mb-3">{t('finCostsTitle')}</h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-sm">
          {[
            ['finEquipment', equipmentCost],
            ['finWorkingCapital', workingCapital],
            ['finOperating', monthlyOperatingBudget],
            ['finMonthlyNeed', monthlyCashNeedAfterMoratorium],
          ].map(([key, amount]) => (
            <div key={key} className="bg-[#FAF9F6] border border-stone-200 rounded p-3">
              <span className="text-[13px] font-semibold text-stone-600 block mb-1">{t(String(key))}</span>
              <span className="text-base font-extrabold text-stone-900">{formatINR(amount)}</span>
            </div>
          ))}
        </div>
        <p className="text-[13px] text-stone-500 mt-3 leading-relaxed">
          {t('finCostsNote').replace('{months}', String(moratoriumMonths))}
        </p>
      </div>

      {/* Amortization Chart & Schedule Table */}
      <div className="border border-stone-200 rounded-xl p-4 sm:p-5 bg-white">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
          <div className="flex items-center gap-2">
            <BarChart3 className="w-4 h-4 text-[#2D5A27]" />
            <h4 className="text-sm font-bold uppercase tracking-wider text-stone-900">
              {getTranslation(currentLanguage, 'finRepaymentTitle')}
            </h4>
          </div>
          <div className="flex items-center gap-3 text-sm">
            <span className="text-stone-600">
              {t('fTotInt')}: <strong className="text-stone-900">{formatINR(totalInterestPayable)}</strong>
            </span>
            <span className="text-stone-300">|</span>
            <span className="text-stone-600">
              {t('fTotPay')}: <strong className="text-[#2D5A27]">{formatINR(totalPayment)}</strong>
            </span>
          </div>
        </div>

        {/* Visual Chart */}
        <div className="h-56 w-full mb-4">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <XAxis dataKey="name" stroke="#78716c" fontSize={13} />
              <YAxis stroke="#78716c" fontSize={13} tickFormatter={(val) => `₹${val / 1000}k`} />
              <Tooltip
                formatter={(val: any) => formatINR(Number(val))}
                contentStyle={{ backgroundColor: '#ffffff', borderRadius: '4px', border: '1px solid #e7e5e4', fontSize: '14px' }}
              />
              <Legend wrapperStyle={{ fontSize: '14px' }} />
              <Bar dataKey="principal" name={t('principal')} fill="#2D5A27" radius={[2, 2, 0, 0]} />
              <Bar dataKey="interest" name={t('interest')} fill="#F27D26" radius={[2, 2, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Yearly Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-stone-100 text-stone-700 font-bold uppercase tracking-wider text-[13px]">
              <tr>
                <th className="py-2 px-3">{getTranslation(currentLanguage, 'year')}</th>
                <th className="py-2 px-3">{getTranslation(currentLanguage, 'principal')}</th>
                <th className="py-2 px-3">{getTranslation(currentLanguage, 'interest')}</th>
                <th className="py-2 px-3">{getTranslation(currentLanguage, 'balance')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-200 text-stone-800">
              {amortizationSchedule.map((row) => (
                <tr key={row.year} className="hover:bg-stone-50 transition-colors">
                  <td className="py-2 px-3 font-bold text-stone-900">{row.year}</td>
                  <td className="py-2 px-3 text-[#2D5A27] font-bold">{formatINR(row.principalPaid)}</td>
                  <td className="py-2 px-3 text-[#F27D26] font-semibold">{formatINR(row.interestPaid)}</td>
                  <td className="py-2 px-3 font-medium text-stone-700">{formatINR(row.remainingBalance)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Quarterly Table */}
        <div className="mt-6">
          <h4 className="text-sm font-bold uppercase tracking-wider text-stone-900">{t('finQuarterlyTitle')}</h4>
          <p className="text-[13px] text-stone-500 mt-0.5 mb-2">{t('finQuarterlyNote')}</p>
          <div className="max-h-80 overflow-auto border border-stone-200 rounded">
            <table className="w-full text-sm text-left">
              <thead className="bg-stone-100 text-stone-700 sticky top-0 font-bold uppercase tracking-wider text-[13px]">
                <tr>
                  <th className="py-2 px-3">{t('finQuarter')}</th>
                  <th className="py-2 px-3">{t('finPhase')}</th>
                  <th className="py-2 px-3">{t('principal')}</th>
                  <th className="py-2 px-3">{t('interest')}</th>
                  <th className="py-2 px-3">{t('finQuarterPayment')}</th>
                  <th className="py-2 px-3">{t('balance')}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-200 text-stone-800">
                {quarterlySchedule.map((q) => (
                  <tr key={q.quarter} className={q.isMoratorium ? 'bg-[#F27D26]/5' : 'hover:bg-stone-50'}>
                    <td className="py-2 px-3 font-bold text-stone-900">{q.quarter}</td>
                    <td className="py-2 px-3">{t(q.isMoratorium ? 'finPhaseMoratorium' : 'finPhaseRepayment')}</td>
                    <td className="py-2 px-3">{formatINR(q.principal)}</td>
                    <td className="py-2 px-3">{formatINR(q.interest)}</td>
                    <td className="py-2 px-3 font-bold text-stone-900">{formatINR(q.totalPayment)}</td>
                    <td className="py-2 px-3">{formatINR(q.balance)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Toggle Detailed Monthly Sample */}
        <div className="mt-4 pt-3 border-t border-stone-200 flex items-center justify-between">
          <button
            onClick={() => setShowMonthlySchedule(!showMonthlySchedule)}
            className="text-sm font-bold text-[#2D5A27] hover:underline flex items-center gap-1 cursor-pointer"
          >
            <span>{t(showMonthlySchedule ? 'fHide' : 'fShow')}</span>
            {showMonthlySchedule ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </button>
          <span className="text-[13px] text-stone-500 italic">
            {getTranslation(currentLanguage, 'finAmortizationNote')}
          </span>
        </div>

        {showMonthlySchedule && (
          <div className="mt-3 max-h-60 overflow-y-auto border border-stone-200 rounded">
            <table className="w-full text-[13px] text-left">
              <thead className="bg-stone-100 text-stone-700 sticky top-0 font-semibold uppercase tracking-wider text-[13px]">
                <tr>
                  <th className="p-2">{t('month')}</th>
                  <th className="p-2">{t('finPhase')}</th>
                  <th className="p-2">{t('principal')}</th>
                  <th className="p-2">{t('interest')}</th>
                  <th className="p-2">{t('finQuarterPayment')}</th>
                  <th className="p-2">{t('balance')}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100 text-stone-700">
                {monthlySampleSchedule.map((m) => (
                  <tr key={m.month} className={m.isMoratorium ? 'bg-[#F27D26]/5' : 'hover:bg-stone-50'}>
                    <td className="p-2 font-medium">{m.month}</td>
                    <td className="p-2">
                      {m.isMoratorium ? (
                        <span className="text-[#F27D26] font-bold text-[13px] bg-[#F27D26]/10 px-1.5 py-0.5 rounded border border-[#F27D26]/20">
                          {t('finPhaseMoratorium')}
                        </span>
                      ) : (
                        <span className="text-[#2D5A27] font-semibold text-[13px]">{t('finPhaseRepayment')}</span>
                      )}
                    </td>
                    <td className="p-2">{formatINR(m.principal)}</td>
                    <td className="p-2">{formatINR(m.interest)}</td>
                    <td className="p-2 font-bold text-stone-900">{formatINR(m.emi)}</td>
                    <td className="p-2">{formatINR(m.balance)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
