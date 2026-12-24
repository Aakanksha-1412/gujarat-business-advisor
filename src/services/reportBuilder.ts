import {
  BusinessCategoryKey,
  BusinessComparisonItem,
  FeasibilityReport,
  Language,
  MappedCompetitors,
  UserInputFormState,
} from '../types/index.js';
import { BUSINESS_PROFILES } from '../data/businesses/categories.js';
import { BUSINESS_LOCAL_TEXT } from '../data/businesses/localText.js';
import { placeName } from '../data/gujarat/districts.js';
import { localizeActivities } from '../data/gujarat/activityNames.js';
import { FinancialService } from './financialService.js';
import { getLocalMarket } from './marketService.js';
import { scoreBusiness } from './scoringService.js';

const num = (n: number) => n.toLocaleString('en-IN');
const inr = (n: number) => `₹${num(Math.round(n))}`;

export function getBusinessName(input: UserInputFormState): string {
  const custom = input.customCategoryName?.trim();
  return input.businessCategory === 'other' && custom
    ? custom
    : BUSINESS_LOCAL_TEXT[input.businessCategory].name[input.language];
}

export function getPlan(input: UserInputFormState) {
  return FinancialService.calculateFinancialPlan(
    input.availableMarginCapital,
    BUSINESS_PROFILES[input.businessCategory].typicalCapexRatio
  );
}

/**
 * Builds the complete report from census data, the financial engine and business facts.
 * It is used as it is when AI is unavailable, and as the fact base when AI is available.
 */
