import { UserInputFormState, DistrictData, TalukaData, VillageData, BusinessProfile } from '../types';
import { GUJARAT_DISTRICTS, getVillageById } from '../data/gujarat/districts';
import { BUSINESS_PROFILES } from '../data/businesses/categories';
import { FinancialService } from './financialService';

export interface RetrievedRagContext {
  districtInfo: {
    name: string;
    zone: string;
    headquarters: string;
    agroType: string;
    majorProduce: string[];
    industrialPresence: string;
    dairyCooperativeHub: boolean;
    textileEcosystem: boolean;
    averagePurchasingPower: string;
  };
  talukaInfo: {
    name: string;
    prominentClusters: string[];
    majorEconomicActivities: string[];
  };
  villageInfo: {
    name: string;
    populationEstimate: number;
    householdEstimate: number;
    electricityReliability: string;
    roadConnectivity: string;
    primaryOccupation: string;
    nearestMandiOrTownKm: number;
    bankingPresence: string;
    cooperativePresence: string[];
    isPrototypeSample?: boolean;
  };
  businessProfile: BusinessProfile;
  financialEnvelope: ReturnType<typeof FinancialService.calculateFinancialPlan>;
  retrievalSummaryPromptText: string;
}

export class RagService {
  /**
   * Retrieves all contextual records corresponding to the user's location, business category, and financial input.
   */
  public static retrieveContext(input: UserInputFormState): RetrievedRagContext {
    const { district: districtName, taluka: talukaName, village: villageName, businessCategory, availableMarginCapital } = input;

    // 1. Locate District or fallback to first
    const district = GUJARAT_DISTRICTS.find(
      (d) => d.name.toLowerCase().includes(districtName.toLowerCase()) || d.id.toLowerCase() === districtName.toLowerCase()
    ) || GUJARAT_DISTRICTS[0];

    // 2. Locate Taluka or fallback
    const taluka = district.talukas.find(
      (t) => t.name.toLowerCase().includes(talukaName.toLowerCase()) || t.id.toLowerCase() === talukaName.toLowerCase()
    ) || district.talukas[0];

    // 3. Locate Village or fallback
    const village = taluka.villages.find(
      (v) => v.name.toLowerCase().includes(villageName.toLowerCase()) || v.id.toLowerCase() === villageName.toLowerCase()
    ) || taluka.villages[0] || {
      id: 'custom_village',
      name: villageName || 'Local Village',
      populationEstimate: 5000,
      householdEstimate: 1000,
      electricityReliability: 'High' as const,
      roadConnectivity: 'Paved / Highway Access' as const,
      primaryOccupation: 'Agriculture & Dairy',
      nearestMandiOrTownKm: 8,
      bankingPresence: 'Branch in village' as const,
      cooperativePresence: ['Village Dairy Cooperative Society', 'PACS'],
      isPrototypeSample: true,
    };

    // 4. Retrieve Business Profile
    const profile = BUSINESS_PROFILES[businessCategory] || BUSINESS_PROFILES.dairy;

    // 5. Calculate Financial Structuring via deterministic engine
    const financialEnvelope = FinancialService.calculateFinancialPlan(availableMarginCapital);

    // 6. Build structured context text for RAG injection into LLM
    const retrievalSummaryPromptText = `
=== RETRIEVED KNOWLEDGE BASE CONTEXT (GUJARAT RURAL ENTERPRISE REPOSITORY) ===
1. GEOGRAPHIC & DEMOGRAPHIC PROFILE:
- Location: Village ${village.name}, Taluka ${taluka.name}, District ${district.name} (${district.zone}, Gujarat)
- Village Population Estimate: ~${village.populationEstimate.toLocaleString('en-IN')} residents (${village.householdEstimate} households)
- Primary Village Occupation: ${village.primaryOccupation}
- Road Connectivity: ${village.roadConnectivity} | Power Reliability: ${village.electricityReliability}
- Market Access: ${village.nearestMandiOrTownKm} km to nearest APMC Mandi / Commercial Town
- Financial & Cooperative Infrastructure: ${village.bankingPresence}; Active Cooperatives: ${village.cooperativePresence.join(', ')}
- District Macro Agro-Industrial Profile: ${district.marketCharacteristics.agroType}; Major Produce: ${district.marketCharacteristics.majorProduce.join(', ')}; Purchasing Power: ${district.marketCharacteristics.averagePurchasingPower}
- Prominent Taluka Business Clusters: ${taluka.prominentClusters.join(', ')}

2. PROPOSED BUSINESS CATEGORY PROFILE:
- Category: ${profile.label}
- Sector Description: ${profile.description}
- Benchmark Capex Ratio: ${Math.round(profile.typicalCapexRatio * 100)}% Capex, ${Math.round((1 - profile.typicalCapexRatio) * 100)}% Working Capital
- Typical Breakeven Period: ~${profile.typicalBreakevenMonths} months
- Typical Gross Profit Margin: ${profile.typicalGrossMarginPercent}
- Essential Equipment: ${profile.requiredEquipments.join('; ')}
- Raw Material Sources: ${profile.rawMaterialSource}
- Target Buyers: ${profile.targetCustomerSegments.join('; ')}
- Typical Distribution: ${profile.distributionChannels.join('; ')}
- Critical Operating Risks: ${profile.commonRisks.join('; ')}
- Pricing Benchmark: ${profile.marketPricingGuide.suggestedRange} (${profile.marketPricingGuide.notes})

3. DETERMINISTIC FINANCIAL STRUCTURING (PRE-CALCULATED BY FINANCIAL RULES ENGINE):
- Available Margin Capital (Own Equity ~10%): ₹${financialEnvelope.ownContribution.toLocaleString('en-IN')}
- Feasible Total Project Cost: ₹${financialEnvelope.feasibleProjectCost.toLocaleString('en-IN')}
- Maximum Loan Eligibility (90%): ₹${financialEnvelope.maximumLoan.toLocaleString('en-IN')}
- Recommended Scheme: ${financialEnvelope.schemeName} (${financialEnvelope.schemeCategory})
- Applicable Interest Rate: ${financialEnvelope.interestRatePercent}% per annum
- Loan Tenure: ${financialEnvelope.tenureYears} Years (${financialEnvelope.tenureMonths} Months)
- Grace Moratorium Period: ${financialEnvelope.moratoriumMonths} Months
- Estimated Post-Moratorium Monthly EMI: ₹${financialEnvelope.monthlyEmiPostMoratorium.toLocaleString('en-IN')}
================================================================================
`;

    return {
      districtInfo: {
        name: district.name,
        zone: district.zone,
        headquarters: district.headquarters,
        agroType: district.marketCharacteristics.agroType,
        majorProduce: district.marketCharacteristics.majorProduce,
        industrialPresence: district.marketCharacteristics.industrialPresence,
        dairyCooperativeHub: district.marketCharacteristics.dairyCooperativeHub,
        textileEcosystem: district.marketCharacteristics.textileEcosystem,
        averagePurchasingPower: district.marketCharacteristics.averagePurchasingPower,
      },
      talukaInfo: {
        name: taluka.name,
        prominentClusters: taluka.prominentClusters,
        majorEconomicActivities: taluka.majorEconomicActivities,
      },
      villageInfo: {
        name: village.name,
        populationEstimate: village.populationEstimate,
        householdEstimate: village.householdEstimate,
        electricityReliability: village.electricityReliability,
        roadConnectivity: village.roadConnectivity,
        primaryOccupation: village.primaryOccupation,
        nearestMandiOrTownKm: village.nearestMandiOrTownKm,
        bankingPresence: village.bankingPresence,
        cooperativePresence: village.cooperativePresence,
        isPrototypeSample: village.isPrototypeSample,
      },
      businessProfile: profile,
      financialEnvelope,
      retrievalSummaryPromptText,
    };
  }
}
