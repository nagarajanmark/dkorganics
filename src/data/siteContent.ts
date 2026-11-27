/**
 * Set to `true` to display the Coming Soon landing page at `/`.
 * Flip to `false` when the full website is finished and ready to launch.
 * While `true`, the full work-in-progress site remains accessible at `/preview`.
 */
export const SITE_COMING_SOON = false;

export type ProductId = "neem-cake-powder" | "neem-oil";

export interface ProductBenefitDetail {
  title: string;
  tamilTitle: string;
  description: string;
}

export interface ProductSpecificationItem {
  label: string;
  value: string;
}

export interface ProductFaqItem {
  question: string;
  answer: string;
}

export interface ProductPhotoItem {
  src: string;
  alt: string;
  caption: string;
}

export interface ProductSpec {
  id: ProductId;
  label: string;
  tamilLabel: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  description: string;
  tamilDescription: string;
  intendedUse: string;
  tamilIntendedUse: string;
  highlights: string[];
  specifications: ProductSpecificationItem[];
  detailedBenefits: ProductBenefitDetail[];
  suitableCrops: string[];
  packSizes: string[];
  storageAndSafety: string[];
  photos: ProductPhotoItem[];
  faqs: ProductFaqItem[];
  image: string;
  imageAlt: string;
  aspectLabel: string;
}

export interface UsageDosageItem {
  crop: string;
  tamilCrop: string;
  dosage: string;
  method: string;
}

export interface ProductUsageGuide {
  productId: ProductId;
  title: string;
  tamilTitle: string;
  summary: string;
  items: UsageDosageItem[];
}

export interface FarmerReview {
  id: string;
  name: string;
  village: string;
  crop: string;
  productUsed: string;
  applicationDetails: string;
  quote: string;
  photoSrc?: string;
  photoAlt?: string;
}

export interface BenefitCard {
  index: string;
  title: string;
  caption: string;
  image: string;
  imageAlt: string;
}

export interface ProcessStage {
  number: string;
  title: string;
  orbitTitle: string;
  orbitSubtitle: string;
  eyebrow: string;
  caption: string;
  detailHeading: string;
  detailSubheading: string;
  highlights: string[];
  accent: string;
  image: string;
  imageAlt: string;
}

export const HERO_SLIDES = [
  {
    src: "/images/stage-01-neem-leaves.jpg",
    alt: "Sunlit Azadirachta indica neem tree branches with fresh leaves and ripe golden neem seeds in morning light",
    label: "Pure Neem Botanicals",
  },
  {
    src: "/images/hero-organic-rows.jpg",
    alt: "Lush emerald green organic agricultural crop rows thriving in dark fertile soil",
    label: "Sustainable Cultivation",
  },
];

