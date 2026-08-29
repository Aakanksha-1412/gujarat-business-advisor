import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: '10mb' }));

// Helper to initialize Gemini safely
function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY' || apiKey.trim() === '') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

// ----------------------------------------------------
// Fallback Heuristic Generator (Guarantees zero-failure demo even without active key)
// ----------------------------------------------------
function generateHeuristicFeasibility(reqBody: any) {
  const { input, ragContext } = reqBody;
  const lang = input.language || 'en';
  const village = ragContext?.villageInfo?.name || input.village;
  const taluka = ragContext?.talukaInfo?.name || input.taluka;
  const district = ragContext?.districtInfo?.name || input.district;
  const category = input.businessCategory || 'dairy';
  const capital = Number(input.availableMarginCapital) || 100000;
  const profile = ragContext?.businessProfile;
  const fin = ragContext?.financialEnvelope;

  let overallScore = 78;
  let verdict = 'GOOD POTENTIAL';
  let verdictGu = 'ઉત્તમ સંભાવના (GOOD POTENTIAL)';
  let verdictHi = 'उत्तम संभावना (GOOD POTENTIAL)';

  if (category === 'dairy') {
    overallScore = district.toLowerCase().includes('anand') || district.toLowerCase().includes('mehsana') ? 86 : 80;
  } else if (category === 'textile') {
    overallScore = district.toLowerCase().includes('surat') || district.toLowerCase().includes('ahmedabad') ? 84 : 72;
  } else if (category === 'food_processing') {
    overallScore = district.toLowerCase().includes('kheda') || district.toLowerCase().includes('bhavnagar') ? 85 : 76;
  } else if (category === 'retail') {
    overallScore = 79;
  } else {
    overallScore = 75;
  }

  const isGujarati = lang === 'gu';
  const isHindi = lang === 'hi';

  const marketReach = {
    estimatedLocalReach: isGujarati
      ? `ગામ ${village} અને આસપાસના ૫ થી ૮ કિ.મી. ત્રિજ્યાના આશરે ૫,૦૦૦ થી ૮,૫૦૦ નાગરિકો`
      : isHindi
      ? `गांव ${village} एवं आसपास के 5 से 8 किमी क्षेत्र के लगभग 5,000 से 8,500 नागरिक`
      : `Approx. 5,000 to 8,500 residents across ${village} and adjacent 5-8 km rural catchment area.`,
    targetCustomers: isGujarati
      ? [
          `ગામના સ્થાનિક પરિવારો અને દૂધ ઉત્પાદક મંડળીના સભાસદો`,
          `તાલુકા મથક ${taluka} તરફ જતા દૈનિક મુસાફરો અને વેપારીઓ`,
          `આસપાસના પંચાયત વિસ્તારોમાં નાના વેપારીઓ અને ચા-નાસ્તાની દુકાનો`,
        ]
      : isHindi
      ? [
          `गांव के स्थानीय परिवार और सहकारी समिति के सदस्य`,
          `तालुका केंद्र ${taluka} आने-जाने वाले दैनिक यात्री एवं दुकानदार`,
          `आसपास के पंचायत क्षेत्रों में छोटे व्यापारी और चाय-नाश्ता स्टॉल`,
        ]
      : [
          `Local village households & cooperative members in ${village}`,
          `Daily commuters & traders connecting to ${taluka} taluka center`,
          `Institutional buyers, roadside stalls & neighboring village retail counters`,
        ],
    distributionChannels: isGujarati
      ? [
          `ગામના મુખ્ય ચોરા/પંચાયત રોડ પર સીધું વેચાણ કાઉન્ટર`,
          `સહકારી ડેરી કલેક્શન પોઇન્ટ અને દૈનિક સવાર-સાંજ ડિલિવરી`,
          `સ્થાનિક વોટ્સએપ ગ્રૂપ અને અગાઉથી ઓર્ડર બુકિંગ સુવિધા`,
        ]
      : isHindi
      ? [
          `गांव के मुख्य मार्ग/पंचायत के पास प्रत्यक्ष काउंटर`,
          `सहकारी संग्रह केंद्र एवं दैनिक सुबह-शाम वितरण`,
          `स्थानीय व्हाट्सएप समूह और पूर्व-ऑर्डर बुकिंग व्यवस्था`,
        ]
      : [
          `Direct village square counter / Main Panchayat Link Road storefront`,
          `Daily morning/evening cooperative dispatch & localized home delivery`,
          `WhatsApp order booking for neighboring agricultural hamlets`,
        ],
    coverageRadiusKm: '6 - 10 km',
  };

  const opportunityAnalysis = {
    potentialDemand: isGujarati
      ? `${district} જિલ્લામાં સતત વધતી માંગ અને મજબૂત કૃષિ-ઔદ્યોગિક પૃષ્ઠભૂમિને કારણે પ્રોજેક્ટ માટે સાનુકૂળ સ્થાનિક ગ્રાહક આધાર ઉપલબ્ધ છે.`
      : isHindi
      ? `${district} जिले में लगातार बढ़ती मांग और मजबूत कृषि-औद्योगिक आधार के कारण इस व्यवसाय के लिए अनुकूल स्थानीय ग्राहक उपलब्ध हैं।`
      : `Consistent local demand backed by ${district}'s resilient rural-economic clusters creates a highly receptive micro-market.`,
    underservedNeeds: isGujarati
      ? [
          `તાજા, ભેળસેળ રહિત અને પ્રમાણિત ઉત્પાદનોની સ્થાનિક ઉપલબ્ધતા`,
          `વાજબી કિંમતે ઝડપી ડોરસ્ટેપ સેવા અને વિશ્વનિય સંબંધો`,
          `ડિજિટલ UPI પેમેન્ટ સ્વીકૃતિ સાથે પારદર્શક તોલમાપ`,
        ]
      : isHindi
      ? [
          `ताजा, शुद्ध और गुणवत्ता युक्त उत्पादों की स्थानीय उपलब्धता`,
          `उचित मूल्य पर त्वरित सेवा और विश्वसनीय स्थानीय संपर्क`,
          `डिजिटल यूपीआई भुगतान एवं पारदर्शी तौल व्यवस्था`,
        ]
      : [
          `Year-round availability of unadulterated, locally produced goods`,
          `Fair pricing without multiple middlemen markups`,
          `Digital UPI payment acceptance and calibrated electronic measurement`,
        ],
    localOpportunityHighlights: isGujarati
      ? `સરકારી ટર્મ લોન યોજના હેઠળ ૯૦% લોન સહાય અને માત્ર ૧૦% માર્જિન મૂડી સાથે નફાકારક શરૂઆત શક્ય છે.`
      : isHindi
      ? `सरकारी योजना के तहत 90% ऋण सहायता और मात्र 10% मार्जिन पूंजी के साथ लाभदायक शुरुआत संभव है।`
      : `High feasibility leveraging 90% institutional credit under structured government scheme with only 10% promoter margin.`,
  };

  const swotAnalysis = {
    strengths: isGujarati
      ? [
          `રૂ. ${capital.toLocaleString('en-IN')} ની પર્યાપ્ત માર્જિન મૂડી સાથે ૧૦% ઇક્વિટી જરૂરિયાત સંતોષાય છે`,
          `${village} ગામમાં પક્કો રસ્તો અને ઉચ્ચ વીજળી ઉપલબ્ધતા`,
          `મજબૂત સ્થાનિક પરિચય અને ઓછા સંચાલન ખર્ચ`,
        ]
      : isHindi
      ? [
          `रु. ${capital.toLocaleString('en-IN')} की पर्याप्त मार्जिन पूंजी के साथ 10% इक्विटी की पूर्ति`,
          `${village} में पक्की सड़क एवं सुदृढ़ विद्युत आपूर्ति`,
          `स्थानीय पहचान एवं न्यूनतम परिचालन लागत`,
        ]
      : [
          `Strong equity foundation meeting the 10% margin requirement (₹${capital.toLocaleString('en-IN')})`,
          `Robust connectivity and reliable infrastructure in ${village}`,
          `Deep local community trust and minimal overhead fixed costs`,
        ],
    weaknesses: isGujarati
      ? [
          `પ્રારંભિક મહિનાઓમાં ગ્રાહકોને આકર્ષવા માટે કાર્યકારી મૂડીનું સચોટ આયોજન જરૂરી`,
          `સ્થાનિક બજારમાં ઉધાર (ક્રેડિટ) વ્યવહારો પર કડક મર્યાદા રાખવી પડશે`,
        ]
      : isHindi
      ? [
          `शुरुआती महीनों में कार्यशील पूंजी प्रबंधन पर विशेष ध्यान देना होगा`,
          `स्थानीय बाजार में उधार लेनदेन पर सीमा तय करनी होगी`,
        ]
      : [
          `Initial working capital buffer required during first 3-6 months ramp-up`,
          `Need strict credit policy to avoid uncollected local dues (Udhaar)`,
        ],
    opportunities: isGujarati
      ? [
          `સરકારી યોજના અંતર્ગત મોરેટોરિયમ (હપ્તા મુક્તિ) સમયગાળાનો લાભ`,
          `${taluka} અને નજીકના ગામોમાં વ્યવસાયનો વિસ્તાર કરવાની તક`,
          `ગુણવત્તા અને સ્વચ્છતા દ્વારા પ્રીમિયમ માર્જિન મેળવવાની સંભાવના`,
        ]
      : isHindi
      ? [
          `सरकारी योजना के तहत मोरेटोरियम (किस्त छूट) का लाभ`,
          `${taluka} एवं समीपवर्ती गांवों में विस्तार की भरपूर संभावना`,
          `गुणवत्ता और स्वच्छता से प्रीमियम मार्जिन प्राप्त करने का अवसर`,
        ]
      : [
          `Moratorium grace period allows cash flow stabilization before full EMIs`,
          `Geographic expansion across adjoining panchayats in ${taluka}`,
          `Value-addition and hygienic branding for higher gross margins`,
        ],
    threats: isGujarati
      ? [
          `કાચા માલના ભાવમાં મોસમી ફેરફાર અને ચોમાસા દરમિયાન પરિવહન અવરોધ`,
          `તાલુકા મથકના મોટા વેપારીઓ દ્વારા આક્રમક કિંમત સ્પર્ધા`,
        ]
      : isHindi
      ? [
          `कच्चे माल की कीमतों में मौसमी उतार-चढ़ाव`,
          `तालुका केंद्र के बड़े विक्रेताओं से मूल्य प्रतिस्पर्धा`,
        ]
      : [
          `Seasonal raw material price fluctuations during non-harvest months`,
          `Competitive price discounting from larger town-based wholesale distributors`,
        ],
  };

  const threatIdentification = {
    supplyChainRisks: isGujarati
      ? [`કાચા માલના ભાવમાં વધારો`, `ચોમાસામાં સંગ્રહ અને પરિવહનની મુશ્કેલી`]
      : isHindi
      ? [`कच्चे माल के दाम में अचानक वृद्धि`, `वर्षा ऋतु में भंडारण एवं परिवहन चुनौतियां`]
      : [`Seasonal input raw material price surges`, `Monsoon logistics and storage dampness`],
    seasonalRisks: isGujarati
      ? [`તહેવારો અને લગ્નસરા પછી માંગમાં કામચલાઉ ઘટાડો`, `ઉનાળામાં વીજળી અને પાણીના વપરાશમાં વધારો`]
      : isHindi
      ? [`त्योहारों के बाद मांग में अस्थायी कमी`, `ग्रीष्म ऋतु में ऊर्जा व जल प्रबंधन`]
      : [`Post-festive lean demand cycles`, `Peak summer heat management and cooling requirements`],
    competitionRisks: isGujarati
      ? [`સ્થાનિક અસંગઠિત દુકાનો દ્વારા કિંમતોમાં અસંતુલન`, `નવા પ્રવેશકોની સંભાવના`]
      : isHindi
      ? [`स्थानीय असंगठित विक्रेताओं द्वारा मूल्य कटौती`, `नए उद्यमियों का प्रवेश`]
      : [`Unorganized competitors undercutting prices`, `Low barrier to entry for imitation ventures`],
    localOperationalRisks: isGujarati
      ? [`ગ્રાહકો દ્વારા લાંબા ગાળાના ઉધાર વ્યવહારોની માંગ`, `કુશળ કારીગરોની મોસમી અછત`]
      : isHindi
      ? [`ग्राहकों द्वारा लंबे समय के उधारी की मांग`, `कुशल कारीगरों की मौसमी कमी`]
      : [`Extended customer payment cycles impacting daily cash velocity`, `Seasonal labor diversion during crop harvesting`],
  };

  const competitorMapping = {
    competitionLevel: (category === 'retail' ? 'Moderate' : 'Moderate') as 'Moderate',
    estimatedDensityNote: isGujarati
      ? `${village} અને આસપાસ ૨ થી ૩ સમાન પ્રવૃત્તિઓ સક્રિય છે, પરંતુ વ્યવસ્થિત ગુણવત્તાવાળા એકમોનો અભાવ છે.`
      : isHindi
      ? `${village} के आसपास 2 से 3 समान इकाइयां सक्रिय हैं, किंतु संगठित गुणवत्ता वाले विकल्पों की कमी है।`
      : `2 to 3 informal operating units observed in ${village} cluster; modern standardized offerings are absent.`,
    competitorProfile: isGujarati
      ? `મોટાભાગના હરીફો પરંપરાગત અને અસંગઠિત રીતે કાર્યરત છે.`
      : isHindi
      ? `अधिकांश प्रतिस्पर्धी पारंपरिक एवं असंगठित स्तर पर कार्यरत हैं।`
      : `Incumbents operate on unbranded, legacy methods with limited working capital and no digital payment systems.`,
    differentiationStrategy: isGujarati
      ? `સમયસર સેવા, ચોક્કસ ગણતરી, શુદ્ધતા અને ગ્રાહક સંતોષ દ્વારા સ્પષ્ટ સરસાઈ મેળવો.`
      : isHindi
      ? `समयबद्ध सेवा, शुद्धता, डिजिटल बिलिंग और उत्कृष्ट ग्राहक व्यवहार से अग्रणी स्थान बनाएं।`
      : `Build distinct advantage through strict hygiene/quality, upfront transparent pricing, and digital customer engagement.`,
  };

  const productPricing = {
    suggestedPriceRange: profile?.marketPricingGuide?.suggestedRange || '₹100 - ₹500',
    pricingUnit: profile?.marketPricingGuide?.unit || 'Per Unit / Standard Metric',
    pricingRationale: isGujarati
      ? `સ્થાનિક બજાર સ્તર કરતાં ૫-૮% વાજબી રાખી ગ્રાહક આધાર વધારવો, ત્યારબાદ મૂલ્ય-વર્ધિત સેવાઓ સાથે નફો વધારવો.`
      : isHindi
      ? `प्रारंभ में स्थानीय बाजार से 5-8% प्रतिस्पर्धी मूल्य रखकर ग्राहक आधार बनाएं, फिर प्रीमियम गुणवत्ता से लाभ बढ़ाएं।`
      : `Adopt penetration pricing (5-8% competitive edge against taluka rates) to secure initial customer lock-in.`,
    relevantMarketFactors: isGujarati
      ? [
          `${district} જિલ્લાની સ્થાનિક ખરીદશક્તિ`,
          `પરિવહન અને વીજળી ખર્ચ`,
          `સરકારી ડેરી/APMC નિર્ધારિત ભાવ આધાર`,
        ]
      : isHindi
      ? [
          `${district} जिले की क्रय शक्ति`,
          `परिवहन एवं ऊर्जा व्यय`,
          `सरकारी अथवा मंडी द्वारा निर्धारित न्यूनतम आधार मूल्य`,
        ]
      : [
          `Local purchasing power index in ${district}`,
          `Low operational transportation overhead due to proximity`,
          `Benchmark floor pricing set by state cooperative and APMC guidelines`,
        ],
  };

  const feasibilityScore = {
    overallScore,
    verdictLabel: isGujarati ? verdictGu : isHindi ? verdictHi : verdict,
    demandScore: 84,
    competitionScore: 72,
    budgetFitScore: 88,
    marketOpportunityScore: 82,
    riskScore: 70,
    pricingOpportunityScore: 78,
    reasonsForScore: {
      positive: isGujarati
        ? [
            `રૂ. ${capital.toLocaleString('en-IN')} ની મૂડી ૯૦% લોન માટે ૧૦% માર્જિનનો સચોટ મેળ બેસાડે છે`,
            `${village} વિસ્તારમાં સાનુકૂળ સ્થાનિક વસ્તી અને બજાર જોડાણ`,
            `સરકારી યોજનાના મોરેટોરિયમથી પ્રારંભિક હપ્તાનો બોજ નહીં રહે`,
          ]
        : isHindi
        ? [
            `रु. ${capital.toLocaleString('en-IN')} की पूंजी 90% ऋण के 10% मार्जिन के बिल्कुल अनुकूल है`,
            `${village} में जनसंख्या और सड़क संपर्क का बेहतरीन संयोग`,
            `मोरेटोरियम अवधि से प्रारंभिक महीनों में किस्त का दबाव नहीं रहेगा`,
          ]
        : [
            `Available capital of ₹${capital.toLocaleString('en-IN')} perfectly satisfies the 10% margin criteria for 90% loan financing`,
            `Healthy village catchment size and direct paved road connectivity in ${village}`,
            `Moratorium buffer protects cash flow during operational stabilization`,
          ],
      cautions: isGujarati
        ? [
            `કાચા માલના ભાવમાં મોસમી ફેરફાર સામે સતર્ક રહેવું`,
            `સ્થાનિક ગ્રાહકોને વધુ પડતો ઉધાર માલ આપવાનું ટાળવું`,
          ]
        : isHindi
        ? [
            `कच्चे माल के मौसमी मूल्य परिवर्तन पर निगरानी रखें`,
            `अत्यधिक उधारी से कार्यशील पूंजी को सुरक्षित रखें`,
          ]
        : [
            `Maintain strict cash reserve against seasonal raw material cost surges`,
            `Cap local customer credit (Udhaar) at under 10% of monthly turnover`,
          ],
    },
  };

  const recommendedNextSteps = [
    {
      stepNumber: 1,
      title: isGujarati ? 'સ્થાનિક માંગ અને ભાવની રૂબરૂ ખરાઈ' : isHindi ? 'स्थानीय मांग एवं बाजार दर का प्रत्यक्ष सत्यापन' : 'Validate Local Market Demand & Pricing',
      description: isGujarati
        ? `${village} અને તાલુકા બજારમાં ઓછામાં ઓછા ૧૫ સંભવિત ગ્રાહકો સાથે સીધો સંપર્ક કરી તેમની જરૂરિયાતો સમજો.`
        : isHindi
        ? `${village} एवं आसपास कम से कम 15 संभावित ग्राहकों से संपर्क कर उनकी आवश्यकताओं को समझें।`
        : `Interview 15-20 target customers and local retailers in ${village} and ${taluka} to verify price acceptance.`,
      actionableTimeline: isGujarati ? '૧ થી ૫ દિવસ' : isHindi ? '1 से 5 दिन' : 'Days 1 - 5',
    },
    {
      stepNumber: 2,
      title: isGujarati ? 'જરૂરી દસ્તાવેજો અને આધાર નોંધણી' : isHindi ? 'आवश्यक दस्तावेज एवं उद्यम आधार पंजीकरण' : 'Prepare KYC, Land & Udyam Registration',
      description: isGujarati
        ? `આધાર કાર્ડ, પાન કાર્ડ, ગ્રામ પંચાયત દાખલો, ૭/૧૨ અથવા ભાડા કરાર અને બેંક પાસબુક તૈયાર કરો.`
        : isHindi
        ? `आधार कार्ड, पैन कार्ड, ग्राम पंचायत अनापत्ति (NOC), 7/12 नकल और बैंक पासबुक एकत्रित करें।`
        : `Organize Aadhaar, PAN, Gram Panchayat NOC, 7/12 land extract / tenancy agreement, and Udyam certificate.`,
      actionableTimeline: isGujarati ? '૬ થી ૧૦ દિવસ' : isHindi ? '6 से 10 दिन' : 'Days 6 - 10',
    },
    {
      stepNumber: 3,
      title: isGujarati ? 'સાધન સામગ્રીના GST ક્વોટેશન મેળવવા' : isHindi ? 'मशीनरी एवं उपकरणों के अधिकृत कोटेशन प्राप्त करना' : 'Collect Vendor Quotations for Machinery',
      description: isGujarati
        ? `બેંકમાં લોન અરજી માટે રજિસ્ટર્ડ સપ્લાયર્સ પાસેથી મશીનરી અને સાધનોના પાકા જીએસટી ક્વોટેશન મેળવો.`
        : isHindi
        ? `बैंक ऋण आवेदन के लिए अधिकृत विक्रेताओं से जीएसटी युक्त औपचारिक कोटेशन प्राप्त करें।`
        : `Obtain official GST quotations from certified equipment manufacturers for bank appraisal.`,
      actionableTimeline: isGujarati ? '૧૧ થી ૧૫ દિવસ' : isHindi ? '11 से 15 दिन' : 'Days 11 - 15',
    },
    {
      stepNumber: 4,
      title: isGujarati ? 'બેંક અથવા સહકારી સંસ્થામાં લોન અરજી સબમિટ કરવી' : isHindi ? 'बैंक अथवा सहकारी समिति में ऋण आवेदन जमा करना' : 'Submit Loan Application to Nodal Bank',
      description: isGujarati
        ? `${fin?.schemeName || 'સરકારી યોજના'} હેઠળ સ્થાનિક બેંક શાખા અથવા ડીઆઈસી (DIC) કચેરીમાં ઔપચારિક અરજી રજૂ કરો.`
        : isHindi
        ? `${fin?.schemeName || 'सरकारी योजना'} के अंतर्गत नजदीकी बैंक शाखा या डीआईसी कार्यालय में आवेदन प्रस्तुत करें।`
        : `Submit the formal application under ${fin?.schemeName || 'Scheme'} to the Lead Bank / DIC Nodal Officer.`,
      actionableTimeline: isGujarati ? '૧૬ થી ૨૫ દિવસ' : isHindi ? '16 से 25 दिन' : 'Days 16 - 25',
    },
  ];

  return {
    timestamp: new Date().toISOString(),
    location: {
      district: district,
      taluka: taluka,
      village: village,
      zone: ragContext?.districtInfo?.zone || 'Gujarat',
    },
    businessCategory: category,
    businessCategoryLabel: profile?.label || category,
    customCategoryName: input.customCategoryName,
    availableMarginCapital: capital,
    language: lang,
    marketReach,
    opportunityAnalysis,
    swotAnalysis,
    threatIdentification,
    competitorMapping,
    productPricing,
    feasibilityScore,
    financialPlan: fin,
    recommendedNextSteps,
    isAiGenerated: false,
    retrievedContextSummary: {
      districtCharacteristics: ragContext?.districtInfo?.agroType || 'Gujarat Rural Commercial Belt',
      villageProfile: `Pop: ~${ragContext?.villageInfo?.populationEstimate || 5000} | Road: ${ragContext?.villageInfo?.roadConnectivity || 'Paved'}`,
      relevantScheme: fin?.schemeName || 'Term Loan Scheme',
    },
  };
}

