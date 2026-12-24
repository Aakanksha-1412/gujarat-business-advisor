import { CompetitionLevel, FinancialPlan, UserInputFormState } from '../types/index.js';
import { BUSINESS_PROFILES } from '../data/businesses/categories.js';
import { LocalMarket } from './marketService.js';

/**
 * Transparent scoring rules. The thresholds and weights are this prototype's
 * planning assumptions, not an official credit score.
 */

/** People for each similar business (including the new one) within 5 km. */
export function getCompetitionLevel(market: LocalMarket, knownCompetitors?: number): CompetitionLevel {
  if (knownCompetitors === undefined) return 'Unknown';
  const peoplePerBusiness = market.peopleWithin5Km / (knownCompetitors + 1);
  if (peoplePerBusiness >= 10000) return 'Low';
  if (peoplePerBusiness >= 4000) return 'Moderate';
  if (peoplePerBusiness >= 1500) return 'High';
  return 'Very High';
}

/** Rupees each nearby household would have to spend per month to cover running costs and EMI. */
export function getMonthlyNeedPerHousehold(market: LocalMarket, plan: FinancialPlan): number {
  return Math.ceil(plan.monthlyCashNeedAfterMoratorium / (market.peopleWithin5Km / market.householdSize));
}

export const SCORE_WEIGHTS = {
  demand: 0.25,
  competition: 0.15,
  budgetFit: 0.2,
  opportunity: 0.2,
  risk: 0.1,
  pricing: 0.1,
};

export function scoreBusiness(input: UserInputFormState, market: LocalMarket, plan: FinancialPlan) {
  const profile = BUSINESS_PROFILES[input.businessCategory];
  const people = market.peopleWithin5Km;
  const power = market.district.marketCharacteristics.averagePurchasingPower;

  const demandBase = people >= 40000 ? 80 : people >= 15000 ? 72 : people >= 5000 ? 60 : 45;
  const demand = demandBase + (power === 'High' ? 8 : power === 'Developing' ? -8 : 0);

  const competitionLevel = getCompetitionLevel(market, input.knownCompetitors);
  const competition = { Low: 85, Moderate: 68, High: 45, 'Very High': 25, Unknown: 50 }[competitionLevel];

  const need = getMonthlyNeedPerHousehold(market, plan);
  const needScore = need <= 10 ? 88 : need <= 30 ? 76 : need <= 75 ? 60 : need <= 150 ? 42 : 25;
  // A small project is easy to repay but may not buy a workable setup, so it never scores as a strong fit
  const isSmallProject = plan.schemeCategory === 'Micro Finance Scheme';
  const budgetFit = isSmallProject ? Math.min(55, needScore) : needScore;

  const matches = market.distinctSupport;
  const opportunity = matches >= 3 ? 88 : matches === 2 ? 80 : matches === 1 ? 70 : 50;

  // Months between the end of the moratorium and the typical breakeven point
  const gap = profile.typicalBreakevenMonths - plan.moratoriumMonths;
  const risk = gap <= 3 ? 84 : gap <= 6 ? 72 : gap <= 9 ? 60 : 48;

  const margins = (profile.typicalGrossMarginPercent.match(/\d+/g) || ['20']).map(Number);
  const margin = margins.reduce((a, b) => a + b, 0) / margins.length;
  const pricing = Math.round(Math.min(90, 40 + margin));

  const overall = Math.round(
    demand * SCORE_WEIGHTS.demand +
      competition * SCORE_WEIGHTS.competition +
      budgetFit * SCORE_WEIGHTS.budgetFit +
      opportunity * SCORE_WEIGHTS.opportunity +
      risk * SCORE_WEIGHTS.risk +
      pricing * SCORE_WEIGHTS.pricing
  );

  return { overall, demand, competition, competitionLevel, budgetFit, isSmallProject, need, opportunity, risk, gap, pricing };
}