export const PRODUCT_LINEUP: ProductSpec[] = [
  {
    id: "neem-cake-powder",
    label: "Neem Cake Powder / வேப்பம் புண்ணாக்கு",
    tamilLabel: "வேப்பம் புண்ணாக்கு",
    eyebrow: "Signature Botanical Input",
    title: "Neem Cake Powder / வேப்பம் புண்ணாக்கு",
    subtitle: "Cold-pressed natural neem kernel cake & finely milled powder",
    description:
      "A neem-based agricultural input for soil application. View product details, recommended use, packaging options and ordering information.",
    tamilDescription:
      "மண்ணில் இடுவதற்கான வேப்பம் சார்ந்த வேளாண் இடுபொருள். தயாரிப்பு விவரங்கள், பரிந்துரைக்கப்பட்ட பயன்பாடு, பேக்கிங் அளவுகள் மற்றும் ஆர்டர் விவரங்களைப் பார்க்கவும்.",
    intendedUse:
      "Designed for basal soil conditioning, root-zone nourishment, and organic matter enrichment during land preparation or crop top-dressing.",
    tamilIntendedUse:
      "நிலம் தயாரிக்கும் போதும் பயிர்களின் வேர் மண்டலத்திலும் மண் வளத்தை மேம்படுத்தவும் இயற்கை ஊட்டச்சத்து அளிக்கவும் பயன்படுத்தப்படுகிறது.",
    highlights: [
      "100% Pure Neem Cake Powder",
      "Natural Soil Care",
      "Sustainable Agriculture",
    ],
    specifications: [
      { label: "Botanical Source", value: "Azadirachta indica (Neem Kernels)" },
      { label: "Extraction Method", value: "Cold-Pressed Mechanical Expeller" },
      { label: "Form & Texture", value: "Finely Milled Dry Powder" },
      { label: "Additives / Solvents", value: "None (100% Natural Origin)" },
      { label: "Shelf Life", value: "12–24 Months (when stored cool & dry)" },
      { label: "Packed & Marketed By", value: "DK Organic Agro Mills, Vanamadevi (Batch-wise)" },
    ],
    detailedBenefits: [
      {
        title: "Enriches Soil Organic Matter",
        tamilTitle: "மண் வளத்தை மேம்படுத்துகிறது",
        description:
          "Improves soil structure, water-holding capacity, and aeration while feeding beneficial soil microbes around the root zone.",
      },
      {
        title: "Slow-Release Natural Nutrition",
        tamilTitle: "மெதுவாக வெளிப்படும் இயற்கை சத்து",
        description:
          "Releases organic nitrogen and trace botanical nutrients gradually, reducing nutrient leaching and supporting steady crop growth.",
      },
      {
        title: "Root-Zone Protection",
        tamilTitle: "வேர் மண்டல பாதுகாப்பு",
        description:
          "Naturally deters soil-borne root pests and nematodes without leaving harsh synthetic residues in the field.",
      },
      {
        title: "Compatible With All Crops",
        tamilTitle: "அனைத்து பயிர்களுக்கும் ஏற்றது",
        description:
          "Ideal for paddy, vegetables, banana, coconut, sugarcane, pulses, and orchard plantations across all soil types.",
      },
    ],
    suitableCrops: [
      "Paddy & Cereals (நெல் & தானியங்கள்)",
      "Vegetables & Greens (காய்கறிகள் & கீரைகள்)",
      "Banana & Coconut (வாழை & தென்னை)",
      "Groundnut & Pulses (நிலக்கடலை & பயறு வகைகள்)",
      "Sugarcane & Cotton (கரும்பு & பருத்தி)",
      "Fruit Orchards & Nurseries (பழத்தோட்டம் & நாற்றங்கால்)",
    ],
    packSizes: [
      "5 kg Farm Pack",
      "25 kg Woven Bag",
      "50 kg Bulk Agricultural Sack",
      "Custom Wholesale / Bulk Orders",
    ],
    storageAndSafety: [
      "Store in a cool, dry, and well-ventilated place away from direct moisture and rain.",
      "Keep bags sealed tightly after partial use to preserve natural freshness.",
      "For agricultural soil use only; keep out of reach of children and pets.",
      "Wash hands thoroughly with soap and water after handling or field application.",
    ],
    photos: [
      {
        src: "/images/real/dk-organic-neem-cake-sample-packs-label.jpg",
        alt: "DK Organic Agro Mills Neem Cake Powder pouches with printed Tamil product label and raw texture",
        caption: "Real Product Pack & Tamil Label (வேப்பம் புண்ணாக்கு)",
      },
      {
        src: "/images/real/dk-organic-neem-cake-bags-storage.jpg",
        alt: "Stacked white woven bags and sacks of Neem Cake Powder inside DK Organic Agro Mills Vanamadevi",
        caption: "Packed Bulk Sacks Ready for Dispatch",
      },
      {
        src: "/images/real/dk-organic-milling-and-expeller-unit.jpg",
        alt: "Cold-press expeller and milling unit at DK Organic Agro Mills, Vanamadevi, Cuddalore",
        caption: "In-House Cold-Press & Milling Unit",
      },
    ],
    faqs: [
      {
        question: "When is the best time to apply Neem Cake Powder?",
        answer:
          "Apply during final land preparation before sowing or transplanting, or mix into the root zone during early crop growth stages.",
      },
      {
        question: "Can Neem Cake Powder be mixed with farmyard manure or compost?",
        answer:
          "Yes. Blending it with well-decomposed farmyard manure or vermicompost helps distribute it evenly across the soil.",
      },
      {
        question: "Are bulk quantities available for farms and agri-dealers?",
        answer:
          "Yes, we supply 25 kg and 50 kg sacks as well as bulk wholesale orders directly from our Vanamadevi, Cuddalore facility.",
      },
    ],
    image: "/images/product-neem-cake-pack.jpg",
    imageAlt:
      "DK ORGANICS Neem Cake Powder வேப்பம் புண்ணாக்கு eco-luxury matte forest green pouch beside a bowl of natural neem cake powder and fresh neem leaves",
    aspectLabel: "Finely Milled Neem Cake Powder",
  },
  {
    id: "neem-oil",
    label: "Neem Oil / வேப்ப எண்ணெய்",
    tamilLabel: "வேப்ப எண்ணெய்",
    eyebrow: "Cold-Pressed Botanical Extract",
    title: "Neem Oil / வேப்ப எண்ணெய்",
    subtitle: "Unrefined, cold-pressed neem kernel oil for foliar & crop protection",
    description:
      "Neem-based botanical oil for appropriate agricultural applications. Follow the product label and crop-specific guidance for dilution and application.",
    tamilDescription:
      "பொருத்தமான வேளாண் பயன்பாடுகளுக்கான வேப்பம் சார்ந்த தாவர எண்ணெய். கலக்கும் அளவு மற்றும் தெளிக்கும் முறைக்கு தயாரிப்பு லேபிள் மற்றும் பயிர் சார்ந்த வழிகாட்டுதலைப் பின்பற்றவும்.",
    intendedUse:
      "Intended for diluted foliar spraying and botanical crop care. Always follow the product label and crop-specific guidance for dilution ratios and spray intervals.",
    tamilIntendedUse:
      "பரிந்துரைக்கப்பட்ட அளவில் நீரில் கலந்து இலை வழி தெளிப்பதற்கும் பயிர் பாதுகாப்பிற்கும் பயன்படுத்தப்படுகிறது. தயாரிப்பு லேபிள் வழிகாட்டுதலைப் பின்பற்றவும்.",
    highlights: [
      "100% Cold-Pressed Neem Oil",
      "Natural Foliar Protection",
      "Solvent-Free Extraction",
    ],
    specifications: [
      { label: "Botanical Source", value: "Azadirachta indica (Neem Kernels)" },
      { label: "Extraction Method", value: "Unrefined Cold-Press Expeller" },
      { label: "Form", value: "Pure Botanical Agricultural Oil" },
      { label: "Dilution Note", value: "Emulsify in water per label guidance" },
      { label: "Shelf Life", value: "12–24 Months (sealed, away from sunlight)" },
      { label: "Packed & Marketed By", value: "DK Organic Agro Mills, Vanamadevi (Batch-wise)" },
    ],
    detailedBenefits: [
      {
        title: "Broad-Spectrum Foliar Care",
        tamilTitle: "இலை வழி இயற்கை பாதுகாப்பு",
        description:
          "Supports natural crop protection across leaves and tender shoots when diluted and sprayed as recommended.",
      },
      {
        title: "Cold-Pressed Botanical Potency",
        tamilTitle: "குளிர் அழுத்தத்தில் பிழிந்த தூய்மை",
        description:
          "Mechanical cold extraction preserves natural botanical compounds without chemical solvents or heat degradation.",
      },
      {
        title: "Supports Healthy Leaf Vigor",
        tamilTitle: "ஆரோக்கியமான இலை வளர்ச்சி",
        description:
          "Keeps foliage clean and resilient through vegetative and pre-flowering crop stages.",
      },
      {
        title: "Eco-Friendly & Biodegradable",
        tamilTitle: "சுற்றுச்சூழலுக்கு உகந்தது",
        description:
          "Breaks down naturally in sunlight and soil, fitting smoothly into sustainable and organic farming practices.",
      },
    ],
    suitableCrops: [
      "Vegetables (Brinjal, Okra, Tomato, Chilli)",
      "Pulses & Oilseeds (பயறு & எண்ணெய் வித்துக்கள்)",
      "Paddy & Millets (நெல் & சிறுதானியங்கள்)",
      "Fruit Orchards & Banana (பழத்தோட்டம் & வாழை)",
      "Cotton & Cash Crops (பருத்தி & பணப்பயிர்கள்)",
      "Home Gardens & Nurseries (வீட்டுத் தோட்டம்)",
    ],
    packSizes: [
      "500 ml Bottle",
      "1 Litre Bottle",
      "5 Litre Can",
      "20 Litre / Bulk Farm Drums",
    ],
    storageAndSafety: [
      "Store in tightly closed containers in a cool, shaded place away from direct sunlight and heat.",
      "Always follow the product label and crop-specific guidance for dilution before spraying.",
      "Spray during early morning or late evening; avoid spraying under harsh midday sun.",
      "Test on a small patch of sensitive crops first and keep out of reach of children and pets.",
    ],
    photos: [
      {
        src: "/images/real/cold-press-neem-oil-expeller-machine.jpg",
        alt: "Mechanical cold-press oil expeller extracting neem oil and neem cake at DK Organic Agro Mills",
        caption: "Cold-Press Expeller Extraction Unit",
      },
      {
        src: "/images/real/neem-seeds-sun-drying-vanamadevi-mill.jpg",
        alt: "Raw neem seeds sun-drying outside DK Organic Agro Mills in Vanamadevi, Cuddalore",
        caption: "Sun-Drying Raw Neem Seeds at Vanamadevi",
      },
      {
        src: "/images/real/dk-organic-agro-mills-vanamadevi-facility.jpg",
        alt: "DK Organic Agro Mills storefront and signboard in Vanamadevi, Cuddalore",
        caption: "DK Organic Agro Mills, Vanamadevi",
      },
    ],
    faqs: [
      {
        question: "How should Neem Oil be diluted before spraying?",
        answer:
          "Follow the product label and crop-specific guidance. Typically, neem oil is emulsified thoroughly in clean water (often 3–5 ml per litre) before spraying.",
      },
      {
        question: "What is the best time of day to spray Neem Oil?",
        answer:
          "Early morning or late afternoon/evening is ideal so the spray dries gently without harsh midday heat.",
      },
      {
        question: "Can I order bulk cans for larger acreage?",
        answer:
          "Yes, we offer 1 L, 5 L, and bulk farm quantities. Contact us on WhatsApp or via the inquiry form for pricing and dispatch.",
      },
    ],
    image: "/images/stage-01-botanical-leaves.jpg",
    imageAlt:
      "Fresh Azadirachta indica neem leaves and ripe neem kernels used for cold-pressed DK ORGANICS Neem Oil",
    aspectLabel: "Cold-Pressed Pure Neem Oil",
  },
];

