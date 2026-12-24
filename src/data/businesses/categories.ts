import { BusinessCategoryKey, BusinessProfile } from '../../types/index.js';

export const BUSINESS_PROFILES: Record<BusinessCategoryKey, BusinessProfile> = {
  dairy: {
    id: 'dairy',
    label: 'Dairy Farming & Milk Processing',
    labelGu: 'ડેરી ફાર્મિંગ અને દૂધ પ્રક્રિયા',
    labelHi: 'डेयरी फार्मिंग एवं दुग्ध प्रसंस्करण',
    description: 'High-yield milch animal rearing (Gir/Jaffarabadi buffaloes, HF/Kankrej cows), automated milking, bulk milk chilling unit, and direct supply to village dairy cooperative societies (DCS / AMUL / SUMUL / DUDHSAGAR).',
    typicalCapexRatio: 0.75, // 75% Cattle purchase & shed, 25% feed & working capital
    typicalBreakevenMonths: 14,
    typicalGrossMarginPercent: '22% - 35%',
    requiredEquipments: [
      'Quality milch cows/buffaloes (Gir/Crossbred/Jaffarabadi)',
      'Ventilated pucca dairy shed with waterers & chaff cutter',
      'Stainless steel milk cans & fat testing digital meter',
      'Solar-powered or grid milking machine (for 5+ animals)',
      'Silage storage pit & fodder chopping unit',
    ],
    rawMaterialSource: 'Green fodder (Lucerne/Maize), dry fodder, cattle feed concentrates (Amul Dan / Sumul Dan), veterinary medicines.',
    targetCustomerSegments: [
      'Village Dairy Cooperative Society (DCS) with assured bi-weekly payments',
      'Local tea stalls, sweet makers (Halwais), and rural households',
      'Private dairy collection centers & ghee / paneer micro-processors',
    ],
    distributionChannels: [
      'Direct morning/evening pour at village cooperative milk chilling center',
      'Direct doorstep local consumer delivery in nearby town',
      'Value-added direct sales: Fresh Desi Cow Ghee, Paneer, Curd',
    ],
    commonRisks: [
      'Seasonal dry periods and lactation cycles in milch animals',
      'Fodder price inflation during summer months',
      'Bovine diseases (Mastitis, FMD, Lumpy Skin) requiring strict vaccination',
      'Cold chain failure if grid power is interrupted without backup',
    ],
    licensesAndCompliance: [
      'Village DCS Membership / Passbook',
      'Animal Health & Tagging (INAPH Pashu Aadhaar)',
      'Basic FSSAI registration (if processing ghee/paneer locally)',
    ],
    marketPricingGuide: {
      unit: 'Per Liter (Buffalo/Cow based on Fat & SNF)',
      suggestedRange: '₹38 - ₹68 per liter (Ghee @ ₹650 - ₹1200/kg)',
      notes: 'Fat content rate calculation guarantees minimum benchmark floor through GCMMF cooperative pricing grid.',
    },
  },
  retail: {
    id: 'retail',
    label: 'Rural Kirana / Provision & FMCG Retail',
    labelGu: 'ગ્રામીણ કિરાણા / પ્રોવિઝન અને દૈનિક જરૂરિયાતોની દુકાન',
    labelHi: 'ग्रामीण किराना / जनरल स्टोर एवं दैनिक उपभोक्ता वस्तुएं',
    description: 'Modernized rural grocery, FMCG, packaged spices, daily household essentials, mobile recharge, and agricultural daily requisites with digital payments.',
    typicalCapexRatio: 0.40, // 40% Shelving, POS, cooling, 60% working capital inventory
    typicalBreakevenMonths: 8,
    typicalGrossMarginPercent: '12% - 20%',
    requiredEquipments: [
      'Commercial display racks, glass counters & lockable storage',
      'Digital electronic weighing scale (stamped)',
      'Commercial deep freezer / visi-cooler for cold drinks & dairy',
      'UPI Soundbox & basic barcode inventory POS terminal',
      'Inverter battery backup for continuous lighting',
    ],
    rawMaterialSource: 'Wholesale APMC mandis (Nadiad, Unjha, Rajkot, Ahmedabad) & FMCG brand distributors at Taluka headquarter.',
    targetCustomerSegments: [
      'Local village households and farm workers',
      'School children, village youth, and daily wage commuters',
      'Small catering groups for weddings and religious festivals',
    ],
    distributionChannels: [
      'Physical village square shopfront (Chora / Gram Panchayat road)',
      'WhatsApp order booking with home delivery for elderly residents',
      'Specialized weekly festival & seasonal agricultural hampers',
    ],
    commonRisks: [
      'Uncollected local informal credit (Udhaar) impacting cash flow',
      'Inventory expiry and rat/rodent damage on food grains',
      'Competition from nearby taluka superstores and discount chains',
    ],
    licensesAndCompliance: [
      'Shop & Establishment Act (Gumastadhara) from Gram Panchayat / Nagar Palika',
      'FSSAI Basic Food License',
      'GST Registration (if turnover exceeds ₹40 Lakhs)',
    ],
    marketPricingGuide: {
      unit: 'Standard Retail Markup on MRP / Wholesale',
      suggestedRange: '8% to 22% average gross margin across categories',
      notes: 'Higher margin (20-30%) on loose grains, spices, and pooja items; lower margin (6-12%) on branded FMCG & edible oils.',
    },
  },
  textile: {
    id: 'textile',
    label: 'Textile Weaving, Dyeing & Bandhani Works',
    labelGu: 'ટેક્સટાઇલ વણાટકામ, બાંધણી અને કાપડ પ્રક્રિયા',
    labelHi: 'टेक्सटाइल बुनाई, बांधनी एवं कपड़ा प्रसंस्करण',
    description: 'Semi-automatic powerloom weaving, traditional Gujarati Bandhani (tie-and-dye), Patola motifs, block printing, and raw fabric processing unit.',
    typicalCapexRatio: 0.65, // 65% Looms, dyeing vats, drying racks; 35% yarns/dyes
    typicalBreakevenMonths: 16,
    typicalGrossMarginPercent: '25% - 40%',
    requiredEquipments: [
      'Semi-automatic weaving looms or handloom frames',
      'Fabric dyeing stainless steel vats & chemical mixing drums',
      'Block printing tables with padded felt surfaces',
      'Thread warping machine & bobbin winders',
      'Steam pressing iron and fabric inspection rolling stand',
    ],
    rawMaterialSource: 'Surat yarn markets, Ahmedabad textile mills, natural and synthetic azo-free dyes from Vadodara / Ankleshwar clusters.',
    targetCustomerSegments: [
      'Textile wholesalers in Surat, Ahmedabad, and Jetpur',
      'Boutique ethnic garment designers across urban Gujarat & Mumbai',
      'Direct village festive buyers (Navratri chaniya choli, wedding turbans, sarees)',
    ],
    distributionChannels: [
      'Direct B2B supply to urban textile merchants on job-work contracts',
      'E-commerce platforms (ONDC, Amazon Karigar, Meesho)',
      'Local weekly haats and regional handicraft exhibitions (Garvi Gurjari)',
    ],
    commonRisks: [
      'Yarn and chemical price volatility',
      'Water availability and eco-effluent discharge regulations',
      'Design piracy and shifting fashion trends between seasons',
    ],
    licensesAndCompliance: [
      'Udyam Aadhaar (MSME) Registration',
      'Pollution Control Board (GPCB) No-Objection for dyeing effluents',
      'Weavers Artisan Card (Pehchan ID) under Ministry of Textiles',
    ],
    marketPricingGuide: {
      unit: 'Per Piece / Per Meter',
      suggestedRange: '₹350 - ₹4,500 per crafted article (depending on silk/cotton & intricacy)',
      notes: 'Handcrafted authentic Bandhani and block prints command 50%+ premiums during Navratri and wedding seasons.',
    },
  },
  tailoring: {
    id: 'tailoring',
    label: 'Boutique Tailoring, Embroidery & Readymade Stitching',
    labelGu: 'દરજીકામ, ભરતકામ અને રેડીમેડ કપડાં સિલાઈ વર્કશોપ',
    labelHi: 'सिलाई, कढ़ाई एवं रेडीमेड गारमेंट सिलाई वर्कशॉप',
    description: 'Custom tailored ethnic wear (Kurta, Chaniya Choli, Blouse, Safari suits), school uniforms, institutional bulk stitching, and computerized embroidery services.',
    typicalCapexRatio: 0.50, // 50% High-speed sewing machines, interlock, embroidery; 50% fabrics & accessories
    typicalBreakevenMonths: 6,
    typicalGrossMarginPercent: '35% - 55%',
    requiredEquipments: [
      'High-speed industrial direct-drive sewing machines (Juki/Jack type)',
      'Overlock / 5-thread interlock machine',
      'Single-head / multi-needle computerized embroidery machine',
      'Large cutting table with electric fabric rotary cutter',
      'Heavy industrial steam iron & dummy mannequins',
    ],
    rawMaterialSource: 'Local fabric wholesale distributors, buttons, zippers, canvas, zari/lace threads from Surat and Ahmedabad markets.',
    targetCustomerSegments: [
      'Local women and men seeking custom fit festive & daily garments',
      'Nearby rural schools and colleges for uniform contracts',
      'Garment manufacturers seeking subcontracted cut-make-trim (CMT) labor',
    ],
    distributionChannels: [
      'Village main street workshop with fitting trial room',
      'Bulk uniform supply contracts with private rural educational trusts',
      'Instagram/WhatsApp catalog for NRI wedding wear orders',
    ],
    commonRisks: [
      'Acute seasonality: heavy peak before Diwali/Navratri, lean summer monsoon',
      'Shortage of skilled stitching helpers during peak agricultural harvest',
      'Electricity cuts needing uninterrupted battery backup',
    ],
    licensesAndCompliance: [
      'Gram Panchayat Trade License / Gumasta',
      'Udyam Registration for micro-enterprise subsidies',
    ],
    marketPricingGuide: {
      unit: 'Per Garment Stitching Charge',
      suggestedRange: '₹250 - ₹1,800 per customized piece / ₹250-₹450 per school uniform set',
      notes: 'Embroidery and designer blouses yield highest margin per operator hour.',
    },
  },
  food_processing: {
    id: 'food_processing',
    label: 'Agro & Food Processing (Namkeen, Spices, Pulses, Pickles)',
    labelGu: 'કૃષિ અને ખાદ્ય પ્રક્રિયા (નમકીન, મસાલા, કઠોળ, અથાણાં)',
    labelHi: 'कृषि एवं खाद्य प्रसंस्करण (नमकीन, मसाले, दाल मिल, अचार)',
    description: 'Processing local agro-produce into packaged foods: spice pulverizing (Chilli/Coriander/Turmeric), snack frying (Gathiya, Chevdo, Sev), pulse dehulling (Tuver Dal), and fruit pulp/pickle making.',
    typicalCapexRatio: 0.60, // 60% Pulverizer, fryer, nitrogen packing; 40% raw commodities & oil
    typicalBreakevenMonths: 10,
    typicalGrossMarginPercent: '25% - 38%',
    requiredEquipments: [
      'Commercial stainless steel spice pulverizer / hammer mill (10-25 HP)',
      'Continuous batch deep fryer with temperature gauge & oil filter',
      'Automatic nitrogen flush band sealer & pouch packaging machine',
      'Stainless steel sorting, de-stoning & washing tables',
      'Moisture testing meter & digital kitchen scales',
    ],
    rawMaterialSource: 'Direct procurement from local farmers and APMC Mandis (Gondal Chilli, Unjha Cumin, Kheda Besan & Oil).',
    targetCustomerSegments: [
      'Local rural kirana shops and tea stalls across 15-20 neighbouring villages',
      'Weekly farmers markets (APMC Haats) and Highway Dhabas',
      'Urban Gujarati diaspora & retail brand private-label contracts',
    ],
    distributionChannels: [
      'Own branded 100g, 250g, 500g packaged pouches via local retail distributor route (van/auto)',
      'Bulk 15kg/25kg bags to restaurants, catering caterers, and canteens',
      'Direct factory gate retail counter for highway travellers',
    ],
    commonRisks: [
      'Commodity price swings in edible oil, raw spices, and pulses',
      'Strict quality shelf-life management (rancidity prevention in fried items)',
      'Moisture contamination during monsoon season',
    ],
    licensesAndCompliance: [
      'FSSAI State / Central Food License (Mandatory before sale)',
      'Legal Metrology (Packaged Commodities Rules) certification',
      'Gram Panchayat NOC & Fire Safety equipment',
    ],
    marketPricingGuide: {
      unit: 'Per Kg / 200g Pouch',
      suggestedRange: 'Namkeen @ ₹160 - ₹280/kg; Ground Spices @ ₹240 - ₹650/kg',
      notes: 'Packaged snack ₹5 and ₹10 SKU pouches drive fast inventory rotation in rural retail.',
    },
  },
  small_manufacturing: {
    id: 'small_manufacturing',
    label: 'Light Manufacturing & Agro-Equipment Fabrication',
    labelGu: 'લઘુ ઉદ્યોગ અને કૃષિ સાધનો ફેબ્રિકેશન વર્કશોપ',
    labelHi: 'लघु विनिर्माण एवं कृषि उपकरण निर्माण वर्कशॉप',
    description: 'Fabrication of agricultural implements (trolleys, ploughs, cultivator blades, cattle sheds), cement precast bricks/poles, and corrugated packaging boxes.',
    typicalCapexRatio: 0.70, // 70% Welding machines, lathes, cutting torches; 30% iron steel angles & raw stock
    typicalBreakevenMonths: 15,
    typicalGrossMarginPercent: '20% - 32%',
    requiredEquipments: [
      'Heavy-duty MIG / TIG / Arc welding machines & gas cutting kit',
      'Hydraulic sheet shearing and bending press machine',
      'Precision metal lathe, radial drill machine & angle grinders',
      'Overhead hoist / chain pulley system for heavy framework assembly',
      'Spray painting booth with air compressor',
    ],
    rawMaterialSource: 'Steel pipes, MS sheets, angle iron from Rajkot / Ahmedabad steel stockists; hardware bolts and welding consumables.',
    targetCustomerSegments: [
      'Local farmers needing tractor attachments, trolley repairs, and custom sheds',
      'Rural infrastructure contractors and gram panchayat civil works',
      'Nearby small factories needing custom structural frames and racks',
    ],
    distributionChannels: [
      'Direct order-to-make workshop located along main taluka highway',
      'Partnership with tractor and agricultural implement dealerships',
      'Panchayat tender supplies for village dustbins, tree guards, and water tanker trolleys',
    ],
    commonRisks: [
      'Steel price volatility impacting fixed-price quotation margins',
      'Power supply stability for 3-phase heavy motor welding',
      'Safety hazards requiring strict PPE and trained welders',
    ],
    licensesAndCompliance: [
      'Factory / Trade License from District Industry Centre (DIC)',
      'Electricity Board 3-Phase Industrial Power Connection Sanction',
      'Udyam MSME Registration',
    ],
    marketPricingGuide: {
      unit: 'Per Fabricated Unit / Per Kg Finished Steel',
      suggestedRange: '₹120 - ₹185 per kg finished steel structure / Custom implements ₹15,000 - ₹2,50,000',
      notes: 'Customization speed and on-field repair services generate high customer loyalty among local farmers.',
    },
  },
  handicraft: {
    id: 'handicraft',
    label: 'Traditional Handicrafts, Pottery & Brass/Clay Art',
    labelGu: 'પરંપરાગત હસ્તકલા, માટીકામ અને પિત્તળ શિલ્પકલા',
    labelHi: 'पारंपरिक हस्तशिल्प, मृदाशिल्प एवं पीतल कलाकृति',
    description: 'Authentic Gujarati artisan products: Terracotta pottery, Akik stone polishing (Khambhat), Brass bell metal craft (Sihor/Jasdan), and wooden lacquered toys.',
    typicalCapexRatio: 0.45,
    typicalBreakevenMonths: 11,
    typicalGrossMarginPercent: '40% - 60%',
    requiredEquipments: [
      'Electric motorized pottery wheel & temperature-controlled kiln / furnace',
      'Stone lapidary polishing drums, diamond cutting wheels',
      'Wood turning lathe, carving chisels & polishing buffers',
      'Protective eye goggles, dust suction vents & artisan workbench',
    ],
    rawMaterialSource: 'Local clay beds, river stones, agate pebbles, brass scrap, natural gums, and lac pigments.',
    targetCustomerSegments: [
      'Tourism gift shops in Gandhinagar, Statue of Unity, Vadodara, and Ahmedabad',
      'Architects and interior decorators seeking traditional rustic Gujarati decor',
      'Export aggregators and national handicraft emporiums (Tribes India, Dastkar)',
    ],
    distributionChannels: [
      'Artisan cluster cooperative marketing counters',
      'Direct online craft marketplaces (Etsy, ONDC, Craftsvilla)',
      'State-sponsored fairs (Rann Utsav, Tarnetar Fair, Shilpgram)',
    ],
    commonRisks: [
      'Fragility and breakage risk during packaging and shipping',
      'Low awareness of market value leading to middleman exploitation',
      'Competition from cheap plastic and mass-produced machine replicas',
    ],
    licensesAndCompliance: [
      'Artisan Identity Card (Ministry of Textiles - DC Handicrafts)',
      'Craft Mark / GI Tag Certification (where applicable)',
      'Udyam Registration',
    ],
    marketPricingGuide: {
      unit: 'Per Craft Item',
      suggestedRange: '₹150 to ₹6,500 per artisan piece',
      notes: 'Certified handcrafted pieces with GI tags achieve significantly higher export and luxury gift market realization.',
    },
  },
  other: {
    id: 'other',
    label: 'Other Rural Micro-Enterprise / Service',
    labelGu: 'અન્ય ગ્રામીણ લઘુ વ્યવસાય / સેવા ક્ષેત્ર',
    labelHi: 'अन्य ग्रामीण सूक्ष्म उद्यम / सेवा क्षेत्र',
    description: 'Custom customized micro-business (e.g., solar pump service station, mobile repair & electronics hub, modern agro-clinic, or logistics transport).',
    typicalCapexRatio: 0.55,
    typicalBreakevenMonths: 12,
    typicalGrossMarginPercent: '20% - 35%',
    requiredEquipments: [
      'Core specialized diagnostic and operating equipment',
      'Toolkits, measurement gauges & secure storage lockers',
      'Point of Sale billing system and digital inventory tracking',
      'Customer reception desk and basic workshop setup',
    ],
    rawMaterialSource: 'Sourced from nearest district trade center and regional authorized distributors.',
    targetCustomerSegments: [
      'Local farming households, small businesses, and village commuters',
    ],
    distributionChannels: [
      'Local village storefront or mobile service van covering nearby panchayats',
    ],
    commonRisks: [
      'Customer adoption curve for newer service models',
      'Cash-flow timing aligned with local crop harvest cycles',
    ],
    licensesAndCompliance: [
      'Gram Panchayat Trade Permission',
      'Udyam Registration',
    ],
    marketPricingGuide: {
      unit: 'Per Service Job / Product',
      suggestedRange: 'Calculated dynamically based on cost plus 25% target margin',
      notes: 'Preliminary feasibility depends on local village catchment population and spending capacity.',
    },
  },
};

export const BUSINESS_CATEGORIES = (
  Object.keys(BUSINESS_PROFILES) as BusinessCategoryKey[]
).map((key) => ({
  key,
  id: BUSINESS_PROFILES[key].id,
  label: BUSINESS_PROFILES[key].label,
  labelGu: BUSINESS_PROFILES[key].labelGu,
  labelHi: BUSINESS_PROFILES[key].labelHi,
  description: BUSINESS_PROFILES[key].description,
}));