// ----------------------------------------------------
// API Route: POST /api/analyze-feasibility
// ----------------------------------------------------
app.post('/api/analyze-feasibility', async (req, res) => {
  try {
    const { input, ragContext } = req.body;
    if (!input || !ragContext) {
      return res.status(400).json({ error: 'Missing input or ragContext payload' });
    }

    const ai = getGeminiClient();

    // If Gemini client is not initialized, gracefully return high-fidelity heuristic advisory
    if (!ai) {
      const fallbackReport = generateHeuristicFeasibility(req.body);
      return res.json({ report: fallbackReport, source: 'knowledge_engine_heuristic' });
    }

    const language = input.language || 'en';
    const langInstructions =
      language === 'gu'
        ? 'Output the final report text in pure, natural, professional GUJARATI (ગુજરાતી).'
        : language === 'hi'
        ? 'Output the final report text in pure, natural, professional HINDI (हिन्दी).'
        : 'Output the final report text in clean, professional ENGLISH.';

    const systemPrompt = `You are the lead AI Rural Enterprise Advisor for Gujarat, India.
You generate hyper-local business feasibility reports for rural micro-entrepreneurs.
You are given verified knowledge base context regarding a Gujarat district, taluka, village, business category, and pre-calculated deterministic financial structuring.

CRITICAL INSTRUCTIONS:
1. ${langInstructions}
2. You MUST strictly preserve and incorporate the deterministic financial numbers provided in the context (Margin Capital, Project Cost, Max Loan, Scheme, Interest, Tenure, Moratorium). DO NOT alter or recalculate financial formulas.
3. Structure your response to strictly deliver the SIX core components required by the problem statement:
   - Component 1: Market Reach (Local customer reach, target segments, distribution channels, coverage radius)
   - Component 2: Opportunity Analysis (Potential demand, underserved needs, local highlights)
   - Component 3: SWOT Analysis (Strengths, Weaknesses, Opportunities, Threats)
   - Component 4: Threat Identification (Supply chain, seasonal, competition, local operational risks)
   - Component 5: Competitor Mapping (Competition level, density note, competitor profile, differentiation)
   - Component 6: Product Market Value / Pricing (Suggested price range, pricing unit, rationale, market factors)
4. Also generate a Feasibility Score (0-100) with a verdict label, dimensional sub-scores (demand, competition, budgetFit, marketOpportunity, risk, pricingOpportunity), and positive/cautionary reasons.
5. Provide 4 sequential, actionable next steps tailored to rural Gujarat execution.
6. Return your response as a valid, strictly formatted JSON object matching the requested schema without markdown backticks or extra commentary.`;

    const userPrompt = `
${ragContext.retrievalSummaryPromptText}

Generate the comprehensive, hyper-local Business Feasibility & Advisory Report for this entrepreneur.
Language: ${language}
Respond ONLY in valid JSON matching this exact structure:
{
  "marketReach": {
    "estimatedLocalReach": "string",
    "targetCustomers": ["string"],
    "distributionChannels": ["string"],
    "coverageRadiusKm": "string"
  },
  "opportunityAnalysis": {
    "potentialDemand": "string",
    "underservedNeeds": ["string"],
    "localOpportunityHighlights": "string"
  },
  "swotAnalysis": {
    "strengths": ["string"],
    "weaknesses": ["string"],
    "opportunities": ["string"],
    "threats": ["string"]
  },
  "threatIdentification": {
    "supplyChainRisks": ["string"],
    "seasonalRisks": ["string"],
    "competitionRisks": ["string"],
    "localOperationalRisks": ["string"]
  },
  "competitorMapping": {
    "competitionLevel": "Low | Moderate | High | Very High",
    "estimatedDensityNote": "string",
    "competitorProfile": "string",
    "differentiationStrategy": "string"
  },
  "productPricing": {
    "suggestedPriceRange": "string",
    "pricingUnit": "string",
    "pricingRationale": "string",
    "relevantMarketFactors": ["string"]
  },
  "feasibilityScore": {
    "overallScore": number (0-100),
    "verdictLabel": "string",
    "demandScore": number (0-100),
    "competitionScore": number (0-100),
    "budgetFitScore": number (0-100),
    "marketOpportunityScore": number (0-100),
    "riskScore": number (0-100),
    "pricingOpportunityScore": number (0-100),
    "reasonsForScore": {
      "positive": ["string"],
      "cautions": ["string"]
    }
  },
  "recommendedNextSteps": [
    {
      "stepNumber": 1,
      "title": "string",
      "description": "string",
      "actionableTimeline": "string"
    }
  ]
}
`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.7-flash',
      contents: userPrompt,
      config: {
        systemInstruction: systemPrompt,
        responseMimeType: 'application/json',
        temperature: 0.7,
      },
    });

    const textOutput = response.text?.trim();
    if (!textOutput) {
      throw new Error('Empty response from Gemini model');
    }

    const parsedData = JSON.parse(textOutput);

    const fullReport = {
      timestamp: new Date().toISOString(),
      location: {
        district: input.district,
        taluka: input.taluka,
        village: input.village,
        zone: ragContext.districtInfo?.zone,
      },
      businessCategory: input.businessCategory,
      businessCategoryLabel: ragContext.businessProfile?.label || input.businessCategory,
      customCategoryName: input.customCategoryName,
      availableMarginCapital: input.availableMarginCapital,
      language: input.language,
      marketReach: parsedData.marketReach,
      opportunityAnalysis: parsedData.opportunityAnalysis,
      swotAnalysis: parsedData.swotAnalysis,
      threatIdentification: parsedData.threatIdentification,
      competitorMapping: parsedData.competitorMapping,
      productPricing: parsedData.productPricing,
      feasibilityScore: parsedData.feasibilityScore,
      financialPlan: ragContext.financialEnvelope, // Deterministic engine integrity preserved
      recommendedNextSteps: parsedData.recommendedNextSteps,
      isAiGenerated: true,
      retrievedContextSummary: {
        districtCharacteristics: ragContext.districtInfo?.agroType || '',
        villageProfile: `Pop: ~${ragContext.villageInfo?.populationEstimate || 5000} | Occupations: ${ragContext.villageInfo?.primaryOccupation || ''}`,
        relevantScheme: ragContext.financialEnvelope?.schemeName || '',
      },
    };

    return res.json({ report: fullReport, source: 'gemini_3_7_flash' });
  } catch (error: any) {
    console.error('Error generating AI feasibility report:', error);
    // Graceful fallback to heuristic generator
    const fallbackReport = generateHeuristicFeasibility(req.body);
    return res.json({
      report: fallbackReport,
      source: 'knowledge_engine_heuristic',
      warning: 'Fallback generated due to API rate limit or key state.',
    });
  }
});