export const USAGE_DOSAGE_GUIDES: ProductUsageGuide[] = [
  {
    productId: "neem-cake-powder",
    title: "Neem Cake Powder",
    tamilTitle: "வேப்பம் புண்ணாக்கு",
    summary:
      "Apply during land preparation or around the active root zone, mixed evenly with soil or organic compost.",
    items: [
      {
        crop: "Paddy & Field Crops",
        tamilCrop: "நெல் & தானிய பயிர்கள்",
        dosage: "100 – 150 kg / Acre",
        method: "Basal broadcast before final ploughing & puddling",
      },
      {
        crop: "Vegetables & Greens",
        tamilCrop: "காய்கறிகள் & கீரைகள்",
        dosage: "80 – 120 kg / Acre",
        method: "Mix into raised beds or apply near root zone at 20–25 days",
      },
      {
        crop: "Coconut, Banana & Orchards",
        tamilCrop: "தென்னை, வாழை & பழத்தோட்டம்",
        dosage: "1.5 – 3 kg / Tree",
        method: "Apply in circular basin around trunk with farmyard manure",
      },
    ],
  },
  {
    productId: "neem-oil",
    title: "Neem Oil",
    tamilTitle: "வேப்ப எண்ணெய்",
    summary:
      "Emulsify thoroughly in water (with natural soap/emulsifier) and spray during early morning or late evening.",
    items: [
      {
        crop: "Foliar Spray (General)",
        tamilCrop: "இலை வழி தெளிப்பு",
        dosage: "3 – 5 ml / Litre of water",
        method: "Spray evenly on upper and lower leaf surfaces every 10–15 days",
      },
      {
        crop: "Vegetables & Pulses",
        tamilCrop: "காய்கறி & பயறு வகைகள்",
        dosage: "500 – 750 ml / Acre",
        method: "Dilute in 150–200 L water tank for uniform crop coverage",
      },
      {
        crop: "Fruit Trees & Cash Crops",
        tamilCrop: "மரப்பயிர்கள் & பணப்பயிர்கள்",
        dosage: "5 ml / Litre of water",
        method: "Apply at early vegetative and pre-flowering stages",
      },
    ],
  },
];

