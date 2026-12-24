import { DistrictData, Language } from '../../types/index.js';

export const GUJARAT_DISTRICTS: DistrictData[] = [
  {
    id: 'anand',
    name: 'Anand',
    nameGu: 'આણંદ',
    nameHi: 'आणंद',
    zone: 'Central Gujarat',
    headquarters: 'Anand',
    talukas: [
      {
        id: 'anand_taluka',
        name: 'Anand',
        nameGu: 'આણંદ',
        nameHi: 'आणंद',
        prominentClusters: ['AMUL Milk Union', 'Tobacco & Banana Hub', 'Agro-processing'],
        majorEconomicActivities: ['Dairy Cooperatives', 'Agro Equipment', 'Retail', 'Education Hub'],
      },
      {
        id: 'khambhat',
        name: 'Khambhat',
        nameGu: 'ખંભાત',
        nameHi: 'खंभात',
        prominentClusters: ['Agate Handicraft (Akik)', 'Halwasan Food Processing', 'Coastal Salt & Fishery'],
        majorEconomicActivities: ['Handicraft', 'Sweets & Confectionery', 'Textile Weaving', 'Fishing'],
      },
      {
        id: 'petlad',
        name: 'Petlad',
        nameGu: 'પેટલાદ',
        nameHi: 'पेटलाद',
        prominentClusters: ['Tobacco Drying', 'Vegetable Clusters', 'Garment Workshops'],
        majorEconomicActivities: ['Agriculture', 'Small Scale Manufacturing', 'Tailoring'],
      },
    ],
    marketCharacteristics: {
      agroType: 'Charotar alluvial fertile belt (Tobacco, Banana, Vegetables, Fodder)',
      majorProduce: ['Milk & Dairy Products', 'Banana', 'Tobacco', 'Vegetables', 'Paddy'],
      industrialPresence: 'High food processing, GIDC V.U. Nagar, Agro machinery',
      dairyCooperativeHub: true,
      textileEcosystem: false,
      averagePurchasingPower: 'High',
    },
  },
  {
    id: 'kheda',
    name: 'Kheda',
    nameGu: 'ખેડા',
    nameHi: 'खेड़ा',
    zone: 'Central Gujarat',
    headquarters: 'Nadiad',
    talukas: [
      {
        id: 'nadiad_taluka',
        name: 'Nadiad',
        nameGu: 'નડિયાદ',
        nameHi: 'नडियाद',
        prominentClusters: ['Uttarsanda Chevdo & Namkeen Food Processing', 'Textile Finishing', 'Paper Mill'],
        majorEconomicActivities: ['Food Snacks Manufacturing', 'Retail Trading', 'Dairy Services'],
      },
      {
        id: 'matar',
        name: 'Matar',
        nameGu: 'માતર',
        nameHi: 'मातर',
        prominentClusters: ['Paddy & Rice Mills', 'Dairy Belt'],
        majorEconomicActivities: ['Paddy Processing', 'Dairy Farming'],
      },
    ],
    marketCharacteristics: {
      agroType: 'Paddy, Cotton, Vegetables, Wheat',
      majorProduce: ['Rice', 'Namkeen / Snacks', 'Milk', 'Spices'],
      industrialPresence: 'Food packaging, Namkeen clusters, Agro engineering',
      dairyCooperativeHub: true,
      textileEcosystem: false,
      averagePurchasingPower: 'Moderate',
    },
  },
  {
    id: 'ahmedabad',
    name: 'Ahmedabad (Rural & Semi-Urban)',
    nameGu: 'અમદાવાદ (ગ્રામીણ / અર્ધ-શહેરી)',
    nameHi: 'अहमदाबाद (ग्रामीण / अर्ध-शहरी)',
    zone: 'Central Gujarat',
    headquarters: 'Ahmedabad',
    talukas: [
      {
        id: 'sanand_taluka',
        name: 'Sanand',
        nameGu: 'સાણંદ',
        nameHi: 'साणंद',
        prominentClusters: ['Automotive Ancillary', 'Logistics', 'Retail Corridors'],
        majorEconomicActivities: ['Component Fabrication', 'Retail Groceries', 'Dairy Supplies'],
      },
      {
        id: 'dholka_taluka',
        name: 'Dholka',
        nameGu: 'ધોળકા',
        nameHi: 'धोलका',
        prominentClusters: ['Guava Orchards', 'Textile Dyeing Units', 'Rice Mills'],
        majorEconomicActivities: ['Food Processing (Guava pulp)', 'Textile Processing', 'Retail'],
      },
    ],
    marketCharacteristics: {
      agroType: 'Cotton, Wheat, Paddy, Guava',
      majorProduce: ['Guava & Fruits', 'Cotton', 'Wheat', 'Automotive Ancillary Goods'],
      industrialPresence: 'Heavy engineering, mega industrial corridor',
      dairyCooperativeHub: false,
      textileEcosystem: true,
      averagePurchasingPower: 'High',
    },
  },
  {
    id: 'surat',
    name: 'Surat (Rural & Peripheral)',
    nameGu: 'સુરત (ગ્રામીણ)',
    nameHi: 'सूरत (ग्रामीण)',
    zone: 'South Gujarat',
    headquarters: 'Surat',
    talukas: [
      {
        id: 'bardoli_taluka',
        name: 'Bardoli',
        nameGu: 'બારડોલી',
        nameHi: 'बारडोली',
        prominentClusters: ['Sugar Factory (Sardar Sugar)', 'Textile Weaving', 'Cattle Feed'],
        majorEconomicActivities: ['Sugarcane Processing', 'Dairy (Sumul)', 'Textile Job Work'],
      },
      {
        id: 'mandvi_surat',
        name: 'Mandvi (Surat)',
        nameGu: 'માંડવી (સુરત)',
        nameHi: 'मांडवी (सूरत)',
        prominentClusters: ['Tribal Crafts', 'Dairy Collection', 'Bamboo Handicrafts'],
        majorEconomicActivities: ['Handicrafts', 'Dairy', 'Forest Produce'],
      },
    ],
    marketCharacteristics: {
      agroType: 'Sugarcane, Banana, Mango, Paddy',
      majorProduce: ['Sugar', 'Textiles (Synthetic & Cotton)', 'Milk (Sumul)', 'Mango'],
      industrialPresence: 'Textile looms, Diamond polishing, Sugar mills',
      dairyCooperativeHub: true,
      textileEcosystem: true,
      averagePurchasingPower: 'High',
    },
  },
  {
    id: 'rajkot',
    name: 'Rajkot (Rural & Semi-Urban)',
    nameGu: 'રાજકોટ (ગ્રામીણ)',
    nameHi: 'राजकोट (ग्रामीण)',
    zone: 'Saurashtra',
    headquarters: 'Rajkot',
    talukas: [
      {
        id: 'gondal_taluka',
        name: 'Gondal',
        nameGu: 'ગોંડલ',
        nameHi: 'गोंडल',
        prominentClusters: ['Red Chilli Mandi (Asia Largest)', 'Groundnut Oil Mills', 'Cotton Ginning'],
        majorEconomicActivities: ['Spice Trading & Processing', 'Oil Extraction', 'Agro Tools'],
      },
      {
        id: 'jasdan_taluka',
        name: 'Jasdan',
        nameGu: 'જસદણ',
        nameHi: 'जसदण',
        prominentClusters: ['Brass Handicrafts', 'Agricultural Implements', 'Dairy'],
        majorEconomicActivities: ['Light Engineering Implements', 'Handicraft', 'Dairy'],
      },
    ],
    marketCharacteristics: {
      agroType: 'Groundnut, Cotton, Sesame, Spices (Chilli, Cumin)',
      majorProduce: ['Groundnut Oil', 'Red Chilli Spices', 'Submersible Pumps', 'Cotton Bales'],
      industrialPresence: 'Foundry, Diesel engines, Submersible pumps, Agricultural implements',
      dairyCooperativeHub: true,
      textileEcosystem: false,
      averagePurchasingPower: 'High',
    },
  },
  {
    id: 'vadodara',
    name: 'Vadodara (Rural)',
    nameGu: 'વડોદરા (ગ્રામીણ)',
    nameHi: 'वडोदरा (ग्रामीण)',
    zone: 'Central Gujarat',
    headquarters: 'Vadodara',
    talukas: [
      {
        id: 'padra_taluka',
        name: 'Padra',
        nameGu: 'પાદરા',
        nameHi: 'पादरा',
        prominentClusters: ['Vegetables Hub (Desi Bhindi/Guar)', 'Flower Cultivation', 'Packaging Units'],
        majorEconomicActivities: ['Vegetable Wholesale', 'Floriculture', 'Food Preserves'],
      },
      {
        id: 'dabhoi_taluka',
        name: 'Dabhoi',
        nameGu: 'ડભોઈ',
        nameHi: 'डभोई',
        prominentClusters: ['Cotton Ginning', 'Timber / Wood Handicraft', 'Paddy'],
        majorEconomicActivities: ['Wood Craft', 'Cotton Processing', 'Retail'],
      },
    ],
    marketCharacteristics: {
      agroType: 'Cotton, Vegetables, Banana, Flowers',
      majorProduce: ['Vegetables', 'Baroda Dairy Milk', 'Cotton', 'Flowers'],
      industrialPresence: 'Pharmaceuticals, Plastics, Engineering',
      dairyCooperativeHub: true,
      textileEcosystem: false,
      averagePurchasingPower: 'High',
    },
  },
  {
    id: 'mehsana',
    name: 'Mehsana',
    nameGu: 'મહેસાણા',
    nameHi: 'महेसाणा',
    zone: 'North Gujarat',
    headquarters: 'Mehsana',
    talukas: [
      {
        id: 'kadi_taluka',
        name: 'Kadi',
        nameGu: 'કડી',
        nameHi: 'कडी',
        prominentClusters: ['Cotton Ginning Hub', 'Ceramics & Sanitation', 'Dudhsagar Dairy Network'],
        majorEconomicActivities: ['Ginning Mills', 'Dairy & Cattle Feed', 'Tailoring & Garments'],
      },
      {
        id: 'visnagar_taluka',
        name: 'Visnagar',
        nameGu: 'વિસનગર',
        nameHi: 'विसनगर',
        prominentClusters: ['Copper / Brass Utensils (Kansa)', 'Spices (Cumin / Isabgol)', 'Dairy'],
        majorEconomicActivities: ['Metal Utensil Crafting', 'Spice Sorting', 'Dairy'],
      },
    ],
    marketCharacteristics: {
      agroType: 'Mustard, Cumin (Jeera), Isabgol, Cotton, Castor',
      majorProduce: ['Dudhsagar Milk', 'Jeera & Isabgol', 'Mustard Oil', 'Brass/Copper Utensils'],
      industrialPresence: 'Ceramic tiles, Cotton processing, Metal utensils',
      dairyCooperativeHub: true,
      textileEcosystem: true,
      averagePurchasingPower: 'High',
    },
  },
  {
    id: 'bharuch',
    name: 'Bharuch (Rural)',
    nameGu: 'ભરૂચ (ગ્રામીણ)',
    nameHi: 'भरूच (ग्रामीण)',
    zone: 'South Gujarat',
    headquarters: 'Bharuch',
    talukas: [
      {
        id: 'ankleshwar_rural',
        name: 'Ankleshwar Rural',
        nameGu: 'અંકલેશ્વર ગ્રામીણ',
        nameHi: 'अंकलेश्वर ग्रामीण',
        prominentClusters: ['Chemical Safety Ancillaries', 'Salted Peanuts (Khari Sing)', 'Dairy'],
        majorEconomicActivities: ['Khari Sing Processing', 'Packaging', 'Dairy Supplies'],
      },
      {
        id: 'jambusar_taluka',
        name: 'Jambusar',
        nameGu: 'જંબુસર',
        nameHi: 'जंबूसर',
        prominentClusters: ['Cotton', 'Pulses (Tuver)', 'Marine Fishing'],
        majorEconomicActivities: ['Pulse Milling (Tuver Dal)', 'Cotton Trade', 'Fishery'],
      },
    ],
    marketCharacteristics: {
      agroType: 'Cotton, Tuver (Pigeon Pea), Banana, Peanuts',
      majorProduce: ['Khari Sing Peanuts', 'Tuver Dal', 'Cotton', 'Dudhdhara Milk'],
      industrialPresence: 'Chemical hub, GIDC zones, Agro export processing',
      dairyCooperativeHub: true,
      textileEcosystem: false,
      averagePurchasingPower: 'Moderate',
    },
  },
  {
    id: 'bhavnagar',
    name: 'Bhavnagar (Rural)',
    nameGu: 'ભાવનગર (ગ્રામીણ)',
    nameHi: 'भावनगर (ग्रामीण)',
    zone: 'Saurashtra',
    headquarters: 'Bhavnagar',
    talukas: [
      {
        id: 'mahuva_taluka',
        name: 'Mahuva',
        nameGu: 'મહુવા',
        nameHi: 'महुवा',
        prominentClusters: ['Dehydrated Onion & Garlic Capital', 'Coconut Groves', 'Wooden Toys & Lacquer'],
        majorEconomicActivities: ['Onion Dehydration Plants', 'Wooden Handicraft', 'Dairy'],
      },
      {
        id: 'sihor_taluka',
        name: 'Sihor',
        nameGu: 'સિહોર',
        nameHi: 'सिहोर',
        prominentClusters: ['Brass & Bell Metal Casting', 'Snuff Manufacturing', 'Guava'],
        majorEconomicActivities: ['Metal Casting', 'Food Products', 'Retail'],
      },
    ],
    marketCharacteristics: {
      agroType: 'Onion, Garlic, Cotton, Groundnut, Coconut',
      majorProduce: ['Dehydrated Onion Powder', 'Bhavnagari Gathiya Snacks', 'Wooden Toys', 'Sarvottam Milk'],
      industrialPresence: 'Food dehydration units, Rolling mills, Ship recycling support',
      dairyCooperativeHub: true,
      textileEcosystem: false,
      averagePurchasingPower: 'Moderate',
    },
  },
  {
    id: 'jamnagar',
    name: 'Jamnagar (Rural)',
    nameGu: 'જામનગર (ગ્રામીણ)',
    nameHi: 'जामनगर (ग्रामीण)',
    zone: 'Saurashtra',
    headquarters: 'Jamnagar',
    talukas: [
      {
        id: 'lalpur_taluka',
        name: 'Lalpur',
        nameGu: 'લાલપુર',
        nameHi: 'लालपुर',
        prominentClusters: ['Bandhani (Tie & Dye) Weaving', 'Brass Parts Ancillary', 'Groundnut'],
        majorEconomicActivities: ['Bandhani Textile Dyeing', 'Groundnut Farming', 'Dairy'],
      },
      {
        id: 'kalavad_taluka',
        name: 'Kalavad',
        nameGu: 'કાલાવડ',
        nameHi: 'कालावाद',
        prominentClusters: ['Cotton Ginning', 'Spices (Coriander & Cumin)', 'Oil Mills'],
        majorEconomicActivities: ['Cotton Ginning', 'Oil Expelling', 'Dairy'],
      },
    ],
    marketCharacteristics: {
      agroType: 'Groundnut, Cotton, Cumin, Sesame, Coriander',
      majorProduce: ['Bandhani Sarees & Dupattas', 'Brass Turnings', 'Groundnut Oil', 'Ghee'],
      industrialPresence: 'Brass parts hub, Petrochemical giant downstream, Bandhani craft clusters',
      dairyCooperativeHub: true,
      textileEcosystem: true,
      averagePurchasingPower: 'High',
    },
  },
];

