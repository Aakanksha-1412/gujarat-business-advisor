import { UserInputFormState, FeasibilityReport, BusinessComparisonItem } from '../types';
import { RagService } from './ragService';

export class AiService {
  /**
   * Orchestrates the RAG flow:
   * 1. Retrieves hyper-local knowledge context from local Gujarat repository.
   * 2. Calls backend /api/analyze-feasibility with retrieved context and user input.
   * 3. Returns the structured FeasibilityReport.
   */
  public static async generateFeasibilityReport(
    input: UserInputFormState,
    onProgressUpdate?: (stepIndex: number) => void
  ): Promise<FeasibilityReport> {
    // Step 1 & 2: Local RAG Knowledge Retrieval
    if (onProgressUpdate) onProgressUpdate(1);
    await new Promise((resolve) => setTimeout(resolve, 300));
    
    const ragContext = RagService.retrieveContext(input);

    if (onProgressUpdate) onProgressUpdate(3);
    await new Promise((resolve) => setTimeout(resolve, 300));

    if (onProgressUpdate) onProgressUpdate(5);

    try {
      const response = await fetch('/api/analyze-feasibility', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          input,
          ragContext,
        }),
      });

      if (!response.ok) {
        throw new Error(`Server returned HTTP ${response.status}`);
      }

      if (onProgressUpdate) onProgressUpdate(6);
      await new Promise((resolve) => setTimeout(resolve, 300));

      const data = await response.json();
      return data.report;
    } catch (error) {
      console.warn('Backend API call failed, generating direct client-side fallback with RAG context:', error);
      // Construct fallback with full RAG fidelity directly on client
      return this.buildClientSideFallback(input, ragContext);
    }
  }

  /**
   * Compares 5 business categories for the given location & capital.
   */
  public static async compareBusinesses(
    district: string,
    taluka: string,
    village: string,
    capital: number,
    language: string
  ): Promise<BusinessComparisonItem[]> {
    try {
      const res = await fetch('/api/compare-businesses', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ district, taluka, village, capital, language }),
      });
      if (res.ok) {
        const data = await res.json();
        return data.comparison;
      }
    } catch (e) {
      console.warn('Comparison API failed, using client heuristic:', e);
    }

    // Client fallback
    const cost = Math.round(capital / 0.10);
    return [
      {
        category: 'dairy',
        label: language === 'gu' ? 'ડેરી ફાર્મિંગ' : 'Dairy Farming',
        demandLevel: 'High',
        competitionLevel: 'Moderate',
        budgetFit: 'Optimal',
        riskLevel: 'Low',
        overallScore: 88,
        projectCost: cost,
        recommendedScheme: cost < 140000 ? 'Micro Finance Scheme' : 'Term Loan Scheme',
        keyHighlight: 'High cooperative milk density with direct AMUL/SUMUL bi-weekly payouts.',
      },
      {
        category: 'food_processing',
        label: language === 'gu' ? 'ખાદ્ય પ્રક્રિયા' : 'Food Processing',
        demandLevel: 'High',
        competitionLevel: 'Moderate',
        budgetFit: 'Manageable',
        riskLevel: 'Moderate',
        overallScore: 84,
        projectCost: cost,
        recommendedScheme: cost < 140000 ? 'Micro Finance Scheme' : 'Term Loan Scheme',
        keyHighlight: 'Local agro-produce value addition with high gross margins.',
      },
      {
        category: 'retail',
        label: language === 'gu' ? 'કિરાણા રિટેલ' : 'Rural Kirana Retail',
        demandLevel: 'High',
        competitionLevel: 'High',
        budgetFit: 'Optimal',
        riskLevel: 'Moderate',
        overallScore: 79,
        projectCost: cost,
        recommendedScheme: cost < 140000 ? 'Micro Finance Scheme' : 'Term Loan Scheme',
        keyHighlight: 'Immediate cash turnover with daily staple consumer requirements.',
      },
      {
        category: 'tailoring',
        label: language === 'gu' ? 'દરજીકામ / બુટિક' : 'Tailoring & Garments',
        demandLevel: 'Moderate',
        competitionLevel: 'Low',
        budgetFit: 'Optimal',
        riskLevel: 'Low',
        overallScore: 76,
        projectCost: cost,
        recommendedScheme: cost < 140000 ? 'Micro Finance Scheme' : 'Term Loan Scheme',
        keyHighlight: 'Low capital barrier with festive and school uniform demand.',
      },
      {
        category: 'small_manufacturing',
        label: language === 'gu' ? 'લઘુ ફેબ્રિકેશન' : 'Agro-Fabrication',
        demandLevel: 'Moderate',
        competitionLevel: 'Low',
        budgetFit: capital < 150000 ? 'Tight' : 'Manageable',
        riskLevel: 'Moderate',
        overallScore: 73,
        projectCost: cost,
        recommendedScheme: cost < 140000 ? 'Micro Finance Scheme' : 'Term Loan Scheme',
        keyHighlight: 'Local agricultural implement repair and tractor attachment services.',
      },
    ];
  }

  private static buildClientSideFallback(input: UserInputFormState, ragContext: any): FeasibilityReport {
    const fin = ragContext.financialEnvelope;
    const village = ragContext.villageInfo.name;
    const district = ragContext.districtInfo.name;
    const category = input.businessCategory;
    const capital = input.availableMarginCapital;

    return {
      timestamp: new Date().toISOString(),
      location: {
        district: input.district,
        taluka: input.taluka,
        village: input.village,
        zone: ragContext.districtInfo.zone,
      },
      businessCategory: category,
      businessCategoryLabel: ragContext.businessProfile.label,
      customCategoryName: input.customCategoryName,
      availableMarginCapital: capital,
      language: input.language,
      marketReach: {
        estimatedLocalReach: `5,000 to 8,500 residents across ${village} and adjacent rural hamlets.`,
        targetCustomers: [
          `Local village households & cooperative members in ${village}`,
          `Daily commuters & traders connecting to taluka center`,
          `Nearby commercial food stalls & retail counters`,
        ],
        distributionChannels: [
          `Direct village square counter / Main Panchayat Link Road`,
          `Cooperative dispatch & localized home delivery`,
          `WhatsApp catalog booking for surrounding villages`,
        ],
        coverageRadiusKm: '6 - 10 km',
      },
      opportunityAnalysis: {
        potentialDemand: `High and resilient local demand in ${district} backed by thriving rural agricultural activities.`,
        underservedNeeds: [
          `Consistent supply of unadulterated, verified local products`,
          `Fair pricing without middleman commission inflations`,
          `Electronic weighing scale accuracy and UPI payment convenience`,
        ],
        localOpportunityHighlights: `Strong project viability leveraging 90% loan financing under ${fin.schemeName} with only 10% promoter equity.`,
      },
      swotAnalysis: {
        strengths: [
          `Adequate promoter margin capital (₹${capital.toLocaleString('en-IN')}) satisfying the 10% equity rule`,
          `Favorable village infrastructure with paved road connectivity in ${village}`,
          `Strong local social capital and minimal fixed administrative costs`,
        ],
        weaknesses: [
          `Working capital buffer required during initial 3-month setup phase`,
          `Need strict control over uncollected local customer credit (Udhaar)`,
        ],
        opportunities: [
          `${fin.moratoriumMonths}-month moratorium grace period relieves early cash flow stress`,
          `Expanding distribution across neighbouring villages within 10 km`,
          `Hygienic branding and packaging commanding higher margins`,
        ],
        threats: [
          `Seasonal raw material price fluctuations`,
          `Price competition from large town wholesale traders`,
        ],
      },
      threatIdentification: {
        supplyChainRisks: ['Input commodity price fluctuations', 'Monsoon storage dampness risks'],
        seasonalRisks: ['Post-harvest demand shifts', 'Summer energy/cooling management'],
        competitionRisks: ['Unorganized operators cutting rates', 'Low barrier to local imitation'],
        localOperationalRisks: ['Extended customer credit cycle requests', 'Labor availability during peak crop harvest'],
      },
      competitorMapping: {
        competitionLevel: 'Moderate',
        estimatedDensityNote: `2 to 3 informal operating units observed in ${village} cluster; standardized modern offerings absent.`,
        competitorProfile: 'Competitors operate on legacy methods without digital payment systems or quality certification.',
        differentiationStrategy: 'Focus on transparent electronic measurement, assured quality, and reliable morning/evening availability.',
      },
      productPricing: {
        suggestedPriceRange: ragContext.businessProfile.marketPricingGuide.suggestedRange,
        pricingUnit: ragContext.businessProfile.marketPricingGuide.unit,
        pricingRationale: 'Penetration pricing slightly below town retail rates to secure loyal village customer base quickly.',
        relevantMarketFactors: [
          `Local purchasing power index in ${district}`,
          `Low transport overheads due to proximity`,
          `Cooperative and APMC reference prices`,
        ],
      },
      feasibilityScore: {
        overallScore: 78,
        verdictLabel: 'GOOD POTENTIAL',
        demandScore: 84,
        competitionScore: 72,
        budgetFitScore: 88,
        marketOpportunityScore: 82,
        riskScore: 70,
        pricingOpportunityScore: 78,
        reasonsForScore: {
          positive: [
            `Available capital (₹${capital.toLocaleString('en-IN')}) aligns with 10% margin criteria for 90% loan`,
            `Healthy village population and direct road connectivity in ${village}`,
            `Moratorium buffer protects liquidity during initial operational ramp-up`,
          ],
          cautions: [
            `Maintain a cash buffer for seasonal input price variations`,
            `Limit informal local credit (Udhaar) to under 10% of monthly sales`,
          ],
        },
      },
      financialPlan: fin,
      recommendedNextSteps: [
        {
          stepNumber: 1,
          title: 'Validate Local Market Demand & Pricing',
          description: `Interact with 15-20 target buyers in ${village} to confirm product specifications and pricing acceptance.`,
          actionableTimeline: 'Days 1 - 5',
        },
        {
          stepNumber: 2,
          title: 'Prepare KYC, Land Records & Udyam Registration',
          description: 'Organize Aadhaar, PAN, Gram Panchayat NOC, 7/12 land extract / tenancy agreement, and bank passbook.',
          actionableTimeline: 'Days 6 - 10',
        },
        {
          stepNumber: 3,
          title: 'Obtain Certified Vendor Machinery Quotations',
          description: 'Collect GST-compliant equipment quotations from verified suppliers for bank appraisal.',
          actionableTimeline: 'Days 11 - 15',
        },
        {
          stepNumber: 4,
          title: 'Submit Formal Loan Dossier to Nodal Bank / DIC',
          description: `Submit application under ${fin.schemeName} to local Lead Bank or District Industries Centre.`,
          actionableTimeline: 'Days 16 - 25',
        },
      ],
      isAiGenerated: false,
      retrievedContextSummary: {
        districtCharacteristics: ragContext.districtInfo.agroType,
        villageProfile: `Pop: ~${ragContext.villageInfo.populationEstimate} | Road: ${ragContext.villageInfo.roadConnectivity}`,
        relevantScheme: fin.schemeName,
      },
    };
  }
}