export interface RealFacilityPhoto {
  id: string;
  category: string;
  title: string;
  tamilTitle: string;
  caption: string;
  src: string;
  alt: string;
  featured?: boolean;
}

export const REAL_FACILITY_GALLERY: RealFacilityPhoto[] = [
  {
    id: "facility-front",
    category: "People & Place",
    title: "DK Organic Agro Mills, Vanamadevi",
    tamilTitle: "டி.கே. இயற்கை வேளாண் ஆலை",
    caption:
      "Our registered mill at No.13, Main Road, Vanamadevi, Cuddalore with stacked wholesale stock ready for dispatch.",
    src: "/images/real/dk-organic-agro-mills-vanamadevi-facility.jpg",
    alt: "DK Organic Agro Mills facility front and Tamil signboard displaying GST 33NTLPK6616K1Z2 and Vanamadevi Cuddalore address",
    featured: true,
  },
  {
    id: "product-label",
    category: "Real Packaging & Label",
    title: "Retail & Sample Packs With Label",
    tamilTitle: "பேக்கிங் & லேபிள்",
    caption:
      "Clear sample pouches showing natural milled neem cake texture alongside our printed mill label and contact numbers.",
    src: "/images/real/dk-organic-neem-cake-sample-packs-label.jpg",
    alt: "Two clear sample packs of DK Organic Neem Cake Powder with printed Tamil label showing Cuddalore address and phone numbers",
  },
  {
    id: "raw-sun-drying",
    category: "Real Process",
    title: "Sun-Drying Raw Neem Seeds",
    tamilTitle: "வேப்பங்கொட்டை காயவைத்தல்",
    caption:
      "Raw neem seeds sun-dried naturally in the open yard outside our Vanamadevi processing shed before cold pressing.",
    src: "/images/real/neem-seeds-sun-drying-vanamadevi-mill.jpg",
    alt: "Raw neem seeds spread on a blue tarp sun-drying in front of DK Organic Agro Mills in Vanamadevi",
  },
  {
    id: "cold-press-expeller",
    category: "Real Process",
    title: "Cold-Press Oil Expeller",
    tamilTitle: "குளிர் அழுத்த எண்ணெய் ஆலை",
    caption:
      "Mechanical cold-press expeller extracting pure neem oil and fresh botanical seed cake without chemical solvents.",
    src: "/images/real/cold-press-neem-oil-expeller-machine.jpg",
    alt: "Green cold-press oil expeller machine with freshly pressed neem cake at DK Organic Agro Mills",
  },
  {
    id: "milling-unit",
    category: "Real Process",
    title: "Expeller & Milling Unit",
    tamilTitle: "அரைக்கும் & பிழியும் இயந்திரம்",
    caption:
      "Dedicated oil expeller and pulverizer milling machinery inside our Vanamadevi facility for uniform powder grade.",
    src: "/images/real/dk-organic-milling-and-expeller-unit.jpg",
    alt: "Interior of DK Organic Agro Mills showing both the green oil expeller and brown milling pulverizer unit",
  },
  {
    id: "warehouse-dispatch",
    category: "Dispatch & Storage",
    title: "Packed Bulk Sacks & Storage",
    tamilTitle: "மொத்த விற்பனை & இருப்பு",
    caption:
      "Clean, dry indoor storage of packed 25 kg / 50 kg woven sacks and raw neem kernel stock.",
    src: "/images/real/dk-organic-neem-cake-bags-storage.jpg",
    alt: "Stacked white woven bags and brown gunny sacks stored cleanly inside DK Organic Agro Mills warehouse",
  },
  {
    id: "cake-flakes-texture",
    category: "Close-Up Texture",
    title: "Cold-Pressed Neem Cake Flakes",
    tamilTitle: "குளிர் அழுத்த வேப்பம் புண்ணாக்கு",
    caption:
      "Freshly expelled, oil-rich neem kernel cake flakes straight from our mechanical cold-press expeller before milling.",
    src: "/images/real/cold-pressed-neem-cake-flakes-texture.jpg",
    alt: "Close-up texture of dark brown cold-pressed neem cake flakes at DK Organic Agro Mills, Vanamadevi",
  },
  {
    id: "milled-powder-pile",
    category: "Close-Up Texture",
    title: "Finely Milled Neem Cake Powder",
    tamilTitle: "நன்கு அரைத்த வேப்பம் புண்ணாக்கு தூள்",
    caption:
      "Uniformly pulverized neem cake powder ready for sieving and packing into 5 kg, 25 kg, and 50 kg bags.",
    src: "/images/real/finely-milled-neem-cake-powder-mill.jpg",
    alt: "Freshly milled fine neem cake powder pile beside the pulverizer machine at DK Organic Agro Mills",
  },
];