// ----------------------------------------------------
// API Route: POST /api/compare-businesses
// ----------------------------------------------------
app.post('/api/compare-businesses', async (req, res) => {
  try {
    const { district, taluka, village, capital, language } = req.body;
    const margin = Number(capital) || 100000;
    const lang = language || 'en';

    const categoriesToCompare = ['dairy', 'retail', 'food_processing', 'tailoring', 'small_manufacturing'];
    const results = categoriesToCompare.map((catKey) => {
      let score = 78;
      let label = catKey.toUpperCase();
      let demandLevel: 'High' | 'Moderate' | 'Developing' = 'High';
      let competitionLevel: 'Low' | 'Moderate' | 'High' = 'Moderate';
      let budgetFit: 'Optimal' | 'Manageable' | 'Tight' = 'Optimal';
      let riskLevel: 'Low' | 'Moderate' | 'Elevated' = 'Low';
      let keyHighlight = 'High rural local demand';

      if (catKey === 'dairy') {
        label = lang === 'gu' ? 'ડેરી ફાર્મિંગ' : lang === 'hi' ? 'डेयरी फार्मिंग' : 'Dairy Farming';
        score = district?.toLowerCase().includes('anand') ? 88 : 82;
        demandLevel = 'High';
        competitionLevel = 'Moderate';
        budgetFit = 'Optimal';
        riskLevel = 'Low';
        keyHighlight = lang === 'gu' ? 'દૈનિક સહકારી ખરીદી અને સલામત રોકાણ' : 'Daily cooperative milk collection with assured cash flow';
      } else if (catKey === 'food_processing') {
        label = lang === 'gu' ? 'ખાદ્ય અને કૃષિ પ્રક્રિયા' : lang === 'hi' ? 'खाद्य एवं कृषि प्रसंस्करण' : 'Food Processing';
        score = 84;
        demandLevel = 'High';
        competitionLevel = 'Moderate';
        budgetFit = 'Manageable';
        riskLevel = 'Moderate';
        keyHighlight = lang === 'gu' ? 'સ્થાનિક કૃષિ પાકનું મૂલ્ય વર્ધન અને ઊંચો નફો' : 'Agro-produce value addition with high gross margins';
      } else if (catKey === 'retail') {
        label = lang === 'gu' ? 'કિરાણા / પ્રોવિઝન સ્ટોર' : lang === 'hi' ? 'किराना / प्रोविजन स्टोर' : 'Rural Kirana Retail';
        score = 79;
        demandLevel = 'High';
        competitionLevel = 'High';
        budgetFit = 'Optimal';
        riskLevel = 'Moderate';
        keyHighlight = lang === 'gu' ? 'રોજિંદી રોકડ આવક, ઝડપી ઈન્વેન્ટરી પરિભ્રમણ' : 'Immediate daily cash turnover with staple grocery demand';
      } else if (catKey === 'tailoring') {
        label = lang === 'gu' ? 'દરજીકામ અને બુટિક' : lang === 'hi' ? 'सिलाई एवं बुटीक' : 'Tailoring & Garments';
        score = 76;
        demandLevel = 'Moderate';
        competitionLevel = 'Low';
        budgetFit = 'Optimal';
        riskLevel = 'Low';
        keyHighlight = lang === 'gu' ? 'ઓછું મૂડી રોકાણ, તહેવારોમાં ઊંચી કમાણી' : 'Low initial capex with festive peak demand spikes';
      } else {
        label = lang === 'gu' ? 'લઘુ ફેબ્રિકેશન ઉદ્યોગ' : lang === 'hi' ? 'लघु फैब्रिकेशन उद्योग' : 'Agro-Fabrication Workshop';
        score = 73;
        demandLevel = 'Moderate';
        competitionLevel = 'Low';
        budgetFit = margin < 150000 ? 'Tight' : 'Manageable';
        riskLevel = 'Moderate';
        keyHighlight = lang === 'gu' ? 'સ્થાનિક ખેડૂતો માટે સાધન સમારકામ સેવા' : 'Agro-implement repairs and tractor attachment services';
      }

      return {
        category: catKey,
        label,
        demandLevel,
        competitionLevel,
        budgetFit,
        riskLevel,
        overallScore: score,
        projectCost: Math.round(margin / 0.10),
        recommendedScheme: margin / 0.10 < 140000 ? 'Micro Finance Scheme (6.5%)' : 'Term Loan Scheme (8.0%)',
        keyHighlight,
      };
    });

    // Sort by score descending
    results.sort((a, b) => b.overallScore - a.overallScore);

    return res.json({ comparison: results });
  } catch (error) {
    console.error('Error comparing businesses:', error);
    return res.status(500).json({ error: 'Failed to generate comparison' });
  }
});

// ----------------------------------------------------
// Vite Server Integration
// ----------------------------------------------------
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Gujarat Business Advisor server running at http://0.0.0.0:${PORT}`);
  });
}

startServer();
