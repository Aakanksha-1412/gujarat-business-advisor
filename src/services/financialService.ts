import { FinancialPlan } from '../types/index.js';
import { OFFICIAL_SCHEMES } from '../data/schemes/schemes.js';

/**
 * Deterministic Financial Rules Engine for P11 Hackathon Statement.
 * Strictly calculates according to mandated formulas without LLM inference.
 */
export class FinancialService {
  /**
   * Calculates the complete financial structure and repayment plan based on Margin Capital.
   * @param marginCapital Available equity margin in INR entered by the entrepreneur.
   * @param capexRatio Share of project cost spent on equipment; the rest is working capital.
   */
  public static calculateFinancialPlan(marginCapital: number, capexRatio = 0.7): FinancialPlan {
    // Sanitization & bounds check (minimum 5,000 INR)
    const validMargin = Math.max(5000, marginCapital);

    const micro = OFFICIAL_SCHEMES.find((s) => s.schemeCategory === 'Micro Finance Scheme')!;
    const term = OFFICIAL_SCHEMES.find((s) => s.schemeCategory === 'Term Loan Scheme')!;

    // Rule 1: Project Cost = Available Margin Capital / 0.10, up to the largest scheme's ceiling
    const feasibleProjectCost = Math.min(term.maxProjectCost, Math.round(validMargin / 0.10));

    // Rule 2: Scheme routing. P11 Logic A: below ₹1.40 lakh -> Micro Finance.
    // Logic B: ₹1.40 lakh to ₹50 lakh -> Term Loan.
    const scheme = feasibleProjectCost < term.minProjectCost ? micro : term;
    const schemeCategory = scheme.schemeCategory;
    const schemeName =
      scheme === micro ? 'Micro Finance Scheme (Tier-I Rural)' : 'Term Loan Scheme (Tier-II Rural & MSME)';
    const interestRatePercent = scheme.standardInterestRate;
    const tenureYears = scheme.standardTenureYears;
    const moratoriumMonths = scheme.standardMoratoriumMonths;

    // Rule 3: Loan = 90% of Project Cost, never above the scheme's own loan ceiling
    const maximumLoan = Math.min(scheme.maxLoanAmount, Math.round(feasibleProjectCost * scheme.maxLoanRatio));

    // Own money actually used, plus what is left over or still missing
    const ownContribution = Math.min(validMargin, feasibleProjectCost - maximumLoan);
    const surplusMargin = validMargin - ownContribution;
    const fundingShortfall = feasibleProjectCost - maximumLoan - ownContribution;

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

    // Quarterly view: the same instalments grouped in threes.
    // Both moratoriums (3 and 6 months) end exactly on a quarter boundary.
    const quarterlySchedule: FinancialPlan['quarterlySchedule'] = [];
    for (let i = 0; i < monthlySampleSchedule.length; i += 3) {
      const months = monthlySampleSchedule.slice(i, i + 3);
      const principal = months.reduce((sum, item) => sum + item.principal, 0);
      const interest = months.reduce((sum, item) => sum + item.interest, 0);
      quarterlySchedule.push({
        quarter: i / 3 + 1,
        isMoratorium: months[0].isMoratorium,
        principal,
        interest,
        totalPayment: principal + interest,
        balance: months[months.length - 1].balance,
      });
    }

    // Working capital must carry the business until EMIs begin, including moratorium interest.
    // What remains, spread over those months, is the running-cost budget.
    const equipmentCost = Math.round(feasibleProjectCost * capexRatio);
    const workingCapital = feasibleProjectCost - equipmentCost;
    const moratoriumInterest = monthlyInterestDuringMoratorium * moratoriumMonths;
    const monthlyOperatingBudget = Math.max(
      0,
      Math.floor((workingCapital - moratoriumInterest) / moratoriumMonths)
    );
    const monthlyCashNeedAfterMoratorium = monthlyOperatingBudget + monthlyEmiPostMoratorium;

    const totalPayment = maximumLoan + totalInterestPayable;

    return {
      availableMarginCapital: validMargin,
      feasibleProjectCost,
      maximumLoan,
      ownContribution,
      fundingShortfall,
      surplusMargin,
      equipmentCost,
      workingCapital,
      monthlyOperatingBudget,
      monthlyCashNeedAfterMoratorium,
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
      quarterlySchedule,
      monthlySampleSchedule: monthlySampleSchedule.slice(0, 36), // display first 36 months for rich table
    };
  }
}