export function buildReport(input: UserInputFormState, mapped: MappedCompetitors | null = null): FeasibilityReport {
  const lang: Language = input.language;
  const L = (en: string, gu: string, hi: string) => ({ en, gu, hi })[lang];
  const text = BUSINESS_LOCAL_TEXT[input.businessCategory];
  const profile = BUSINESS_PROFILES[input.businessCategory];
  const market = getLocalMarket(input);
  const plan = getPlan(input);
  const score = scoreBusiness(input, market, plan);
  const business = getBusinessName(input);

  const v = market.villageName;
  const taluka = placeName(market.taluka, lang);
  const clusters = localizeActivities(market.supportingClusters, lang).slice(0, 3).join(', ');
  const district = placeName(market.district, lang);
  const known = input.knownCompetitors;
  const micro = plan.schemeCategory === 'Micro Finance Scheme';
  const scheme = micro
    ? L('Micro Finance Scheme', 'માઇક્રો ફાઇનાન્સ યોજના', 'माइक्रो फाइनेंस योजना')
    : L('Term Loan Scheme', 'ટર્મ લોન યોજના', 'टर्म लोन योजना');
  const pick = (items: Record<Language, string>[]) => items.map((item) => item[lang]);

  // --- 1. Market reach
  const reach =
    (market.villagePopulation !== null
      ? L(
          `${v} has ${num(market.villagePopulation)} people. `,
          `${v} ની વસ્તી ${num(market.villagePopulation)} છે. `,
          `${v} की आबादी ${num(market.villagePopulation)} है। `
        )
      : '') +
    L(
      `About ${num(market.peopleWithin5Km)} people live within 5 km and ${num(market.peopleWithin10Km)} within 10 km.`,
      `આશરે ${num(market.peopleWithin5Km)} લોકો 5 કિમીમાં અને ${num(market.peopleWithin10Km)} લોકો 10 કિમીમાં રહે છે.`,
      `लगभग ${num(market.peopleWithin5Km)} लोग 5 किमी में और ${num(market.peopleWithin10Km)} लोग 10 किमी में रहते हैं।`
    );

  // --- 2. Opportunity
  const demandText = clusters
    ? L(
        `This area already has related activity: ${clusters}. That helps with supplies, skills and buyers for ${business}.`,
        `આ વિસ્તારમાં સંબંધિત પ્રવૃત્તિ પહેલેથી છે: ${clusters}. તેનાથી ${business} માટે માલ, કુશળતા અને ગ્રાહકો મળવામાં મદદ મળે.`,
        `इस क्षेत्र में संबंधित गतिविधि पहले से है: ${clusters}। इससे ${business} के लिए माल, कौशल और ग्राहक मिलने में मदद मिलती है।`
      )
    : L(
        `Our data shows no related cluster in ${taluka} for ${business}. Supplies or skills may have to come from outside, so check demand carefully first.`,
        `અમારી માહિતીમાં ${taluka} માં ${business} સંબંધિત કોઈ ક્લસ્ટર નથી. માલ કે કુશળતા બહારથી લાવવી પડે, તેથી પહેલાં માંગ બરાબર તપાસો.`,
        `हमारे डेटा में ${taluka} में ${business} से जुड़ा कोई क्लस्टर नहीं है। माल या कौशल बाहर से लाना पड़ सकता है, इसलिए पहले मांग ठीक से जांचें।`
      );
  const needText = L(
    `To cover running costs and EMI, the business needs ${inr(plan.monthlyCashNeedAfterMoratorium)} a month. That equals about ${inr(score.need)} from every household within 5 km.`,
    `સંચાલન ખર્ચ અને EMI માટે દર મહિને ${inr(plan.monthlyCashNeedAfterMoratorium)} જરૂરી છે. એટલે 5 કિમીના દરેક પરિવાર પાસેથી આશરે ${inr(score.need)}.`,
    `संचालन खर्च और EMI के लिए हर माह ${inr(plan.monthlyCashNeedAfterMoratorium)} चाहिए। यानी 5 किमी के हर परिवार से लगभग ${inr(score.need)}।`
  );

  // --- 3. SWOT, driven by budget and place
  const breakevenText = L(
    `Typical breakeven is about ${profile.typicalBreakevenMonths} months, but EMIs start in month ${plan.moratoriumMonths + 1}`,
    `સામાન્ય રીતે નફો શરૂ થતાં આશરે ${profile.typicalBreakevenMonths} મહિના લાગે, પણ EMI ${plan.moratoriumMonths + 1}મા મહિને શરૂ થાય`,
    `आम तौर पर लागत निकलने में लगभग ${profile.typicalBreakevenMonths} महीने लगते हैं, पर EMI ${plan.moratoriumMonths + 1}वें महीने से शुरू होती है`
  );
  const strengths = [
    L(
      `Your ${inr(plan.ownContribution)} supports a project of ${inr(plan.feasibleProjectCost)}`,
      `તમારા ${inr(plan.ownContribution)} થી ${inr(plan.feasibleProjectCost)} નો પ્રોજેક્ટ શક્ય બને`,
      `आपके ${inr(plan.ownContribution)} से ${inr(plan.feasibleProjectCost)} का प्रोजेक्ट संभव है`
    ),
    ...(clusters ? [L(`Related local activity: ${clusters}`, `સંબંધિત સ્થાનિક પ્રવૃત્તિ: ${clusters}`, `संबंधित स्थानीय गतिविधि: ${clusters}`)] : []),
    ...(market.peopleWithin5Km >= 15000
      ? [L(`Large customer base within 5 km`, `5 કિમીમાં મોટો ગ્રાહક વર્ગ`, `5 किमी में बड़ा ग्राहक आधार`)]
      : []),
  ];
  const shortfallText = L(
    `You must add ${inr(plan.fundingShortfall)} more yourself`,
    `તમારે વધુ ${inr(plan.fundingShortfall)} ઉમેરવા પડશે`,
    `आपको ${inr(plan.fundingShortfall)} और जोड़ने होंगे`
  );
  const weaknesses = [
    breakevenText,
    L(
      `Only ${inr(plan.monthlyOperatingBudget)} a month is available for running costs before EMIs start`,
      `EMI શરૂ થાય તે પહેલાં સંચાલન ખર્ચ માટે મહિને માત્ર ${inr(plan.monthlyOperatingBudget)} ઉપલબ્ધ`,
      `EMI शुरू होने से पहले संचालन खर्च के लिए महीने में केवल ${inr(plan.monthlyOperatingBudget)} उपलब्ध`
    ),
    ...(plan.fundingShortfall > 0 ? [shortfallText] : []),
    ...(!clusters ? [L(`No related cluster found nearby`, `નજીકમાં સંબંધિત ક્લસ્ટર મળ્યું નથી`, `पास में संबंधित क्लस्टर नहीं मिला`)] : []),
  ];

  // --- 5. Competitors
  const densityParts: string[] = [];
  if (known !== undefined) {
    densityParts.push(
      L(
        `You counted ${known} similar businesses within 5 km. With yours, that is one for about ${num(Math.round(market.peopleWithin5Km / (known + 1)))} people.`,
        `તમે 5 કિમીમાં ${known} સમાન વ્યવસાય ગણ્યા. તમારા સહિત આશરે ${num(Math.round(market.peopleWithin5Km / (known + 1)))} લોકોએ એક વ્યવસાય થાય.`,
        `आपने 5 किमी में ${known} समान व्यवसाय गिने। आपके सहित लगभग ${num(Math.round(market.peopleWithin5Km / (known + 1)))} लोगों पर एक व्यवसाय होगा।`
      )
    );
  }
  if (mapped) {
    densityParts.push(
      L(
        `OpenStreetMap shows ${mapped.count} within 10 km of ${mapped.around}. Many village shops are not on the map, so the real number is probably higher.`,
        `OpenStreetMap પર ${mapped.around} થી 10 કિમીમાં ${mapped.count} દેખાય છે. ગામની ઘણી દુકાનો નકશા પર નથી, તેથી સાચી સંખ્યા વધુ હોઈ શકે.`,
        `OpenStreetMap पर ${mapped.around} से 10 किमी में ${mapped.count} दिखते हैं। गांव की कई दुकानें नक्शे पर नहीं हैं, इसलिए असली संख्या ज्यादा हो सकती है।`
      )
    );
  }
  if (known === undefined) {
    densityParts.push(
      L(
        'Count similar businesses within 5 km and enter the number in the form to get a competition level.',
        'સ્પર્ધાનું સ્તર જાણવા 5 કિમીમાં સમાન વ્યવસાયો ગણીને ફોર્મમાં સંખ્યા લખો.',
        'प्रतिस्पर्धा का स्तर जानने के लिए 5 किमी में समान व्यवसाय गिनकर फॉर्म में संख्या लिखें।'
      )
    );
  }

  // --- 6. Pricing: which part of the typical range suits local purchasing power
  const power = market.district.marketCharacteristics.averagePurchasingPower;
  const [from, to] = power === 'High' ? [0.4, 0.9] : power === 'Moderate' ? [0.2, 0.7] : [0, 0.5];
  const powerName = {
    High: L('high', 'ઊંચી', 'अधिक'),
    Moderate: L('moderate', 'મધ્યમ', 'मध्यम'),
    Developing: L('developing', 'વિકસતી', 'विकासशील'),
  }[power];
  const at = (share: number) => {
    const value = text.price!.low + (text.price!.high - text.price!.low) * share;
    if (text.price!.kind === 'percent') return `${Math.round(value)}%`;
    return inr(value >= 500 ? Math.round(value / 50) * 50 : value);
  };
  const priceRange = text.price
    ? `${at(from)} - ${at(to)}`
    : L('Your cost + 25%', 'તમારો ખર્ચ + 25%', 'आपकी लागत + 25%');

  const positive = [
    market.peopleWithin5Km >= 15000 &&
      L(
        `About ${num(market.peopleWithin5Km)} people live within 5 km`,
        `5 કિમીમાં આશરે ${num(market.peopleWithin5Km)} લોકો રહે છે`,
        `5 किमी में लगभग ${num(market.peopleWithin5Km)} लोग रहते हैं`
      ),
    clusters && L(`The area supports this work: ${clusters}`, `વિસ્તાર આ કામને ટેકો આપે છે: ${clusters}`, `क्षेत्र इस काम में सहायक है: ${clusters}`),
    score.need <= 30 &&
      L(
        `The monthly need is only about ${inr(score.need)} per nearby household`,
        `માસિક જરૂરિયાત નજીકના પરિવાર દીઠ માત્ર આશરે ${inr(score.need)} છે`,
        `मासिक जरूरत पास के प्रति परिवार केवल लगभग ${inr(score.need)} है`
      ),
    score.competitionLevel === 'Low' && L('Few similar businesses for this population', 'વસ્તીના પ્રમાણમાં સમાન વ્યવસાય ઓછા', 'आबादी के हिसाब से समान व्यवसाय कम'),
  ].filter((s): s is string => Boolean(s));

  const crowdedText = L('Many similar businesses for this population', 'વસ્તીના પ્રમાણમાં સમાન વ્યવસાય ઘણા', 'आबादी के हिसाब से समान व्यवसाय ज्यादा');
  const smallText = L(
    `Only ${inr(plan.equipmentCost)} is planned for equipment. Check that it buys a workable setup`,
    `સાધનો માટે માત્ર ${inr(plan.equipmentCost)} છે. તેનાથી કામ શરૂ થઈ શકે કે નહીં તે તપાસો`,
    `उपकरणों के लिए केवल ${inr(plan.equipmentCost)} हैं। जांचें कि इससे काम शुरू हो सकता है`
  );
  const needHighText = L(
    `Each nearby household would need to spend about ${inr(score.need)} a month with you`,
    `નજીકના દરેક પરિવારે તમારી પાસે મહિને આશરે ${inr(score.need)} ખર્ચવા પડે`,
    `पास के हर परिवार को आपके यहां महीने में लगभग ${inr(score.need)} खर्च करने होंगे`
  );
  const isCrowded = score.competitionLevel === 'High' || score.competitionLevel === 'Very High';

  // The most serious risk that applies comes first
  const mainRisk =
    plan.fundingShortfall > 0
      ? shortfallText
      : score.isSmallProject
        ? smallText
        : score.need > 75
          ? needHighText
          : isCrowded
            ? crowdedText
            : score.gap > 3
              ? breakevenText
              : text.supply[0][lang];

  const cautions = [
    score.competitionLevel === 'Unknown' &&
      L('Competition is not known yet, so it counts as neutral', 'સ્પર્ધા હજી જાણીતી નથી, તેથી તટસ્થ ગણી છે', 'प्रतिस्पर्धा अभी पता नहीं, इसलिए तटस्थ मानी है'),
    isCrowded && crowdedText,
    score.isSmallProject && smallText,
    score.need > 30 && needHighText,
    score.gap > 3 && breakevenText,
    !clusters && L('No related local cluster in our data', 'અમારી માહિતીમાં સંબંધિત સ્થાનિક ક્લસ્ટર નથી', 'हमारे डेटा में संबंधित स्थानीय क्लस्टर नहीं'),
  ].filter((s): s is string => Boolean(s));

  return {
    timestamp: new Date().toISOString(),
    location: {
      district: market.district.name,
      taluka: market.taluka.name,
      village: v,
      zone: market.district.zone,
    },
    businessCategory: input.businessCategory,
    businessCategoryLabel: business,
    customCategoryName: input.customCategoryName,
    availableMarginCapital: input.availableMarginCapital,
    language: lang,
    marketReach: {
      estimatedLocalReach: reach,
      targetCustomers: pick(text.customers),
      distributionChannels: pick(text.channels),
      coverageRadiusKm: '5 - 10 km',
    },
    opportunityAnalysis: {
      potentialDemand: demandText,
      underservedNeeds: pick(text.niches),
      localOpportunityHighlights: needText,
    },
    swotAnalysis: {
      strengths,
      weaknesses,
      opportunities: [
        ...pick(text.niches).slice(0, 2),
        L(
          `${plan.moratoriumMonths} months of interest-only payments to settle the business`,
          `વ્યવસાય ગોઠવવા ${plan.moratoriumMonths} મહિના માત્ર વ્યાજ ભરવાનું`,
          `व्यवसाय जमाने के लिए ${plan.moratoriumMonths} महीने केवल ब्याज`
        ),
      ],
      threats: [text.supply[0][lang], text.seasonal[0][lang], text.singleBuyer[lang]],
    },
    threatIdentification: {
      supplyChainRisks: [...pick(text.supply), text.singleBuyer[lang]],
      seasonalRisks: pick(text.seasonal),
      competitionRisks: [text.rivals[lang]],
      localOperationalRisks: pick(text.operational),
    },
    competitorMapping: {
      competitionLevel: score.competitionLevel,
      estimatedDensityNote: densityParts.join(' '),
      competitorProfile: text.rivals[lang],
      differentiationStrategy: text.edge[lang],
      searchUrl: `https://www.google.com/maps/search/${encodeURIComponent(
        `${input.businessCategory === 'other' ? business : BUSINESS_LOCAL_TEXT[input.businessCategory].name.en} near ${v}, ${market.taluka.name}, Gujarat`
      )}`,
    },
    productPricing: {
      suggestedPriceRange: priceRange,
      pricingUnit: text.price ? text.price.unit[lang] : L('per job or product', 'પ્રતિ કામ કે ઉત્પાદન', 'प्रति काम या उत्पाद'),
      pricingRationale: text.price
        ? L(
            `The typical range is ${at(0)} to ${at(1)}. This suggestion is adjusted for ${powerName} purchasing power in ${district}. It is a planning figure, so confirm it with local rates.`,
            `સામાન્ય રેન્જ ${at(0)} થી ${at(1)} છે. ${district} ની ${powerName} ખરીદશક્તિ પ્રમાણે આ સૂચન છે. આ આયોજન માટેનો આંકડો છે, તેથી સ્થાનિક ભાવ સાથે ચકાસો.`,
            `सामान्य रेंज ${at(0)} से ${at(1)} है। ${district} की ${powerName} क्रय शक्ति के हिसाब से यह सुझाव है। यह योजना का आंकड़ा है, इसलिए स्थानीय भाव से जांच लें।`
          )
        : L(
            'We have no typical price for this business. Add up your cost per job, add 25%, and compare with two local providers.',
            'આ વ્યવસાય માટે અમારી પાસે સામાન્ય ભાવ નથી. દરેક કામનો ખર્ચ ગણી 25% ઉમેરો અને બે સ્થાનિક ભાવ સાથે સરખાવો.',
            'इस व्यवसाय के लिए हमारे पास सामान्य भाव नहीं है। हर काम की लागत जोड़कर 25% जोड़ें और दो स्थानीय भाव से मिलाएं।'
          ),
      relevantMarketFactors: [
        L(`Purchasing power: ${powerName}`, `ખરીદશક્તિ: ${powerName}`, `क्रय शक्ति: ${powerName}`),
        L('Prices of nearby competitors', 'નજીકના સ્પર્ધકોના ભાવ', 'पास के प्रतिस्पर्धियों के भाव'),
        L('Raw material and transport cost', 'કાચા માલ અને પરિવહનનો ખર્ચ', 'कच्चे माल और परिवहन का खर्च'),
      ],
    },
    feasibilityScore: {
      overallScore: score.overall,
      demandScore: score.demand,
      competitionScore: score.competition,
      budgetFitScore: score.budgetFit,
      marketOpportunityScore: score.opportunity,
      riskScore: score.risk,
      pricingOpportunityScore: score.pricing,
      reasonsForScore: { positive, cautions },
    },
    mainRisk,
    financialPlan: plan,
    recommendedNextSteps: [
      {
        stepNumber: 1,
        title: L('Check local demand', 'સ્થાનિક માંગ તપાસો', 'स्थानीय मांग जांचें'),
        description: L(
          `Talk to at least 15 possible customers in ${v} and count similar businesses within 5 km.`,
          `${v} માં ઓછામાં ઓછા 15 સંભવિત ગ્રાહકો સાથે વાત કરો અને 5 કિમીમાં સમાન વ્યવસાયો ગણો.`,
          `${v} में कम से कम 15 संभावित ग्राहकों से बात करें और 5 किमी में समान व्यवसाय गिनें।`
        ),
        actionableTimeline: L('Days 1 - 5', 'દિવસ 1 - 5', 'दिन 1 - 5'),
      },
      {
        stepNumber: 2,
        title: L('Prepare documents', 'દસ્તાવેજો તૈયાર કરો', 'दस्तावेज तैयार करें'),
        description: L(
          'Collect Aadhaar, PAN, bank passbook, residence proof, land or rent papers and Udyam registration.',
          'આધાર, પાન, બેંક પાસબુક, રહેઠાણનો પુરાવો, જમીન કે ભાડાના કાગળ અને ઉદ્યમ રજિસ્ટ્રેશન ભેગા કરો.',
          'आधार, पैन, बैंक पासबुक, निवास प्रमाण, जमीन या किराए के कागज और उद्यम पंजीकरण जुटाएं।'
        ),
        actionableTimeline: L('Days 6 - 10', 'દિવસ 6 - 10', 'दिन 6 - 10'),
      },
      {
        stepNumber: 3,
        title: L('Get price quotations', 'ભાવપત્રક મેળવો', 'कोटेशन लें'),
        description: L(
          `Get written quotations for equipment within ${inr(plan.equipmentCost)}, from at least two sellers.`,
          `ઓછામાં ઓછા બે વેપારી પાસેથી ${inr(plan.equipmentCost)} ની અંદર સાધનોના લેખિત ભાવ મેળવો.`,
          `कम से कम दो विक्रेताओं से ${inr(plan.equipmentCost)} के भीतर उपकरणों के लिखित कोटेशन लें।`
        ),
        actionableTimeline: L('Days 11 - 15', 'દિવસ 11 - 15', 'दिन 11 - 15'),
      },
      {
        stepNumber: 4,
        title: L('Apply for the loan', 'લોન માટે અરજી કરો', 'ऋण के लिए आवेदन करें'),
        description: L(
          `Confirm the current rules of the ${scheme} with the channelizing agency or DIC, then apply.`,
          `ચેનલાઇઝિંગ એજન્સી કે DIC માં ${scheme} ના હાલના નિયમો ચકાસી અરજી કરો.`,
          `चैनलाइजिंग एजेंसी या DIC में ${scheme} के मौजूदा नियम जांचकर आवेदन करें।`
        ),
        actionableTimeline: L('Days 16 - 25', 'દિવસ 16 - 25', 'दिन 16 - 25'),
      },
    ],
    isAiGenerated: false,
  };
}