// Helper functions for easy dynamic expansion
export function getDistrictById(districtId: string): DistrictData | undefined {
  return GUJARAT_DISTRICTS.find(
    (d) => d.id.toLowerCase() === districtId.toLowerCase() || d.name.toLowerCase() === districtId.toLowerCase()
  );
}

export function getTalukaById(districtId: string, talukaId: string): import('../../types').TalukaData | undefined {
  const district = getDistrictById(districtId);
  if (!district) return undefined;
  return district.talukas.find(
    (t) => t.id.toLowerCase() === talukaId.toLowerCase() || t.name.toLowerCase() === talukaId.toLowerCase()
  );
}

/** District or taluka name in the chosen language. */
export function placeName(place: { name: string; nameGu?: string; nameHi?: string }, language: Language): string {
  return (language === 'gu' && place.nameGu) || (language === 'hi' && place.nameHi) || place.name;
}

/** "Village, Taluka, District" for display. */
export function formatLocation(
  location: { village: string; taluka: string; district: string },
  language: Language
): string {
  const district = getDistrictById(location.district);
  const taluka = getTalukaById(location.district, location.taluka);
  return [
    location.village,
    taluka ? placeName(taluka, language) : location.taluka,
    district ? placeName(district, language) : location.district,
  ].join(', ');
}
