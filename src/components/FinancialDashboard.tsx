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
    availableMarginCapital,
    feasibleProjectCost,
    maximumLoan,
    ownContribution,
    schemeName,
    schemeCategory,
    interestRatePercent,
    tenureYears,
    moratoriumMonths,
    monthlyEmiPostMoratorium,
    monthlyInterestDuringMoratorium,
    totalInterestPayable,
    totalPayment,
    amortizationSchedule,
    monthlySampleSchedule,
  } = financialPlan;

  // Chart data for yearly amortization
  const chartData = amortizationSchedule.map((item) => ({
    name: `Yr ${item.year}`,
    Principal: item.principalPaid,
    Interest: item.interestPaid,
    Remaining: item.remainingBalance,
  }));

  return (
    <div className="bg-white rounded-xl border border-stone-200 border-t-4 border-t-[#2D5A27] p-6 sm:p-8 shadow-xs">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-6 border-b border-stone-200">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 text-[10px] font-bold uppercase tracking-widest bg-[#2D5A27] text-white rounded">
              P11 DETERMINISTIC ENGINE
            </span>
            <span className="text-xs font-semibold text-stone-500">
              Formula: Project Cost = Capital ÷ 0.10 • Loan = 90%
            </span>
          </div>
          <h3 className="text-lg sm:text-xl font-bold text-stone-900 mt-1">
            {getTranslation(currentLanguage, 'finTitle')}
          </h3>
          <p className="text-xs text-stone-600">
            {getTranslation(currentLanguage, 'finSubtitle')}
          </p>
        </div>

        <div className="bg-[#FAF9F6] border border-[#2D5A27]/20 rounded px-4 py-2 text-right shrink-0">
          <span className="text-[10px] font-bold text-[#2D5A27] uppercase tracking-wider block">
            {getTranslation(currentLanguage, 'finScheme')}
          </span>
          <span className="text-sm font-extrabold text-stone-900">
            {schemeName}
          </span>
        </div>
      </div>

      {/* 3 Core Highlight Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {/* Your Contribution (10%) */}
        <div className="bg-[#FAF9F6] border border-stone-200 rounded-xl p-4">
          <span className="text-[10px] font-bold uppercase tracking-widest text-stone-500 block mb-1">
            {getTranslation(currentLanguage, 'finYourContrib')}
          </span>
          <div className="text-2xl font-extrabold text-stone-900">
            {formatINR(ownContribution)}
          </div>
          <span className="text-[11px] text-stone-500 mt-1 block">
            Your Margin Capital (~10% Equity)
          </span>
        </div>

        {/* Feasible Project Cost */}
        <div className="bg-[#FAF9F6] border border-[#2D5A27]/20 rounded-xl p-4">
          <span className="text-[10px] font-bold uppercase tracking-widest text-[#2D5A27] block mb-1">
            {getTranslation(currentLanguage, 'finProjectCost')}
          </span>
          <div className="text-2xl font-extrabold text-stone-900">
            {formatINR(feasibleProjectCost)}
          </div>
          <span className="text-[11px] text-stone-600 mt-1 block">
            Capital ÷ 0.10 (Equipment + Working Capital)
          </span>
        </div>

        {/* Maximum Loan (90%) */}
        <div className="bg-[#2D5A27]/5 border-2 border-[#2D5A27] rounded-xl p-4">
          <span className="text-[10px] font-bold uppercase tracking-widest text-[#2D5A27] block mb-1">
            {getTranslation(currentLanguage, 'finMaxLoan')}
          </span>
          <div className="text-2xl font-extrabold text-[#2D5A27]">
            {formatINR(maximumLoan)}
          </div>
          <span className="text-[11px] text-[#2D5A27] font-bold mt-1 block">
            90% Loan under {schemeCategory}
          </span>
        </div>
      </div>

      {/* Loan Terms Summary Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-4 bg-[#FAF9F6] rounded-xl border border-stone-200 mb-6 text-xs">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-stone-500 block">
            {getTranslation(currentLanguage, 'finInterest')}
          </span>
          <span className="text-base font-extrabold text-stone-900">
            {interestRatePercent}% p.a.
          </span>
        </div>

        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-stone-500 block">
            {getTranslation(currentLanguage, 'finTenure')}
          </span>
          <span className="text-base font-extrabold text-stone-900">
            {tenureYears} Years ({tenureYears * 12} Mos)
          </span>
        </div>

        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-stone-500 block">
            {getTranslation(currentLanguage, 'finMoratorium')}
          </span>
          <span className="text-base font-extrabold text-[#2D5A27]">
            {moratoriumMonths} Months
          </span>
        </div>

        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-stone-500 block">
            {getTranslation(currentLanguage, 'finEmi')}
          </span>
          <span className="text-base font-extrabold text-stone-900">
            {formatINR(monthlyEmiPostMoratorium)}
          </span>
        </div>
      </div>

      {/* Moratorium Explanation Banner */}
      <div className="bg-[#FAF9F6] border border-[#2D5A27]/20 rounded-xl p-4 mb-6 text-xs text-stone-800 flex items-start gap-3">
        <ShieldCheck className="w-5 h-5 text-[#2D5A27] shrink-0 mt-0.5" />
        <div>
          <span className="font-bold block text-[#2D5A27] uppercase tracking-wider text-[11px] mb-0.5">
            Moratorium Benefit ({moratoriumMonths} Months Grace Period)
          </span>
          During the initial {moratoriumMonths} months of business setup, you only service simple interest of approx.{' '}
          <strong className="text-stone-900 font-bold">{formatINR(monthlyInterestDuringMoratorium)}/month</strong>. Full
          principal EMI of <strong className="text-[#2D5A27] font-bold">{formatINR(monthlyEmiPostMoratorium)}/month</strong> starts
          only in Month {moratoriumMonths + 1} when your venture produces steady revenue.
        </div>
      </div>

      {/* Amortization Chart & Schedule Table */}
      <div className="border border-stone-200 rounded-xl p-4 sm:p-5 bg-white">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
          <div className="flex items-center gap-2">
            <BarChart3 className="w-4 h-4 text-[#2D5A27]" />
            <h4 className="text-xs font-bold uppercase tracking-wider text-stone-900">
              {getTranslation(currentLanguage, 'finRepaymentTitle')}
            </h4>
          </div>
          <div className="flex items-center gap-3 text-xs">
            <span className="text-stone-600">
              Total Interest: <strong className="text-stone-900">{formatINR(totalInterestPayable)}</strong>
            </span>
            <span className="text-stone-300">|</span>
            <span className="text-stone-600">
              Total Outflow: <strong className="text-[#2D5A27]">{formatINR(totalPayment)}</strong>
            </span>
          </div>
        </div>

        {/* Visual Chart */}
        <div className="h-56 w-full mb-4">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <XAxis dataKey="name" stroke="#78716c" fontSize={11} />
              <YAxis stroke="#78716c" fontSize={11} tickFormatter={(val) => `₹${val / 1000}k`} />
              <Tooltip
                formatter={(val: any) => formatINR(Number(val))}
                contentStyle={{ backgroundColor: '#ffffff', borderRadius: '4px', border: '1px solid #e7e5e4', fontSize: '12px' }}
              />
              <Legend wrapperStyle={{ fontSize: '12px' }} />
              <Bar dataKey="Principal" fill="#2D5A27" radius={[2, 2, 0, 0]} />
              <Bar dataKey="Interest" fill="#F27D26" radius={[2, 2, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Yearly Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead className="bg-stone-100 text-stone-700 font-bold uppercase tracking-wider text-[10px]">
              <tr>
                <th className="py-2 px-3">{getTranslation(currentLanguage, 'year')}</th>
                <th className="py-2 px-3">{getTranslation(currentLanguage, 'principal')} Paid</th>
                <th className="py-2 px-3">{getTranslation(currentLanguage, 'interest')} Paid</th>
                <th className="py-2 px-3">Closing {getTranslation(currentLanguage, 'balance')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-200 text-stone-800">
              {amortizationSchedule.map((row) => (
                <tr key={row.year} className="hover:bg-stone-50 transition-colors">
                  <td className="py-2 px-3 font-bold text-stone-900">Year {row.year}</td>
                  <td className="py-2 px-3 text-[#2D5A27] font-bold">{formatINR(row.principalPaid)}</td>
                  <td className="py-2 px-3 text-[#F27D26] font-semibold">{formatINR(row.interestPaid)}</td>
                  <td className="py-2 px-3 font-medium text-stone-700">{formatINR(row.remainingBalance)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Toggle Detailed Monthly Sample */}
        <div className="mt-4 pt-3 border-t border-stone-200 flex items-center justify-between">
          <button
            onClick={() => setShowMonthlySchedule(!showMonthlySchedule)}
            className="text-xs font-bold text-[#2D5A27] hover:underline flex items-center gap-1 cursor-pointer"
          >
            <span>{showMonthlySchedule ? 'Hide Monthly Breakdown' : 'View First 36 Months Detailed Breakdown'}</span>
            {showMonthlySchedule ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </button>
          <span className="text-[11px] text-stone-500 italic">
            {getTranslation(currentLanguage, 'finAmortizationNote')}
          </span>
        </div>

        {showMonthlySchedule && (
          <div className="mt-3 max-h-60 overflow-y-auto border border-stone-200 rounded">
            <table className="w-full text-[11px] text-left">
              <thead className="bg-stone-100 text-stone-700 sticky top-0 font-semibold uppercase tracking-wider text-[10px]">
                <tr>
                  <th className="p-2">Month</th>
                  <th className="p-2">Phase</th>
                  <th className="p-2">Principal</th>
                  <th className="p-2">Interest</th>
                  <th className="p-2">Total EMI</th>
                  <th className="p-2">Balance</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100 text-stone-700">
                {monthlySampleSchedule.map((m) => (
                  <tr key={m.month} className={m.isMoratorium ? 'bg-[#F27D26]/5' : 'hover:bg-stone-50'}>
                    <td className="p-2 font-medium">Month {m.month}</td>
                    <td className="p-2">
                      {m.isMoratorium ? (
                        <span className="text-[#F27D26] font-bold text-[10px] bg-[#F27D26]/10 px-1.5 py-0.5 rounded border border-[#F27D26]/20">
                          Moratorium
                        </span>
                      ) : (
                        <span className="text-[#2D5A27] font-semibold text-[10px]">Repayment</span>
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
