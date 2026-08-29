import { FinancialPlan } from '../types';
import { OFFICIAL_SCHEMES } from '../data/schemes/schemes';

/**
 * Deterministic Financial Rules Engine for P11 Hackathon Statement.
 * Strictly calculates according to mandated formulas without LLM inference.
 */
export class FinancialService {
  /**
   * Calculates the complete financial structure and repayment plan based on Margin Capital.
   * @param marginCapital Available equity margin in INR entered by the entrepreneur.
   */
  public static calculateFinancialPlan(marginCapital: number): FinancialPlan {
    // Sanitization & bounds check (minimum 5,000 INR)
    const validMargin = Math.max(5000, marginCapital);

    // Rule 1: Project Cost = Available Margin Capital / 0.10 (Margin is approx 10%)
    const feasibleProjectCost = Math.round(validMargin / 0.10);

    // Rule 2: Maximum Loan = 90% of Project Cost
    let maximumLoan = Math.round(feasibleProjectCost * 0.90);
    const ownContribution = validMargin;

    // Upper limit safeguard (e.g. ₹50,00,000 max scheme eligibility)
    const cappedProjectCost = Math.min(5000000, feasibleProjectCost);
    if (feasibleProjectCost > 5000000) {
      maximumLoan = Math.round(cappedProjectCost * 0.90);
    }

    // Scheme Routing based on Project Cost
    let schemeCategory: 'Micro Finance Scheme' | 'Term Loan Scheme' = 'Micro Finance Scheme';
    let schemeName = 'Micro Finance Scheme';
    let interestRatePercent = 6.5;
    let tenureYears = 3;
    let moratoriumMonths = 3;

    if (cappedProjectCost < 140000) {
      schemeCategory = 'Micro Finance Scheme';
      schemeName = 'Micro Finance Scheme (Tier-I Rural)';
      interestRatePercent = 6.5;
      tenureYears = 3;
      moratoriumMonths = 3;
    } else {
      schemeCategory = 'Term Loan Scheme';
      schemeName = 'Term Loan Scheme (Tier-II Rural & MSME)';
      interestRatePercent = 8.0;
      tenureYears = 7;
      moratoriumMonths = 6;
    }

    const totalTenureMonths = tenureYears * 12;
    const repaymentMonths = Math.max(1, totalTenureMonths - moratoriumMonths);

    // Standard Amortization Math
    const monthlyRate = (interestRatePercent / 100) / 12;
    
    // EMI Calculation on reducing balance for repayment period
    // EMI = [P * r * (1+r)^N] / [(1+r)^N - 1]
    const numerator = maximumLoan * monthlyRate * Math.pow(1 + monthlyRate, repaymentMonths);
    const denominator = Math.pow(1 + monthlyRate, repaymentMonths) - 1;
    const monthlyEmiPostMoratorium = Math.round(numerator / denominator);
    
    // Monthly simple interest payment during moratorium
    const monthlyInterestDuringMoratorium = Math.round(maximumLoan * monthlyRate);

    // Build Amortization Schedules
    let balance = maximumLoan;
    const monthlySampleSchedule: FinancialPlan['monthlySampleSchedule'] = [];
    let totalInterestPayable = 0;

    // Moratorium months
    for (let m = 1; m <= moratoriumMonths; m++) {
      const interest = monthlyInterestDuringMoratorium;
      totalInterestPayable += interest;
      monthlySampleSchedule.push({
        month: m,
        isMoratorium: true,
        principal: 0,
        interest: interest,
        emi: interest,
        balance: balance,
      });
    }

    // Active Repayment months
    for (let m = 1; m <= repaymentMonths; m++) {
      const currentMonth = moratoriumMonths + m;
      const interestForMonth = Math.round(balance * monthlyRate);
      let principalForMonth = monthlyEmiPostMoratorium - interestForMonth;

      // Handle final month rounding
      if (m === repaymentMonths || balance - principalForMonth < 0) {
        principalForMonth = balance;
      }

      balance = Math.max(0, balance - principalForMonth);
      totalInterestPayable += interestForMonth;

      monthlySampleSchedule.push({
        month: currentMonth,
        isMoratorium: false,
        principal: principalForMonth,
        interest: interestForMonth,
        emi: principalForMonth + interestForMonth,
        balance: balance,
      });

      if (balance <= 0) break;
    }

    // Yearly Aggregation for high-level charts and tables
    const amortizationSchedule: FinancialPlan['amortizationSchedule'] = [];
    for (let year = 1; year <= tenureYears; year++) {
      const startMonth = (year - 1) * 12 + 1;
      const endMonth = year * 12;

      const monthsInYear = monthlySampleSchedule.filter(
        (entry) => entry.month >= startMonth && entry.month <= endMonth
      );

      const principalPaidInYear = monthsInYear.reduce((sum, item) => sum + item.principal, 0);
      const interestPaidInYear = monthsInYear.reduce((sum, item) => sum + item.interest, 0);
      const lastMonthBalance = monthsInYear.length > 0 ? monthsInYear[monthsInYear.length - 1].balance : 0;

      amortizationSchedule.push({
        year,
        principalPaid: Math.round(principalPaidInYear),
        interestPaid: Math.round(interestPaidInYear),
        remainingBalance: Math.round(lastMonthBalance),
      });
    }

    const totalPayment = maximumLoan + totalInterestPayable;

    return {
      availableMarginCapital: ownContribution,
      feasibleProjectCost: cappedProjectCost,
      maximumLoan,
      ownContribution,
      marginPercent: 10,
      loanPercent: 90,
      schemeName,
      schemeCategory,
      interestRatePercent,
      tenureYears,
      tenureMonths: totalTenureMonths,
      moratoriumMonths,
      monthlyEmiPostMoratorium,
      monthlyInterestDuringMoratorium,
      totalInterestPayable: Math.round(totalInterestPayable),
      totalPayment: Math.round(totalPayment),
      amortizationSchedule,
      monthlySampleSchedule: monthlySampleSchedule.slice(0, 36), // display first 36 months for rich table
    };
  }
}