export interface MillProcessVideo {
  id: string;
  step: string;
  title: string;
  tamilTitle: string;
  description: string;
  tamilDescription: string;
  videoSrc: string;
  posterSrc: string;
  posterAlt: string;
  textureSrc: string;
  textureAlt: string;
  textureCaption: string;
}

export const MILL_PROCESS_VIDEOS: MillProcessVideo[] = [
  {
    id: "cold-press-flakes-video",
    step: "Step 01 · Cold-Press Expeller",
    title: "Fresh Cold-Pressed Neem Cake",
    tamilTitle: "குளிர் அழுத்த வேப்பம் புண்ணாக்கு பிழிவு",
    description:
      "See the raw, unrefined neem cake flakes emerging directly from our cold-press expeller—retaining natural botanical richness without chemical solvents.",
    tamilDescription:
      "எவ்வித ரசாயனமும் இன்றி குளிர் அழுத்த இயந்திரத்திலிருந்து நேரடியாக வெளிவரும் தூய வேப்பம் புண்ணாக்கு.",
    videoSrc:
      "/videos/real/cold-pressed-neem-cake-flakes-expeller-dk-organic.mp4",
    posterSrc: "/images/real/cold-pressed-neem-cake-flakes-texture.jpg",
    posterAlt:
      "Close-up of cold-pressed neem cake flakes beside the oil expeller at DK Organic Agro Mills",
    textureSrc: "/images/real/cold-pressed-neem-cake-flakes-texture.jpg",
    textureAlt:
      "Close-up texture of cold-pressed neem cake flakes at DK Organic Agro Mills",
    textureCaption: "Unrefined Cold-Pressed Cake Flakes",
  },
  {
    id: "milling-powder-video",
    step: "Step 02 · Pulverizing & Grading",
    title: "Fine Neem Cake Powder Milling",
    tamilTitle: "வேப்பம் புண்ணாக்கு அரைக்கும் செயல்முறை",
    description:
      "Watch our team feed cold-pressed neem cake into the pulverizer at Vanamadevi, producing uniform, easy-to-spread powder for soil application.",
    tamilDescription:
      "வானமாதேவி ஆலையில் வேப்பம் புண்ணாக்கை நன்கு அரைத்து மண்ணில் இட ஏற்ற சீரான தூளாகத் தயாரிக்கும் நேரடி காட்சி.",
    videoSrc: "/videos/real/neem-cake-powder-milling-process-dk-organic.mp4",
    posterSrc: "/images/real/finely-milled-neem-cake-powder-mill.jpg",
    posterAlt:
      "Finely milled neem cake powder pile beside the pulverizer at DK Organic Agro Mills",
    textureSrc: "/images/real/finely-milled-neem-cake-powder-mill.jpg",
    textureAlt:
      "Freshly milled fine neem cake powder pile at DK Organic Agro Mills, Vanamadevi",
    textureCaption: "Uniformly Milled Agricultural Grade Powder",
  },
];

