import { BusinessCategoryKey, Language } from '../../types/index.js';

type Tri = Record<Language, string>;

export interface BusinessLocalText {
  name: Tri;
  desc: Tri;
  customers: Tri[];
  channels: Tri[];
  niches: Tri[];
  supply: Tri[];
  seasonal: Tri[];
  operational: Tri[];
  /** Risk of depending on one buyer (P11, component 4). */
  singleBuyer: Tri;
  rivals: Tri;
  edge: Tri;
  /** Typical price range used in this prototype. Not a live market rate. */
  price: { low: number; high: number; kind: 'inr' | 'percent'; unit: Tri } | null;
  /** Words that show the taluka or district already supports this business. */
  clusterPattern: RegExp;
}

const x = (en: string, gu: string, hi: string): Tri => ({ en, gu, hi });

export const BUSINESS_LOCAL_TEXT: Record<BusinessCategoryKey, BusinessLocalText> = {
  dairy: {
    name: x('Dairy farming', 'ડેરી ફાર્મિંગ', 'डेयरी फार्मिंग'),
    desc: x('Keep milch animals and sell milk, ghee and paneer.', 'દુધાળા પશુ રાખી દૂધ, ઘી અને પનીરનું વેચાણ.', 'दुधारू पशु रखकर दूध, घी और पनीर की बिक्री।'),
    customers: [
      x('Village milk cooperative society', 'ગામની દૂધ સહકારી મંડળી', 'गांव की दूध सहकारी समिति'),
      x('Homes buying fresh milk daily', 'રોજ તાજું દૂધ ખરીદતા પરિવારો', 'रोज ताजा दूध खरीदने वाले परिवार'),
      x('Tea stalls and sweet shops', 'ચાની લારીઓ અને મીઠાઈની દુકાનો', 'चाय की दुकानें और मिठाई की दुकानें'),
    ],
    channels: [
      x('Morning and evening milk collection centre', 'સવાર-સાંજનું દૂધ એકત્રીકરણ કેન્દ્ર', 'सुबह-शाम का दूध संग्रह केंद्र'),
      x('Home delivery in the village and nearest town', 'ગામ અને નજીકના શહેરમાં ઘરે ડિલિવરી', 'गांव और नजदीकी शहर में घर पर डिलीवरी'),
    ],
    niches: [
      x('Ghee, paneer and curd made locally instead of selling only raw milk', 'માત્ર દૂધ વેચવાને બદલે સ્થાનિક ઘી, પનીર અને દહીં', 'केवल दूध बेचने के बजाय स्थानीय घी, पनीर और दही'),
      x('Tested, unadulterated milk for families', 'પરિવારો માટે ચકાસેલું, ભેળસેળ વગરનું દૂધ', 'परिवारों के लिए जांचा हुआ, बिना मिलावट का दूध'),
    ],
    supply: [
      x('Green and dry fodder can become costly or scarce', 'લીલો અને સૂકો ચારો મોંઘો કે ઓછો થઈ શકે', 'हरा और सूखा चारा महंगा या कम हो सकता है'),
      x('Milk spoils quickly if chilling or transport fails', 'ઠંડક કે પરિવહન અટકે તો દૂધ જલદી બગડે', 'ठंडक या परिवहन रुकने पर दूध जल्दी खराब होता है'),
    ],
    seasonal: [
      x('Milk yield drops in summer and during dry periods', 'ઉનાળામાં અને વસુકી ગયેલા સમયમાં દૂધ ઘટે', 'गर्मी में और पशु के सूखे समय में दूध घटता है'),
    ],
    operational: [
      x('Animal disease: vaccination and vet access are essential', 'પશુ રોગ: રસીકરણ અને પશુ ડૉક્ટર જરૂરી', 'पशु रोग: टीकाकरण और पशु चिकित्सक जरूरी'),
    ],
    singleBuyer: x('Selling all milk to one society or dairy leaves you exposed to its price and payment dates', 'બધું દૂધ એક જ મંડળી કે ડેરીને વેચવાથી તેના ભાવ અને ચુકવણી પર નિર્ભરતા', 'सारा दूध एक ही समिति या डेयरी को बेचने से उसके भाव और भुगतान पर निर्भरता'),
    rivals: x('Other milk producers in the village and packaged milk brands', 'ગામના અન્ય દૂધ ઉત્પાદકો અને પેકેટ દૂધની બ્રાન્ડ', 'गांव के अन्य दूध उत्पादक और पैकेट दूध के ब्रांड'),
    edge: x('Offer measured fat content, fixed delivery times and one value-added product such as ghee', 'ફેટનું માપ, નક્કી ડિલિવરી સમય અને ઘી જેવી એક વધારાની બનાવટ આપો', 'फैट की माप, तय डिलीवरी समय और घी जैसा एक अतिरिक्त उत्पाद दें'),
    price: { low: 38, high: 68, kind: 'inr', unit: x('per litre of milk', 'પ્રતિ લિટર દૂધ', 'प्रति लीटर दूध') },
    clusterPattern: /dairy|milk|amul|cattle|ghee|sumul/i,
  },
  retail: {
    name: x('Kirana / retail shop', 'કિરાણા / છૂટક દુકાન', 'किराना / खुदरा दुकान'),
    desc: x('Village grocery and daily-needs shop.', 'ગામમાં કરિયાણું અને રોજિંદી જરૂરિયાતોની દુકાન.', 'गांव में किराना और रोजमर्रा की जरूरतों की दुकान।'),
    customers: [
      x('Village households buying daily essentials', 'રોજિંદી વસ્તુઓ ખરીદતા ગામના પરિવારો', 'रोजमर्रा का सामान खरीदने वाले गांव के परिवार'),
      x('Farm workers and daily commuters', 'ખેતમજૂરો અને રોજ અવરજવર કરતા લોકો', 'खेत मजदूर और रोज आने-जाने वाले लोग'),
    ],
    channels: [
      x('Shop on the main village road', 'ગામના મુખ્ય રસ્તા પર દુકાન', 'गांव की मुख्य सड़क पर दुकान'),
      x('Phone or WhatsApp orders with home delivery', 'ફોન કે વોટ્સએપ ઓર્ડર અને ઘરે ડિલિવરી', 'फोन या व्हाट्सएप ऑर्डर और घर पर डिलीवरी'),
    ],
    niches: [
      x('Small packs priced for daily wage earners', 'રોજમદારોને પોસાય તેવાં નાનાં પેકેટ', 'दिहाड़ी कमाने वालों के लिए छोटे पैकेट'),
      x('Items people now travel to the taluka town for', 'જે વસ્તુ માટે લોકોને તાલુકા મથકે જવું પડે છે', 'जिन चीजों के लिए लोगों को तालुका शहर जाना पड़ता है'),
    ],
    supply: [
      x('Stock expiry and rodent damage', 'માલની મુદત પૂરી થવી અને ઉંદરથી નુકસાન', 'माल की अवधि खत्म होना और चूहों से नुकसान'),
      x('Wholesaler price rises that cannot be passed on at once', 'જથ્થાબંધ ભાવ વધે ત્યારે તરત ભાવ વધારી ન શકાય', 'थोक भाव बढ़ने पर तुरंत दाम न बढ़ा पाना'),
    ],
    seasonal: [
      x('Sales follow harvest income and festivals', 'વેચાણ પાકની આવક અને તહેવારો પર આધારિત', 'बिक्री फसल की आय और त्योहारों पर निर्भर'),
    ],
    operational: [
      x('Unpaid customer credit (udhaar) can use up working capital', 'ઉધારી પાછી ન આવે તો કાર્યકારી મૂડી ખૂટી જાય', 'उधार वापस न आने पर कार्यशील पूंजी खत्म हो सकती है'),
    ],
    singleBuyer: x('Depending on one wholesaler limits your price and stock choices', 'એક જ જથ્થાબંધ વેપારી પર આધાર રાખવાથી ભાવ અને માલની પસંદગી ઘટે', 'एक ही थोक व्यापारी पर निर्भरता से दाम और माल के विकल्प घटते हैं'),
    rivals: x('Existing village shops and larger stores in the taluka town', 'ગામની હાલની દુકાનો અને તાલુકા મથકના મોટા સ્ટોર', 'गांव की मौजूदा दुकानें और तालुका शहर के बड़े स्टोर'),
    edge: x('Longer hours, correct weight, UPI payment and a clear credit limit', 'વધુ સમય દુકાન ખુલ્લી, સાચું વજન, UPI અને ઉધારની સ્પષ્ટ મર્યાદા', 'लंबे समय तक खुली दुकान, सही वजन, UPI और उधार की साफ सीमा'),
    price: { low: 8, high: 22, kind: 'percent', unit: x('margin on goods sold', 'વેચેલા માલ પર નફાનું પ્રમાણ', 'बेचे गए माल पर मार्जिन') },
    clusterPattern: /retail|grocer/i,
  },
  textile: {
    name: x('Textile weaving and dyeing', 'વણાટ અને રંગાટકામ', 'बुनाई और रंगाई'),
    desc: x('Weaving, Bandhani, block printing and dyeing.', 'વણાટ, બાંધણી, બ્લોક પ્રિન્ટ અને રંગાટકામ.', 'बुनाई, बांधनी, ब्लॉक प्रिंट और रंगाई।'),
    customers: [
      x('Textile traders placing job-work orders', 'જોબ વર્ક આપતા કાપડના વેપારીઓ', 'जॉब वर्क देने वाले कपड़ा व्यापारी'),
      x('Boutiques and wedding or Navratri buyers', 'બુટિક તથા લગ્ન અને નવરાત્રીના ગ્રાહકો', 'बुटीक तथा शादी और नवरात्रि के ग्राहक'),
    ],
    channels: [
      x('Job-work supply to city merchants', 'શહેરના વેપારીઓને જોબ વર્ક', 'शहर के व्यापारियों को जॉब वर्क'),
      x('Fairs, haats and online craft shops', 'મેળા, હાટ અને ઓનલાઇન હસ્તકલા દુકાનો', 'मेले, हाट और ऑनलाइन हस्तकला दुकानें'),
    ],
    niches: [
      x('Small custom batches that large mills do not accept', 'મોટી મિલો ન લે તેવા નાના ઓર્ડર', 'छोटे ऑर्डर जो बड़ी मिलें नहीं लेतीं'),
      x('Handmade festival wear with the maker’s name', 'કારીગરના નામ સાથે હાથબનાવટના તહેવારના કપડાં', 'कारीगर के नाम के साथ हाथ से बने त्योहारी कपड़े'),
    ],
    supply: [
      x('Yarn and dye prices change often', 'સૂતર અને રંગના ભાવ વારંવાર બદલાય', 'सूत और रंग के भाव बार-बार बदलते हैं'),
      x('Dyeing needs reliable water', 'રંગાટકામ માટે નિયમિત પાણી જરૂરી', 'रंगाई के लिए नियमित पानी जरूरी'),
    ],
    seasonal: [
      x('Orders peak before Navratri and weddings, then fall', 'નવરાત્રી અને લગ્ન પહેલાં ઓર્ડર વધે, પછી ઘટે', 'नवरात्रि और शादियों से पहले ऑर्डर बढ़ते, फिर घटते हैं'),
    ],
    operational: [
      x('Dye waste water needs pollution board clearance', 'રંગના ગંદા પાણી માટે પ્રદૂષણ બોર્ડની મંજૂરી જરૂરી', 'रंग के गंदे पानी के लिए प्रदूषण बोर्ड की मंजूरी जरूरी'),
    ],
    singleBuyer: x('One trader giving all job work can cut rates or delay payment', 'બધું કામ આપતો એક જ વેપારી ભાવ ઘટાડે કે ચુકવણી મોડી કરે', 'सारा काम देने वाला एक ही व्यापारी दाम घटा सकता या भुगतान रोक सकता है'),
    rivals: x('Powerloom units and printed imitations', 'પાવરલૂમ એકમો અને પ્રિન્ટેડ નકલ', 'पावरलूम इकाइयां और प्रिंटेड नकल'),
    edge: x('Sell genuine handwork, small orders and on-time delivery', 'સાચું હાથકામ, નાના ઓર્ડર અને સમયસર ડિલિવરી આપો', 'असली हाथ का काम, छोटे ऑर्डर और समय पर डिलीवरी दें'),
    price: { low: 350, high: 4500, kind: 'inr', unit: x('per finished piece', 'પ્રતિ તૈયાર નંગ', 'प्रति तैयार नग') },
    clusterPattern: /textile|weav|dye|bandhani|cotton|ginning/i,
  },
  tailoring: {
    name: x('Tailoring and garments', 'દરજીકામ અને કપડાં', 'सिलाई और परिधान'),
    desc: x('Stitching, embroidery and school uniforms.', 'સિલાઈ, ભરતકામ અને શાળાના ગણવેશ.', 'सिलाई, कढ़ाई और स्कूल यूनिफॉर्म।'),
    customers: [
      x('Families needing fitted daily and festival wear', 'રોજિંદા અને તહેવારના માપસર કપડાં જોઈતા પરિવારો', 'रोज और त्योहार के नाप के कपड़े चाहने वाले परिवार'),
      x('Nearby schools needing uniforms', 'ગણવેશની જરૂર હોય તેવી નજીકની શાળાઓ', 'यूनिफॉर्म चाहने वाले पास के स्कूल'),
    ],
    channels: [
      x('Workshop in the village with a fitting room', 'ગામમાં ટ્રાયલ રૂમ સાથે વર્કશોપ', 'गांव में ट्रायल रूम के साथ वर्कशॉप'),
      x('Yearly uniform orders from schools', 'શાળાઓના વાર્ષિક ગણવેશ ઓર્ડર', 'स्कूलों के सालाना यूनिफॉर्म ऑर्डर'),
    ],
    niches: [
      x('Quick alterations and repairs', 'ઝડપી ફેરફાર અને રિપેરિંગ', 'जल्दी अल्टरेशन और मरम्मत'),
      x('Designer blouses and embroidery without a trip to town', 'શહેર ગયા વિના ડિઝાઇનર બ્લાઉઝ અને ભરતકામ', 'शहर गए बिना डिजाइनर ब्लाउज और कढ़ाई'),
    ],
    supply: [
      x('Fabric, lace and spare parts come from the city', 'કાપડ, લેસ અને મશીનના ભાગ શહેરથી લાવવા પડે', 'कपड़ा, लेस और मशीन के पुर्जे शहर से लाने पड़ते हैं'),
    ],
    seasonal: [
      x('Very busy before Diwali and weddings, quiet in monsoon', 'દિવાળી અને લગ્ન પહેલાં ભીડ, ચોમાસામાં મંદી', 'दिवाली और शादियों से पहले भीड़, बारिश में मंदी'),
    ],
    operational: [
      x('Skilled helpers may be unavailable at harvest time', 'લણણી સમયે કુશળ સહાયકો ન મળે', 'कटाई के समय कुशल सहायक न मिलना'),
    ],
    singleBuyer: x('One school or contractor giving most orders is a risk if it leaves', 'મોટાભાગના ઓર્ડર એક જ શાળા કે ઠેકેદારના હોય તો તે જતાં જોખમ', 'ज्यादातर ऑर्डर एक ही स्कूल या ठेकेदार के हों तो उसके जाने पर जोखिम'),
    rivals: x('Home tailors and low-price readymade clothes', 'ઘરે સિલાઈ કરતા દરજી અને સસ્તા તૈયાર કપડાં', 'घर से सिलाई करने वाले और सस्ते रेडीमेड कपड़े'),
    edge: x('Give a fixed delivery date, free first alteration and a design catalogue', 'નક્કી ડિલિવરી તારીખ, પહેલો ફેરફાર મફત અને ડિઝાઇન કેટલોગ આપો', 'तय डिलीवरी तारीख, पहला अल्टरेशन मुफ्त और डिजाइन कैटलॉग दें'),
    price: { low: 250, high: 1800, kind: 'inr', unit: x('stitching charge per garment', 'પ્રતિ કપડું સિલાઈ', 'प्रति कपड़ा सिलाई') },
    clusterPattern: /tailor|garment|textile|bandhani/i,
  },
  food_processing: {
    name: x('Food processing', 'ખાદ્ય પ્રક્રિયા', 'खाद्य प्रसंस्करण'),
    desc: x('Namkeen, spices, pulses and pickles from local crops.', 'સ્થાનિક પાકમાંથી નમકીન, મસાલા, કઠોળ અને અથાણાં.', 'स्थानीय फसल से नमकीन, मसाले, दाल और अचार।'),
    customers: [
      x('Kirana shops and tea stalls in nearby villages', 'આસપાસના ગામોની કિરાણા દુકાનો અને ચાની લારીઓ', 'आसपास के गांवों की किराना और चाय दुकानें'),
      x('Highway dhabas, caterers and canteens', 'હાઈવે ઢાબા, કેટરર્સ અને કેન્ટીન', 'हाईवे ढाबे, कैटरर और कैंटीन'),
    ],
    channels: [
      x('Own packed pouches through shop distributors', 'વિતરકો દ્વારા દુકાનોમાં પોતાનાં પેકેટ', 'वितरकों के जरिए दुकानों में अपने पैकेट'),
      x('Bulk bags to caterers and restaurants', 'કેટરર્સ અને રેસ્ટોરન્ટને જથ્થામાં', 'कैटरर और रेस्टोरेंट को थोक में'),
    ],
    niches: [
      x('Clean, labelled local spices and snacks in small packs', 'નાના પેકેટમાં સ્વચ્છ, લેબલવાળા સ્થાનિક મસાલા અને નાસ્તા', 'छोटे पैकेट में साफ, लेबल लगे स्थानीय मसाले और नाश्ते'),
      x('Custom grinding or milling for farmers', 'ખેડૂતો માટે દળવાની કે પીસવાની સેવા', 'किसानों के लिए पिसाई की सेवा'),
    ],
    supply: [
      x('Oil, spice and pulse prices swing sharply', 'તેલ, મસાલા અને કઠોળના ભાવમાં મોટી વધઘટ', 'तेल, मसाले और दाल के भाव में तेज उतार-चढ़ाव'),
    ],
    seasonal: [
      x('Raw crop is cheap only at harvest; monsoon damp spoils stock', 'કાચો માલ લણણી વખતે જ સસ્તો; ચોમાસાનો ભેજ માલ બગાડે', 'कच्चा माल कटाई पर ही सस्ता; बारिश की नमी माल खराब करती है'),
    ],
    operational: [
      x('An FSSAI licence is needed before the first sale', 'પહેલા વેચાણ પહેલાં FSSAI લાઇસન્સ જરૂરી', 'पहली बिक्री से पहले FSSAI लाइसेंस जरूरी'),
    ],
    singleBuyer: x('One distributor taking most stock can demand credit or lower rates', 'મોટાભાગનો માલ લેતો એક જ વિતરક ઉધાર કે ઓછા ભાવ માગે', 'ज्यादातर माल लेने वाला एक ही वितरक उधार या कम दाम मांग सकता है'),
    rivals: x('Large namkeen and spice brands, and home-based makers', 'મોટી નમકીન અને મસાલા બ્રાન્ડ તથા ઘરગથ્થુ ઉત્પાદકો', 'बड़े नमकीन और मसाला ब्रांड तथा घरेलू उत्पादक'),
    edge: x('Use local crop, print the packing date and keep one signature taste', 'સ્થાનિક પાક વાપરો, પેકિંગ તારીખ છાપો અને એક ખાસ સ્વાદ રાખો', 'स्थानीय फसल लें, पैकिंग तारीख छापें और एक खास स्वाद रखें'),
    price: { low: 160, high: 280, kind: 'inr', unit: x('per kg of namkeen', 'પ્રતિ કિલો નમકીન', 'प्रति किलो नमकीन') },
    clusterPattern: /food|snack|namkeen|spice|chilli|rice|paddy|oil|pulse|onion|guava|peanut|khari sing|vegetable/i,
  },
  small_manufacturing: {
    name: x('Fabrication and small manufacturing', 'ફેબ્રિકેશન અને લઘુ ઉત્પાદન', 'फैब्रिकेशन और लघु निर्माण'),
    desc: x('Welding, farm tools, trolleys and sheds.', 'વેલ્ડિંગ, ખેતીનાં સાધનો, ટ્રોલી અને શેડ.', 'वेल्डिंग, खेती के औजार, ट्रॉली और शेड।'),
    customers: [
      x('Farmers needing implements, trolleys and repairs', 'સાધનો, ટ્રોલી અને રિપેરિંગની જરૂરવાળા ખેડૂતો', 'औजार, ट्रॉली और मरम्मत चाहने वाले किसान'),
      x('Local builders and gram panchayat works', 'સ્થાનિક બિલ્ડર અને ગ્રામ પંચાયતનાં કામ', 'स्थानीय बिल्डर और ग्राम पंचायत के काम'),
    ],
    channels: [
      x('Made-to-order workshop on the main road', 'મુખ્ય રસ્તા પર ઓર્ડર મુજબ વર્કશોપ', 'मुख्य सड़क पर ऑर्डर वाली वर्कशॉप'),
      x('Tie-up with tractor and implement dealers', 'ટ્રેક્ટર અને સાધનોના ડીલર સાથે જોડાણ', 'ट्रैक्टर और औजार डीलरों से जुड़ाव'),
    ],
    niches: [
      x('On-farm repair at sowing and harvest time', 'વાવણી અને લણણી વખતે ખેતરે જઈ રિપેરિંગ', 'बुवाई और कटाई के समय खेत पर मरम्मत'),
      x('Implements sized for small farms', 'નાના ખેતરો માટેનાં સાધનો', 'छोटे खेतों के लिए औजार'),
    ],
    supply: [
      x('Steel price rises reduce profit on fixed quotations', 'સ્ટીલના ભાવ વધતાં નક્કી ભાવના કામમાં નફો ઘટે', 'स्टील के दाम बढ़ने से तय भाव के काम में मुनाफा घटता है'),
    ],
    seasonal: [
      x('Farm orders come mainly before sowing and harvest', 'ખેતીના ઓર્ડર મુખ્યત્વે વાવણી અને લણણી પહેલાં', 'खेती के ऑर्डर मुख्यतः बुवाई और कटाई से पहले'),
    ],
    operational: [
      x('Needs a 3-phase power connection, trained welders and safety gear', '3-ફેઝ વીજળી, તાલીમ પામેલા વેલ્ડર અને સુરક્ષા સાધનો જરૂરી', '3-फेज बिजली, प्रशिक्षित वेल्डर और सुरक्षा उपकरण जरूरी'),
    ],
    singleBuyer: x('One contractor or panchayat giving most work can delay payment', 'મોટાભાગનું કામ આપતો એક ઠેકેદાર કે પંચાયત ચુકવણી મોડી કરે', 'ज्यादातर काम देने वाला एक ठेकेदार या पंचायत भुगतान में देर कर सकता है'),
    rivals: x('Workshops in the taluka town and factory-made implements', 'તાલુકા મથકના વર્કશોપ અને ફેક્ટરીનાં સાધનો', 'तालुका शहर की वर्कशॉप और फैक्टरी के औजार'),
    edge: x('Offer same-day repair and a written quotation with warranty', 'તે જ દિવસે રિપેરિંગ અને વોરંટી સાથે લેખિત ભાવ આપો', 'उसी दिन मरम्मत और वारंटी के साथ लिखित भाव दें'),
    price: { low: 120, high: 185, kind: 'inr', unit: x('per kg of finished steel work', 'પ્રતિ કિલો તૈયાર સ્ટીલકામ', 'प्रति किलो तैयार स्टील काम') },
    clusterPattern: /fabricat|engineer|implement|metal|brass|foundry|component|automotive|agro tools|agro equipment|small scale manufactur/i,
  },
  handicraft: {
    name: x('Handicrafts', 'હસ્તકલા', 'हस्तशिल्प'),
    desc: x('Pottery, stone, brass and wooden craft.', 'માટીકામ, પથ્થર, પિત્તળ અને લાકડાની કલા.', 'मिट्टी, पत्थर, पीतल और लकड़ी की कला।'),
    customers: [
      x('Gift shops and tourists', 'ગિફ્ટ શોપ અને પ્રવાસીઓ', 'गिफ्ट शॉप और पर्यटक'),
      x('Decorators and craft emporiums', 'ડેકોરેટર અને હસ્તકલા એમ્પોરિયમ', 'डेकोरेटर और हस्तकला एम्पोरियम'),
    ],
    channels: [
      x('State fairs and exhibitions', 'રાજ્યના મેળા અને પ્રદર્શન', 'राज्य के मेले और प्रदर्शनियां'),
      x('Online craft marketplaces', 'ઓનલાઇન હસ્તકલા બજાર', 'ऑनलाइन हस्तकला बाजार'),
    ],
    niches: [
      x('Custom gifts for weddings and companies', 'લગ્ન અને કંપનીઓ માટે ખાસ ભેટ', 'शादियों और कंपनियों के लिए खास उपहार'),
      x('Daily-use items in traditional designs', 'પરંપરાગત ડિઝાઇનમાં રોજિંદી વસ્તુઓ', 'पारंपरिक डिजाइन में रोजमर्रा की चीजें'),
    ],
    supply: [
      x('Clay, stone, brass or wood quality varies', 'માટી, પથ્થર, પિત્તળ કે લાકડાની ગુણવત્તા બદલાય', 'मिट्टी, पत्थर, पीतल या लकड़ी की गुणवत्ता बदलती है'),
      x('Breakage during transport', 'પરિવહનમાં તૂટફૂટ', 'परिवहन में टूट-फूट'),
    ],
    seasonal: [
      x('Sales depend on tourist months, fairs and festivals', 'વેચાણ પ્રવાસન, મેળા અને તહેવારો પર આધારિત', 'बिक्री पर्यटन, मेलों और त्योहारों पर निर्भर'),
    ],
    operational: [
      x('Skilled artisans take time to train', 'કુશળ કારીગર તૈયાર થતાં સમય લાગે', 'कुशल कारीगर तैयार होने में समय लगता है'),
    ],
    singleBuyer: x('One middleman buying everything keeps most of the profit', 'બધું ખરીદતો એક વચેટિયો મોટો નફો રાખે', 'सब कुछ खरीदने वाला एक बिचौलिया ज्यादातर मुनाफा रखता है'),
    rivals: x('Machine-made copies and other artisan families', 'મશીનથી બનેલી નકલ અને અન્ય કારીગર પરિવારો', 'मशीन से बनी नकल और अन्य कारीगर परिवार'),
    edge: x('Show the maker’s story and get an artisan card or GI tag where possible', 'કારીગરની વાત જણાવો અને શક્ય હોય ત્યાં કારીગર કાર્ડ કે GI ટેગ મેળવો', 'कारीगर की कहानी बताएं और जहां संभव हो कारीगर कार्ड या GI टैग लें'),
    price: { low: 150, high: 6500, kind: 'inr', unit: x('per craft item', 'પ્રતિ હસ્તકલા નંગ', 'प्रति हस्तशिल्प नग') },
    clusterPattern: /handicraft|craft|agate|brass|wooden|bamboo|toys/i,
  },
  other: {
    name: x('Other business', 'અન્ય વ્યવસાય', 'अन्य व्यवसाय'),
    desc: x('Any other product or service. Type its name.', 'અન્ય કોઈ ઉત્પાદન કે સેવા. તેનું નામ લખો.', 'कोई अन्य उत्पाद या सेवा। उसका नाम लिखें।'),
    customers: [
      x('Village households and farmers', 'ગામના પરિવારો અને ખેડૂતો', 'गांव के परिवार और किसान'),
      x('Small shops and businesses nearby', 'નજીકની નાની દુકાનો અને વ્યવસાયો', 'पास की छोटी दुकानें और व्यवसाय'),
    ],
    channels: [
      x('Village shop or workshop', 'ગામમાં દુકાન કે વર્કશોપ', 'गांव में दुकान या वर्कशॉप'),
      x('Mobile service to nearby villages', 'નજીકના ગામોમાં ફરતી સેવા', 'पास के गांवों में चलती सेवा'),
    ],
    niches: [
      x('A service people now travel to the taluka town for', 'જે સેવા માટે લોકોને તાલુકા મથકે જવું પડે છે', 'जिस सेवा के लिए लोगों को तालुका शहर जाना पड़ता है'),
    ],
    supply: [
      x('Materials or spare parts may come only from the city', 'માલ કે સ્પેરપાર્ટ માત્ર શહેરમાંથી મળે', 'माल या पुर्जे केवल शहर से मिल सकते हैं'),
    ],
    seasonal: [
      x('Village spending rises and falls with harvest income', 'ગામનો ખર્ચ પાકની આવક પ્રમાણે વધે-ઘટે', 'गांव का खर्च फसल की आय के साथ बढ़ता-घटता है'),
    ],
    operational: [
      x('Customers may take time to accept a new service', 'નવી સેવા સ્વીકારતાં ગ્રાહકોને સમય લાગે', 'नई सेवा अपनाने में ग्राहकों को समय लगता है'),
    ],
    singleBuyer: x('Depending on one large customer or supplier is risky', 'એક મોટા ગ્રાહક કે સપ્લાયર પર આધાર રાખવો જોખમી', 'एक बड़े ग्राहक या सप्लायर पर निर्भर रहना जोखिम भरा है'),
    rivals: x('Similar providers in the taluka town', 'તાલુકા મથકના સમાન સેવા આપનારા', 'तालुका शहर के समान सेवा देने वाले'),
    edge: x('Be nearer, faster and clear about prices', 'નજીક, ઝડપી અને ભાવમાં સ્પષ્ટ રહો', 'पास रहें, तेज रहें और दाम साफ बताएं'),
    price: null,
    clusterPattern: /(?!)/,
  },
};
