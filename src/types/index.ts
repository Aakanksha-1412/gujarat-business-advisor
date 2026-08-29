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

export interface VillageData {
  id: string;
  name: string;
  nameGu?: string;
  nameHi?: string;
  populationEstimate: number;
  householdEstimate: number;
  electricityReliability: 'High' | 'Medium' | 'Low';
  roadConnectivity: 'Paved / Highway Access' | 'Semi-Paved' | 'Rural Link';
  primaryOccupation: string;
  nearestMandiOrTownKm: number;
  bankingPresence: 'Branch in village' | 'CSP / Bank Mitra' | 'Nearby Taluka Headquarter';
  cooperativePresence: string[];
  isPrototypeSample?: boolean;
}

export interface TalukaData {
  id: string;
  name: string;
  nameGu?: string;
  nameHi?: string;
  villages: VillageData[];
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
  sampleIndicatorNote?: string;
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
  verdictLabel: string;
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
    competitionLevel: 'Low' | 'Moderate' | 'High' | 'Very High';
    estimatedDensityNote: string;
    competitorProfile: string;
    differentiationStrategy: string;
  };
  productPricing: {
    suggestedPriceRange: string;
    pricingUnit: string;
    pricingRationale: string;
    relevantMarketFactors: string[];
  };

  // Feasibility Score & Financials
  feasibilityScore: FeasibilityScores;
  financialPlan: FinancialPlan;

  // Next Steps & Advisory
  recommendedNextSteps: RecommendedNextStep[];
  isAiGenerated: boolean;
  retrievedContextSummary?: {
    districtCharacteristics: string;
    villageProfile: string;
    relevantScheme: string;
  };
}

export interface UserInputFormState {
  district: string;
  taluka: string;
  village: string;
  businessCategory: BusinessCategoryKey;
  customCategoryName?: string;
  availableMarginCapital: number;
  language: Language;
}

export interface BusinessComparisonItem {
  category: BusinessCategoryKey;
  label: string;
  demandLevel: 'High' | 'Moderate' | 'Developing';
  competitionLevel: 'Low' | 'Moderate' | 'High';
  budgetFit: 'Optimal' | 'Manageable' | 'Tight';
  riskLevel: 'Low' | 'Moderate' | 'Elevated';
  overallScore: number;
  projectCost: number;
  recommendedScheme: string;
  keyHighlight: string;
}
