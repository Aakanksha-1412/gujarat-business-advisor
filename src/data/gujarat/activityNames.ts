import { Language } from '../../types/index.js';

/** Gujarati and Hindi names for the kinds of local activity in districts.ts. First match wins. */
const ACTIVITY_NAMES: [pattern: RegExp, gu: string, hi: string][] = [
  [/cattle feed/i, 'પશુ આહાર', 'पशु आहार'],
  [/milk|dairy|ghee/i, 'દૂધ અને ડેરી', 'दूध और डेयरी'],
  [/bandhani/i, 'બાંધણી', 'बांधनी'],
  [/brass|copper|metal|kansa/i, 'પિત્તળ અને ધાતુકામ', 'पीतल और धातु का काम'],
  [/agate/i, 'અકીક હસ્તકલા', 'अकीक हस्तशिल्प'],
  [/bamboo/i, 'વાંસની હસ્તકલા', 'बांस की हस्तकला'],
  [/wood|timber|toys/i, 'લાકડાની હસ્તકલા', 'लकड़ी की हस्तकला'],
  [/craft/i, 'હસ્તકલા', 'हस्तशिल्प'],
  [/chilli/i, 'લાલ મરચાં', 'लाल मिर्च'],
  [/spice|jeera|isabgol/i, 'મસાલા', 'मसाले'],
  [/khari sing|salted peanut/i, 'ખારી સિંગ', 'खारी सिंग'],
  [/oil/i, 'તેલ મિલ', 'तेल मिल'],
  [/groundnut/i, 'મગફળી', 'मूंगफली'],
  [/onion/i, 'સૂકી ડુંગળી અને લસણ', 'सूखा प्याज और लहसुन'],
  [/snack|namkeen|halwasan|sweets|preserves|agro-processing|food products/i, 'નાસ્તો અને ખાદ્ય બનાવટો', 'नमकीन और खाद्य उत्पाद'],
  [/guava/i, 'જામફળ', 'अमरूद'],
  [/tuver|pulse/i, 'તુવેર અને કઠોળ', 'तुवर और दालें'],
  [/cotton|ginning/i, 'કપાસ અને જિનિંગ', 'कपास और जिनिंग'],
  [/garment|tailoring/i, 'સિલાઈ અને ગારમેન્ટ', 'सिलाई और गारमेंट'],
  [/textile/i, 'કાપડ ઉદ્યોગ', 'कपड़ा उद्योग'],
  [/paddy|rice/i, 'ડાંગર અને ચોખા', 'धान और चावल'],
  [/wheat/i, 'ઘઉં', 'गेहूं'],
  [/vegetable/i, 'શાકભાજી', 'सब्जियां'],
  [/tobacco|snuff/i, 'તમાકુ', 'तंबाकू'],
  [/banana/i, 'કેળાં', 'केला'],
  [/mango/i, 'કેરી', 'आम'],
  [/coconut/i, 'નાળિયેર', 'नारियल'],
  [/sugar/i, 'શેરડી અને ખાંડ', 'गन्ना और चीनी'],
  [/flori|flower/i, 'ફૂલોની ખેતી', 'फूलों की खेती'],
  [/fish/i, 'માછીમારી', 'मछली पालन'],
  [/forest/i, 'વન પેદાશ', 'वन उपज'],
  [/retail/i, 'છૂટક વેપાર', 'खुदरा व्यापार'],
  [/ceramic/i, 'સિરામિક', 'सिरेमिक'],
  [/packaging|paper/i, 'કાગળ અને પેકેજિંગ', 'कागज और पैकेजिंग'],
  [/logistics/i, 'પરિવહન', 'परिवहन'],
  [/education/i, 'શિક્ષણ કેન્દ્ર', 'शिक्षा केंद्र'],
  [/chemical/i, 'કેમિકલ ઉદ્યોગ', 'रसायन उद्योग'],
  [/implement|agro|pump|engineering|fabrication|automotive|manufactur/i, 'ઓજારો અને ઇજનેરી કામ', 'औजार और इंजीनियरिंग काम'],
  [/agriculture/i, 'ખેતી', 'खेती'],
];

export function localizeActivities(items: string[], lang: Language): string[] {
  if (lang === 'en') return items;
  return [
    ...new Set(
      items.map((item) => {
        const match = ACTIVITY_NAMES.find(([pattern]) => pattern.test(item));
        return match ? match[lang === 'gu' ? 1 : 2] : item;
      })
    ),
  ];
}