export interface SiteFaqItem {
  id: string;
  question: string;
  tamilQuestion: string;
  answer: string;
  tamilAnswer: string;
}

export const SITE_FAQS: SiteFaqItem[] = [
  {
    id: "faq-what-is-neem-cake",
    question: "What is Neem Cake Powder?",
    tamilQuestion: "வேப்பம் புண்ணாக்கு என்றால் என்ன?",
    answer:
      "Neem Cake Powder (வேப்பம் புண்ணாக்கு) is the natural, nutrient-rich botanical cake left after cold-pressing neem kernels, finely milled for soil application and root-zone nourishment.",
    tamilAnswer:
      "வேப்பம் புண்ணாக்கு என்பது வேப்பங்கொட்டைகளிலிருந்து குளிர் அழுத்த முறையில் எண்ணெய் பிழிந்த பிறகு கிடைக்கும் இயற்கை சத்து நிறைந்த எஞ்சிய பகுதியை நன்றாக அரைத்து தயாரிக்கப்படும் வேளாண் இடுபொருளாகும்.",
  },
  {
    id: "faq-how-to-apply-neem-cake",
    question: "How should Neem Cake Powder be applied?",
    tamilQuestion: "வேப்பம் புண்ணாக்கை எப்படிப் பயன்படுத்த வேண்டும்?",
    answer:
      "Mix Neem Cake Powder evenly with soil, farmyard manure, or compost during final land preparation before sowing/transplanting, or apply around the circular root basin of established crops.",
    tamilAnswer:
      "விதைப்பு அல்லது நடவுக்கு முன் நிலம் தயாரிக்கும் போது தொழுஉரம் அல்லது மக்கிய உரத்துடன் கலந்து மண்ணில் இடலாம்; அல்லது வளர்ந்த பயிர்களின் வேர் பகுதியைச் சுற்றி இட்டு மண்ணுடன் கலக்கலாம்.",
  },
  {
    id: "faq-quantity-per-acre",
    question: "What is the recommended quantity per acre?",
    tamilQuestion: "ஒரு ஏக்கருக்கு பரிந்துரைக்கப்படும் அளவு என்ன?",
    answer:
      "For field crops like paddy, 100–150 kg per acre is generally recommended during basal preparation, and 80–120 kg per acre for vegetables. Adjust based on soil condition and crop stage.",
    tamilAnswer:
      "நெல் போன்ற வயல் பயிர்களுக்கு ஏக்கருக்கு 100–150 கிலோ வரையும், காய்கறி பயிர்களுக்கு ஏக்கருக்கு 80–120 கிலோ வரையும் பரிந்துரைக்கப்படுகிறது. மண் வளம் மற்றும் பயிர் நிலைக்கு ஏற்ப அளவை மாற்றிக்கொள்ளலாம்.",
  },
  {
    id: "faq-neem-oil-dilution",
    question: "How do I dilute and apply Neem Oil?",
    tamilQuestion: "வேப்ப எண்ணெயை எவ்வாறு கலந்து பயன்படுத்த வேண்டும்?",
    answer:
      "Follow the product label and crop-specific guidance. Emulsify the recommended quantity (typically 3–5 ml per litre of clean water) thoroughly and spray evenly during early morning or late evening.",
    tamilAnswer:
      "தயாரிப்பு லேபிள் மற்றும் பயிர் வழிகாட்டுதலைப் பின்பற்றவும். பொதுவாக ஒரு லிட்டர் தண்ணீருக்கு 3–5 மி.லி என்ற அளவில் நன்கு கலந்து, அதிகாலை அல்லது மாலை நேரத்தில் இலைகளின் மேல் மற்றும் கீழ் பகுதிகளில் தெளிக்கவும்.",
  },
  {
    id: "faq-suitable-crops",
    question: "Which crops are these products suitable for?",
    tamilQuestion: "இந்த தயாரிப்புகள் எந்தப் பயிர்களுக்கு ஏற்றவை?",
    answer:
      "Suitable for paddy, vegetables (brinjal, okra, tomato, chilli), banana, coconut, groundnut, pulses, sugarcane, cotton, fruit orchards, and home gardens.",
    tamilAnswer:
      "நெல், காய்கறிகள் (கத்திரி, வெண்டை, தக்காளி, மிளகாய்), வாழை, தென்னை, நிலக்கடலை, பயறு வகைகள், கரும்பு, பருத்தி, பழத்தோட்டங்கள் மற்றும் வீட்டுத் தோட்டங்களுக்கு ஏற்றது.",
  },
  {
    id: "faq-pack-sizes",
    question: "What pack sizes are available?",
    tamilQuestion: "என்னென்ன பேக்கிங் அளவுகள் கிடைக்கும்?",
    answer:
      "Neem Cake Powder is available in 5 kg, 25 kg, and 50 kg sacks. Neem Oil is available in 500 ml, 1 L, 5 L, and 20 L / bulk farm containers.",
    tamilAnswer:
      "வேப்பம் புண்ணாக்கு 5 கிலோ, 25 கிலோ மற்றும் 50 கிலோ மூட்டைகளிலும், வேப்ப எண்ணெய் 500 மி.லி, 1 லிட்டர், 5 லிட்டர் மற்றும் 20 லிட்டர் மொத்த கேன்களிலும் கிடைக்கும்.",
  },
  {
    id: "faq-bulk-delivery",
    question: "Do you accept bulk orders and deliver outside Cuddalore?",
    tamilQuestion: "மொத்த ஆர்டர்கள் மற்றும் கடலூருக்கு வெளியே டெலிவரி உள்ளதா?",
    answer:
      "Yes. We accept wholesale and farm-level bulk orders and arrange dispatch across Tamil Nadu and neighboring regions from our Vanamadevi, Cuddalore facility.",
    tamilAnswer:
      "ஆம். மொத்த ஆர்டர்கள் மற்றும் விவசாயப் பண்ணை தேவைகளுக்கு கடலூர் மாவட்டம் வானமாதேவியில் உள்ள எங்கள் ஆலையிலிருந்து தமிழ்நாடு முழுவதும் மற்றும் பிற பகுதிகளுக்கும் டெலிவரி ஏற்பாடு செய்யப்படுகிறது.",
  },
];

