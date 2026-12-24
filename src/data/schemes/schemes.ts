export interface SchemeDefinition {
  id: string;
  name: string;
  nameGu: string;
  nameHi: string;
  schemeCategory: 'Micro Finance Scheme' | 'Term Loan Scheme' | 'Special Assistance';
  minProjectCost: number;
  maxProjectCost: number;
  marginContributionRatio: number; // 0.10 (10%)
  maxLoanRatio: number; // 0.90 (90%)
  maxLoanAmount: number; // absolute loan ceiling in INR
  standardInterestRate: number; // e.g. 6.5% or 8%
  standardTenureYears: number; // e.g. 3 or 7
  standardMoratoriumMonths: number; // e.g. 3 or 6
  subsidiesOrRebates?: string;
  eligibilityConditions: string[];
  requiredDocuments: string[];
  officialNodalAgencies: string[];
  disclaimer: string;
}

export const OFFICIAL_SCHEMES: SchemeDefinition[] = [
  {
    id: 'micro_finance_scheme',
    name: 'Micro Finance Scheme (Rural Enterprise Tier-I)',
    nameGu: 'માઇક્રો ફાઇનાન્સ યોજના (ગ્રામીણ લઘુ ઉદ્યોગ ટાયર-૧)',
    nameHi: 'माइक्रो फाइनेंस योजना (ग्रामीण सूक्ष्म उद्यम टियर-१)',
    schemeCategory: 'Micro Finance Scheme',
    minProjectCost: 10000,
    maxProjectCost: 139999, // < 1,40,000
    marginContributionRatio: 0.10, // 10%
    maxLoanRatio: 0.90, // 90%
    maxLoanAmount: 125000, // ₹1.25 lakh ceiling
    standardInterestRate: 6.5,
    standardTenureYears: 3,
    standardMoratoriumMonths: 3,
    subsidiesOrRebates: 'Interest subvention of 2% for timely quarterly repayments and female enterprise heads.',
    eligibilityConditions: [
      'Total Project Cost is less than ₹1,40,000.',
      'Promoter must provide a minimum 10% margin capital.',
      'Applicant must be a permanent resident of Gujarat rural or semi-urban area (18+ years).',
      'No active default in any Scheduled Commercial Bank, DCCB, or Regional Rural Bank (RRB).',
    ],
    requiredDocuments: [
      'Aadhaar Card and PAN Card of applicant',
      'Gram Panchayat / Talati Residence Certificate & Land/Rent agreement',
      'Bank Account Passbook / Statement (6 months)',
      'Basic quotation for tools/equipment or cattle purchase receipt draft',
      'Passport size photographs & Self-declaration of no prior defaults',
    ],
    officialNodalAgencies: [
      'District Industries Centre (DIC) Gujarat',
      'Gujarat Rural Industries Marketing Corporation (GRIMCO)',
      'Local District Central Co-operative Bank (DCCB) / Lead Bank',
    ],
    disclaimer: 'Figures generated are deterministic based on P11 problem statement rules for preliminary planning. Sanction subject to bank verification.',
  },
  {
    id: 'term_loan_scheme',
    name: 'Term Loan Scheme (SME & Agro-Processing Tier-II)',
    nameGu: 'ટર્મ લોન યોજના (એસએમઈ અને કૃષિ પ્રક્રિયા ટાયર-૨)',
    nameHi: 'टर्म लोन योजना (एसएमई एवं कृषि प्रसंस्करण टियर-२)',
    schemeCategory: 'Term Loan Scheme',
    minProjectCost: 140000,
    maxProjectCost: 5000000, // ₹1.40L to ₹50L
    marginContributionRatio: 0.10,
    maxLoanRatio: 0.90,
    maxLoanAmount: 4500000, // ₹45 lakh ceiling
    standardInterestRate: 8.0,
    standardTenureYears: 7,
    standardMoratoriumMonths: 6,
    subsidiesOrRebates: 'Capital subsidy eligibility under Gujarat Industrial Policy / PMEGP linked subsidy up to 25%-35% for rural projects.',
    eligibilityConditions: [
      'Project Cost is between ₹1,40,000 and ₹50,00,000.',
      'Entrepreneur contributes minimum 10% equity / margin capital.',
      'Clear project viable location with electricity/water availability.',
      'Satisfactory CIBIL / Credit verification of applicant.',
    ],
    requiredDocuments: [
      'Aadhaar Card, PAN Card, and Voter ID',
      'Detailed Project Report (DPR) / Machinery quotation from GST registered vendor',
      'Gram Panchayat No Objection Certificate (NOC) / Land ownership document (7/12 & 8-A)',
      'Last 12-month Bank Statement & ITR (if filed)',
      'Udyam Registration Certificate & Electricity bill proof',
    ],
    officialNodalAgencies: [
      'Gujarat State Financial Corporation (GSFC)',
      'National Bank for Agriculture and Rural Development (NABARD)',
      'Scheduled Commercial Banks & Gujarat Lead District Offices',
    ],
    disclaimer: 'Loan sanction and applicable interest rate depend on final evaluation by the credit committee of the respective financing institution.',
  },
];
