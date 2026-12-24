export type Language = 'en' | 'gu' | 'hi';

export type BusinessCategoryKey =
  | 'dairy'
  | 'retail'
  | 'textile'
  | 'tailoring'
  | 'food_processing'
  | 'small_manufacturing'
  | 'handicraft'
  | 'other';

/** [village name, Census 2011 population] */
export type CensusVillage = [name: string, population: number];

export interface TalukaCensus {
  ruralPopulation: number;
  ruralHouseholds: number;
  ruralAreaKm2: number;
  villages: CensusVillage[];
}

export type CompetitionLevel = 'Low' | 'Moderate' | 'High' | 'Very High' | 'Unknown';

export interface MappedCompetitors {
  count: number;
  /** Place the 10 km search was centred on. */
  around: string;
}

export interface TalukaData {
  id: string;
  name: string;
  nameGu?: string;
  nameHi?: string;
  prominentClusters: string[];
  majorEconomicActivities: string[];
}

export interface DistrictData {
  id: string;
  name: string;
  nameGu?: string;
  nameHi?: string;
  zone: 'Central Gujarat' | 'North Gujarat' | 'Saurashtra' | 'South Gujarat' | 'Kutch';
  headquarters: string;
  talukas: TalukaData[];
  marketCharacteristics: {
    agroType: string;
    majorProduce: string[];
    industrialPresence: string;
    dairyCooperativeHub: boolean;
    textileEcosystem: boolean;
    averagePurchasingPower: 'High' | 'Moderate' | 'Developing';
  };
}

export interface BusinessProfile {
  id: BusinessCategoryKey;
  label: string;
  labelGu: string;
  labelHi: string;
  description: string;
  typicalCapexRatio: number; // e.g. 0.70 capex, 0.30 working capital
  typicalBreakevenMonths: number;
  typicalGrossMarginPercent: string;
  requiredEquipments: string[];
  rawMaterialSource: string;
  targetCustomerSegments: string[];
  distributionChannels: string[];
  commonRisks: string[];
  licensesAndCompliance: string[];
  marketPricingGuide: {
    unit: string;
    suggestedRange: string;
    notes: string;
  };
}

export interface FinancialPlan {
  availableMarginCapital: number;
  feasibleProjectCost: number;
  maximumLoan: number;
  ownContribution: number;
  /** Project cost not covered by the capped loan + own money (loan ceiling reached). */
  fundingShortfall: number;
  /** Own money left over because the project cost hit the scheme ceiling. */
  surplusMargin: number;
  equipmentCost: number;
  workingCapital: number;
  /** Monthly running-cost budget the working capital can fund until EMIs begin. */
  monthlyOperatingBudget: number;
  /** Running costs + EMI: what the business must bring in each month after the moratorium. */
  monthlyCashNeedAfterMoratorium: number;
  marginPercent: number;
  loanPercent: number;
  schemeName: string;
  schemeCategory: 'Micro Finance Scheme' | 'Term Loan Scheme' | 'Special Assistance';
  interestRatePercent: number;
  tenureYears: number;
  tenureMonths: number;
  moratoriumMonths: number;
  monthlyEmiPostMoratorium: number;
  monthlyInterestDuringMoratorium: number;
  totalInterestPayable: number;
  totalPayment: number;
  amortizationSchedule: {
    year: number;
    principalPaid: number;
    interestPaid: number;
    remainingBalance: number;
  }[];
  quarterlySchedule: {
    quarter: number;
    isMoratorium: boolean;
    principal: number;
    interest: number;
    totalPayment: number;
    balance: number;
  }[];
  monthlySampleSchedule: {
    month: number;
    isMoratorium: boolean;
    principal: number;
    interest: number;
    emi: number;
    balance: number;
  }[];
}

export interface FeasibilityScores {
  overallScore: number;
  demandScore: number;
  competitionScore: number;
  budgetFitScore: number;
  marketOpportunityScore: number;
  riskScore: number;
  pricingOpportunityScore: number;
  reasonsForScore: {
    positive: string[];
    cautions: string[];
  };
}

export interface SWOTAnalysis {
  strengths: string[];
  weaknesses: string[];
  opportunities: string[];
  threats: string[];
}

export interface RecommendedNextStep {
  stepNumber: number;
  title: string;
  description: string;
  actionableTimeline: string;
}

export interface FeasibilityReport {
  timestamp: string;
  location: {
    district: string;
    taluka: string;
    village: string;
    zone?: string;
  };
  businessCategory: BusinessCategoryKey;
  businessCategoryLabel: string;
  customCategoryName?: string;
  availableMarginCapital: number;
  language: Language;
  
  // 6 Required Core Components
  marketReach: {
    estimatedLocalReach: string;
    targetCustomers: string[];
    distributionChannels: string[];
    coverageRadiusKm: string;
  };
  opportunityAnalysis: {
    potentialDemand: string;
    underservedNeeds: string[];
    localOpportunityHighlights: string;
  };
  swotAnalysis: SWOTAnalysis;
  threatIdentification: {
    supplyChainRisks: string[];
    seasonalRisks: string[];
    competitionRisks: string[];
    localOperationalRisks: string[];
  };
  competitorMapping: {
    competitionLevel: CompetitionLevel;
    estimatedDensityNote: string;
    competitorProfile: string;
    differentiationStrategy: string;
    searchUrl: string;
  };
  productPricing: {
    suggestedPriceRange: string;
    pricingUnit: string;
    pricingRationale: string;
    relevantMarketFactors: string[];
  };

  // Feasibility Score & Financials
  feasibilityScore: FeasibilityScores;
  /** The one risk to plan for first, chosen by fixed rules. */
  mainRisk: string;
  financialPlan: FinancialPlan;

  // Next Steps & Advisory
  recommendedNextSteps: RecommendedNextStep[];
  isAiGenerated: boolean;
}

export interface UserInputFormState {
  district: string;
  taluka: string;
  village: string;
  businessCategory: BusinessCategoryKey;
  customCategoryName?: string;
  availableMarginCapital: number;
  language: Language;
  /** Similar businesses within 5 km, counted by the user. */
  knownCompetitors?: number;
}

export interface BusinessComparisonItem {
  category: BusinessCategoryKey;
  label: string;
  demandLevel: 'High' | 'Moderate' | 'Low';
  riskLevel: 'High' | 'Moderate' | 'Low';
  overallScore: number;
  projectCost: number;
  maximumLoan: number;
  keyHighlight: string;
}