export const FARMER_REVIEWS: FarmerReview[] = [
  {
    id: "review-1",
    name: "S. K. (with consent)",
    village: "Vanamadevi, Cuddalore",
    crop: "Paddy (நெல்)",
    productUsed: "Neem Cake Powder · வேப்பம் புண்ணாக்கு",
    applicationDetails:
      "Applied 120 kg/acre mixed with farmyard manure during final land preparation across 2 cropping seasons.",
    quote:
      "The milled neem cake powder mixed evenly into our wet paddy soil and kept the root zone healthy through the season.",
  },
  {
    id: "review-2",
    name: "A. R. (with consent)",
    village: "Panruti, Cuddalore",
    crop: "Banana & Coconut (வாழை & தென்னை)",
    productUsed: "Neem Cake Powder · வேப்பம் புண்ணாக்கு",
    applicationDetails:
      "Applied 2 kg per tree around the circular basin along with organic compost every 3 months for 1 year.",
    quote:
      "Consistent quality and clean packaging in every 50 kg bag. Easy to apply around the basin without any clumping.",
  },
  {
    id: "review-3",
    name: "T. M. (with consent)",
    village: "Kurinjipadi, Cuddalore",
    crop: "Brinjal & Okra (கத்திரி & வெண்டை)",
    productUsed: "Neem Oil · வேப்ப எண்ணெய்",
    applicationDetails:
      "Diluted 4 ml/litre of water and sprayed during early morning hours at 12-day intervals over 1 harvest cycle.",
    quote:
      "Following the label dilution gave clean foliage coverage without leaf scorch, and the morning spray routine was simple to manage.",
  },
];

export const NATURE_GALLERY = [
  {
    id: "leaves",
    label: "Fresh Neem Leaves",
    image: "/images/nature-leaves-dew.jpg",
    alt: "Macro close-up of fresh green leaves glistening with morning dew drops",
  },
  {
    id: "powder",
    label: "Cold-Pressed Neem Cake",
    image: "/images/stage-02-processing.jpg",
    alt: "Natural cold-pressed earth-brown oil seed cake showcasing fibrous organic texture",
  },
  {
    id: "soil",
    label: "Natural Soil Texture",
    image: "/images/nature-dark-soil.jpg",
    alt: "Rich dark organic agricultural soil texture teeming with natural organic matter",
  },
  {
    id: "farmers",
    label: "Farmers in Green Fields",
    image: "/images/nature-farmers-field.jpg",
    alt: "Farmers tending vibrant green organic agricultural rows beneath tall canopy trees",
  },
];

export const BENEFIT_CARDS: BenefitCard[] = [
  {
    index: "01",
    title: "Organic Agricultural Care",
    caption: "Botanical inputs crafted cleanly from pure neem resources.",
    image: "/images/benefit-organic-care.jpg",
    imageAlt:
      "Dew-kissed fresh neem foliage glowing in crisp directional morning sunlight",
  },
  {
    index: "02",
    title: "Soil Health Support",
    caption: "Enriches organic matter and nurtures the living root zone.",
    image: "/images/benefit-soil-health.jpg",
    imageAlt:
      "Farmer hands gently working rich dark soil around emerging green seedlings",
  },
  {
    index: "03",
    title: "Sustainable Farming",
    caption: "Respectful of land, water, and generations of harvests ahead.",
    image: "/images/benefit-sustainable-farming.jpg",
    imageAlt:
      "Expansive terraced organic farmland flourishing along sunlit emerald hillsides",
  },
];