/** Same scoring rules applied to five common businesses at one location and budget. */
export function compareBusinesses(input: UserInputFormState): BusinessComparisonItem[] {
  const level = (s: number): 'High' | 'Moderate' | 'Low' => (s >= 75 ? 'High' : s >= 58 ? 'Moderate' : 'Low');
  const keys: BusinessCategoryKey[] = ['dairy', 'retail', 'food_processing', 'tailoring', 'small_manufacturing'];

  return keys
    .map((category) => {
      // The competitor count belongs to the business the user entered, not to the others
      const candidate = { ...input, businessCategory: category, knownCompetitors: undefined };
      const market = getLocalMarket(candidate);
      const plan = getPlan(candidate);
      const score = scoreBusiness(candidate, market, plan);
      return {
        category,
        label: BUSINESS_LOCAL_TEXT[category].name[input.language],
        demandLevel: level(score.opportunity),
        riskLevel: score.risk >= 72 ? ('Low' as const) : score.risk >= 60 ? ('Moderate' as const) : ('High' as const),
        overallScore: score.overall,
        projectCost: plan.feasibleProjectCost,
        maximumLoan: plan.maximumLoan,
        keyHighlight:
          localizeActivities(market.supportingClusters, input.language).slice(0, 2).join(', ') || BUSINESS_LOCAL_TEXT[category].niches[0][input.language],
      };
    })
    .sort((a, b) => b.overallScore - a.overallScore);
}