export const PROCESS_STAGES: ProcessStage[] = [
  {
    number: "01",
    title: "Neem Leaves",
    orbitTitle: "Pure Neem",
    orbitSubtitle: "Leaves",
    eyebrow: "Stage 01 · Botanical Origin",
    caption:
      "Selected fresh from sun-nourished Azadirachta indica groves to preserve natural potency.",
    detailHeading: "Azadirachta Indica",
    detailSubheading: "Sun-nourished groves",
    highlights: [
      "Fresh Neem Leaves",
      "Mature Kernels",
      "Zero Chemical Wash",
      "Sun-Cured Purity",
    ],
    accent: "#85C900",
    image: "/images/stage-01-botanical-leaves.jpg",
    imageAlt:
      "Authentic fresh Azadirachta indica neem leaves flourishing in warm sunlight",
  },
  {
    number: "02",
    title: "Neem Cake Processing",
    orbitTitle: "Cold-Pressed",
    orbitSubtitle: "Neem Cake",
    eyebrow: "Stage 02 · Extraction",
    caption:
      "Cold-pressed carefully without harsh solvents to preserve natural botanical richness.",
    detailHeading: "Gentle Extraction",
    detailSubheading: "Cold-press mechanical craft",
    highlights: [
      "Cold-Press Expeller",
      "Retained Nutrients",
      "Fibrous Seed Cake",
      "Pure Botanical Oil",
    ],
    accent: "#D4A359",
    image: "/images/stage-02-processing.jpg",
    imageAlt:
      "Freshly cold-pressed natural earth-brown seed oil cake texture",
  },
  {
    number: "03",
    title: "Quality Product",
    orbitTitle: "Neem Cake",
    orbitSubtitle: "Powder",
    eyebrow: "Stage 03 · Quality Control",
    caption:
      "Milled, sieved for fine uniformity, and sealed in protective eco-luxury packaging.",
    detailHeading: "வேப்பம் புண்ணாக்கு",
    detailSubheading: "Finely milled & sealed",
    highlights: [
      "Uniform Fine Mesh",
      "Quality Sieved",
      "Moisture-Locked",
      "Ready for Soil",
    ],
    accent: "#48A900",
    image: "/images/product-neem-cake-pack.jpg",
    imageAlt:
      "Finished DK ORGANICS Neem Cake Powder pouch alongside raw powder and neem leaves",
  },
  {
    number: "04",
    title: "Agricultural Application",
    orbitTitle: "Field",
    orbitSubtitle: "Application",
    eyebrow: "Stage 04 · Living Soil",
    caption:
      "Blended naturally into fertile farm beds and orchard root zones for thriving harvests.",
    detailHeading: "Root-Zone Care",
    detailSubheading: "Farms, orchards & seedbeds",
    highlights: [
      "Soil Conditioning",
      "Root Nourishment",
      "Natural Humus",
      "All Crop Types",
    ],
    accent: "#DDA15E",
    image: "/images/stage-04-application.jpg",
    imageAlt:
      "Farmers tending prepared dark organic soil plots and bright green crop terraces",
  },
];

export const CONTACT_INFO = {
  brandName: "DK ORGANIC",
  tagline: "Natural Organic Inputs for Healthy Crops",
  proprietor: "C. Kumar",
  proprietorRole: "Proprietor",
  gstNo: "33NTLPK6616K1Z2",
  phoneDisplay: "+91 63801 71836",
  phoneHref: "tel:+916380171836",
  whatsappNumber: "916380171836",
  whatsappMessage:
    "Hello DK ORGANIC, I would like to inquire about Neem Cake Powder (வேப்பம் புண்ணாக்கு) and Neem Oil (வேப்ப எண்ணெய்).",
  email: "c.kumar454@gmail.com",
  addressLine1: "No.13, Main Road,",
  addressLine2: "Vanamadevi, Cuddalore - 607001, Tamil Nadu, India",
  addressCardDisplay: "No.13, Main Road, Vanamadevi, Cuddalore - 607001.",
  shortLocation: "Vanamadevi, Cuddalore",
  mapsQueryUrl: "https://maps.app.goo.gl/nz31V36jMCtMmgQS8",
  mapsEmbedUrl:
    "https://www.google.com/maps?q=11.7331346,79.6639088&z=17&output=embed",
  socials: [
    { name: "Instagram", href: "https://instagram.com" },
    { name: "Facebook", href: "https://facebook.com" },
    { name: "LinkedIn", href: "https://linkedin.com" },
    { name: "YouTube", href: "https://youtube.com" },
  ],
};

