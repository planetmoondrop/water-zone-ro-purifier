export const SITE = {
  name: "Water Zone RO Purifier",
  shortName: "Water Zone",
  tagline: "RO Purifier · Belgavi",
  city: "Belgavi",
  established: 2014,
  /** Production site origin — used for canonical URLs, sitemap & Open Graph */
  url: "https://waterzonebelgavi.in",
  rating: {
    score: 4.8,
    count: 2000,
    label: "average rating from 2,000+ customers",
  },
  phone: "+91 85488 26201",
  phoneHref: "tel:+918548826201",
  whatsappNumber: "918548826201",
  email: "support@waterzonebelgavi.in",
  address:
    "Tilak chowk, Ramling Khind Galli, Raviwar Peth, Belgavi, Karnataka 590001",
  addressShort: "Raviwar Peth, Belgavi",
  hours: "Mon – Sun · 8:30 AM – 9:00 PM",
  instagram: "https://www.instagram.com/water_zone_ro_purifiers_",
  instagramHandle: "@water_zone_ro_purifiers_",
  /** Default share / OG image (absolute URL preferred) */
  ogImage: "/Water-Drop-Purifier-Logo.png",
};

export const SEO = {
  defaultTitle:
    "Water Zone RO Purifier | RO, UV & UF Water Purifiers in Belgavi",
  titleTemplate: "%s | Water Zone RO Purifier",
  defaultDescription:
    "Water Zone RO Purifier — genuine RO, UV, UF, alkaline & water softener systems in Belgavi, Karnataka. Free water testing, same-day installation and expert after-sales service.",
  keywords:
    "RO purifier Belgavi, water purifier Belagavi, UV UF RO, water softener Belgavi, alkaline water purifier, AMC water purifier, free water test Belgavi, Water Zone RO",
};

export const wa = (message) =>
  `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(message)}`;

export const WA = {
  quote: wa(
    "Hello Water Zone, I would like to get a quote for a water purifier.",
  ),
  service: wa(
    "Hello Water Zone, I need to book an Installation / Service visit in Belgavi.",
  ),
  advice: wa(
    "Hello Water Zone, I need expert advice regarding my water TDS and source.",
  ),
  general: wa("Hello Water Zone, I have an enquiry about water purifiers."),
  product: (name, source) =>
    wa(
      `Hello Water Zone, I'm interested in the ${name}.${source ? ` My water source is ${source}.` : ""} Please share the price and availability.`,
    ),
  enquiry: ({ name, phone, locality, interest, message }) => {
    const lines = [
      "Hello Water Zone, I have an enquiry.",
      `Name: ${name}`,
      `Phone: ${phone}`,
    ];
    if (locality) lines.push(`Locality: ${locality}`);
    if (interest) lines.push(`Interested in: ${interest}`);
    if (message) lines.push(`Message: ${message}`);
    return wa(lines.join("\n"));
  },
  amc: (planName) => {
    const messages = {
      Basic:
        "Hello Water Zone, I'm interested in the Basic AMC plan (2 filter services/year, labour on breakdowns, 10% off spares). Please share the price and how to enrol.",
      Silver:
        "Hello Water Zone, I'm interested in the Silver AMC plan (3 visits/year, all filters included, priority same-day cover). Please share the price and how to enrol.",
      Gold: "Hello Water Zone, I'm interested in the Gold AMC plan (4 visits/year, filters + membrane + UV included, 4-hour priority response). Please share the price and how to enrol.",
      Custom:
        "Hello Water Zone, I need a custom AMC plan for my purifier. Please help me build a plan based on my usage, water source and budget.",
    };
    return wa(
      messages[planName] ||
        `Hello Water Zone, I'm interested in the ${planName} AMC plan. Please share the price and how to enrol.`,
    );
  },
};

export const NAV = [
  { label: "Home", to: "/" },
  { label: "Products", to: "/products" },
  { label: "Services", to: "/services" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
  // { label: "Blog", to: "/blog" },
];

export const CATEGORIES = [
  "RO",
  "UV",
  "UF",
  "Alkaline",
  "Water Softener",
  "Commercial",
  "Spares",
];
export const SOURCES = ["Borewell", "Municipal", "Tanker"];
export const USE_CASES = ["Home", "Office", "Industry"];

export const TDS_BANDS = [
  { value: "low", label: "Low TDS (0–300 ppm)" },
  { value: "mid", label: "Medium (301–1,000 ppm)" },
  { value: "high", label: "High (1,001–2,500 ppm)" },
  { value: "very_high", label: "Very High (2,500+ ppm)" },
];

export const IMAGES = {
  hero: "https://images.unsplash.com/photo-1548839140-29a749e1cf4d?crop=entropy&cs=srgb&fm=jpg&w=1600&q=80",
  ctaBanner:
    "https://images.unsplash.com/photo-1542013936693-884638332954?crop=entropy&cs=srgb&fm=jpg&w=1600&q=80",
  closing:
    "https://images.unsplash.com/photo-1654220691341-be23a137bd0c?crop=entropy&cs=srgb&fm=jpg&w=1600&q=80",
  actionProducts:
    "https://images.unsplash.com/photo-1662460149330-dc1780e5f6bd?crop=entropy&cs=srgb&fm=jpg&w=800&q=80",
  actionService:
    "https://images.unsplash.com/photo-1676210134188-4c05dd172f89?crop=entropy&cs=srgb&fm=jpg&w=800&q=80",
  actionAdvice:
    "https://images.unsplash.com/photo-1669139470813-827cbcf54b20?crop=entropy&cs=srgb&fm=jpg&w=800&q=80",
  step1:
    "https://images.unsplash.com/photo-1669139470813-827cbcf54b20?crop=entropy&cs=srgb&fm=jpg&w=1000&q=80",
  step2:
    "https://images.unsplash.com/photo-1662460150087-541eed218e0b?crop=entropy&cs=srgb&fm=jpg&w=1000&q=80",
  step3:
    "https://images.unsplash.com/photo-1620653713380-7a34b773fef8?crop=entropy&cs=srgb&fm=jpg&w=1000&q=80",
  step4:
    "https://images.unsplash.com/photo-1676210134188-4c05dd172f89?crop=entropy&cs=srgb&fm=jpg&w=1000&q=80",
  apart1:
    "https://images.unsplash.com/photo-1662460149330-dc1780e5f6bd?crop=entropy&cs=srgb&fm=jpg&w=800&q=80",
  apart2:
    "https://images.unsplash.com/photo-1662460150087-541eed218e0b?crop=entropy&cs=srgb&fm=jpg&w=800&q=80",
  apart3:
    "https://images.unsplash.com/photo-1620653713380-7a34b773fef8?crop=entropy&cs=srgb&fm=jpg&w=800&q=80",
  apart4:
    "https://images.unsplash.com/photo-1676210133055-eab6ef033ce3?crop=entropy&cs=srgb&fm=jpg&w=800&q=80",
  about:
    "https://images.unsplash.com/photo-1624948465121-96e87ae34a87?crop=entropy&cs=srgb&fm=jpg&w=1200&q=80",
  gallery: [
    { src: "/water-softener.jpeg", alt: "Water softener setup" },
    {
      src: "/karwar-setup.mp4",
      alt: "Filter before and after service",
    },
    {
      src: "/happy-customer.jpeg",
      alt: "RO purifier installation in a kitchen",
    },
    { src: "/camp.mp4", alt: "Commercial water plant install" },
    { src: "/margoa goa.mp4", alt: "Technician servicing a purifier" },
  ],
};

export const STATS = [
  {
    value: 2000,
    format: (v) => `${Math.round(v).toLocaleString("en-IN")}+`,
    label: "Installations Completed",
  },
  {
    value: 95,
    format: (v) => `Over ${Math.round(v)}%`,
    label: "Customer Satisfaction",
  },
  { static: "Same-Day", label: "Service Response in Belgavi" },
  {
    value: 10,
    format: (v) => `${Math.round(v)}+`,
    label: "Years of Local Trust",
  },
];

export const PROCESS_STEPS = [
  {
    n: "01",
    title: "Free water test & consultation",
    desc: "We visit your home or office in Belgavi, test your bore-well, municipal or tanker water for TDS and hardness, and understand exactly what your family needs.",
    image: IMAGES.step1,
  },
  {
    n: "02",
    title: "Expert product recommendation",
    desc: "Based on your water report, we recommend the right technology — RO, UV, UF or a commercial plant — with transparent, upfront pricing on enquiry.",
    image: IMAGES.step2,
  },
  {
    n: "03",
    title: "Professional installation",
    desc: "Our certified technicians install, plumb and pressure-check your purifier the same day in most Belgavi localities — at no installation cost.",
    image: IMAGES.step3,
  },
  {
    n: "04",
    title: "Ongoing service & AMC support",
    desc: "Timely filter reminders, genuine spares, and annual maintenance contracts that keep your purifier performing like new, year after year.",
    image: IMAGES.step4,
  },
];

export const APART = [
  {
    n: "01",
    title: "100% genuine products",
    desc: "Every purifier and spare we sell is factory-sealed, certified stock — membranes included.",
    image: IMAGES.apart1,
  },
  {
    n: "02",
    title: "Transparent pricing on enquiry",
    desc: "One honest quote over WhatsApp — no hidden charges, no last-minute add-ons.",
    image: IMAGES.apart2,
  },
  {
    n: "03",
    title: "Free installation",
    desc: "Citywide doorstep installation with plumbing and pressure checks, included free.",
    image: IMAGES.apart3,
  },
  {
    n: "04",
    title: "After-sales service",
    desc: "365-day support, filter reminders and same-day emergency repairs across Belgavi.",
    image: IMAGES.apart4,
  },
];

export const TABS = {
  home: {
    label: "Home",
    eyebrow: "For Families",
    headline: "Purifiers built for Belgavi's borewell water",
    benefits: [
      "RO + UV + UF stages tuned for 300–2,500 ppm borewell TDS",
      "Active copper & alkaline cartridges for healthier, tastier water",
      "Free citywide installation and same-day service visits",
    ],
    match: {
      suitable_for: "Home",
      categories: ["RO", "UV", "UF", "Alkaline", "Water Softener"],
    },
  },
  office: {
    label: "Office & Shops",
    eyebrow: "For Workplaces",
    headline: "Dependable water for offices, clinics & cafés",
    benefits: [
      "High-flow dispensers and counter-top units for daily footfall",
      "AMC plans with priority servicing before business hours",
      "Detachable tanks and stainless finishes that stay hygienic",
    ],
    match: { suitable_for: "Office", categories: ["RO", "UV", "Commercial"] },
  },
  industrial: {
    label: "Industrial",
    eyebrow: "For Industry",
    headline: "Commercial RO plants engineered for scale",
    benefits: [
      "50–250 LPH skid-mounted plants with FRP vessels",
      "Automatic backwash, dosing integration and digital TDS panels",
      "Erection, operator training and on-site maintenance contracts",
    ],
    match: { suitable_for: "Industry", categories: ["Commercial"] },
  },
};

export const TESTIMONIALS = [
  {
    name: "Suresh Deshpande",
    locality: "Tilakwadi",
    text: "Our borewell water was above 1,200 TDS. Water Zone tested it free, recommended the right RO and installed it the same evening. Two years on, their service reminders are always on time.",
    rating: 5,
  },
  {
    name: "Anjana Naik",
    locality: "Shahapur",
    text: "Genuine products at honest prices. They explained why we didn't need the costliest model — the mid-range RO+UV has worked flawlessly for our family of six.",
    rating: 5,
  },
  {
    name: "Ravi Kadam",
    locality: "Udyambag",
    text: "They sized and erected a 100 LPH plant for our unit and trained our staff. AMC visits are punctual and every spare has been original. Rare, dependable service.",
    rating: 5,
  },
  {
    name: "Meena Bhosale",
    locality: "Hindwadi",
    text: "Booked a service on WhatsApp at 9 AM and the technician arrived before noon, replaced the filters from stock and left the unit spotless. Truly same-day.",
    rating: 4,
  },
];

export const FAQS = [
  {
    q: "Which purifier is right for borewell water in Belgavi?",
    a: "Most borewell pockets in Belgavi run 500–2,500 ppm TDS. For anything above 500 ppm we recommend an RO-based system with TDS controller; below 300 ppm (typical for corporation supply), a UV+UF or gravity purifier keeps minerals intact. Our free water test confirms exactly what your home needs.",
  },
  {
    q: "Do you really test water for free?",
    a: "Yes. Our technician visits your home or office anywhere in Belgavi city, measures TDS and hardness, inspects your plumbing point and gives you a written recommendation — with zero obligation to buy.",
  },
  {
    q: "How often do filters and membranes need replacement?",
    a: "Pre-filters and carbon cartridges every 6–12 months, the RO membrane every 12–24 months depending on input water, and the UV lamp every 12 months. AMC customers get automatic reminders and door-step replacement with genuine spares.",
  },
  {
    q: "Is installation really free?",
    a: "Standard wall-mount and under-sink installations are free across Belgavi city, including the plumbing and pressure check. Only non-standard civil work (long pipe runs, drilling through granite, etc.) is quoted upfront before we proceed.",
  },
  {
    q: "What does an AMC plan cover?",
    a: "Our Basic, Silver and Gold plans cover scheduled filter changes, labour and — on higher plans — the RO membrane and UV lamp. Every plan includes priority same-day breakdown support. Prices on enquiry over WhatsApp.",
  },
  {
    q: "How fast is emergency repair service?",
    a: "We keep common genuine spares in stock, so most breakdowns in Belgavi city limits are fixed the same day. Call or WhatsApp us in the morning and a technician is normally at your door before evening.",
  },
];

export const SERVICES = [
  {
    icon: "FlaskConical",
    title: "Free doorstep water testing",
    desc: "TDS, hardness and source assessment at your home or office across Belgavi — with a written, no-obligation recommendation.",
  },
  {
    icon: "Wrench",
    title: "Installation & wall mounting",
    desc: "Certified installation for every brand and model: drilling, plumbing, pressure checks and a first-run flush, done the same day.",
  },
  {
    icon: "ShieldCheck",
    title: "AMC plans",
    desc: "Basic, Silver and Gold annual maintenance contracts with scheduled filter changes, priority breakdown cover and genuine parts.",
  },
  {
    icon: "RefreshCw",
    title: "Filter & membrane replacement",
    desc: "Sediment, carbon, post-carbon, RO membranes and UV lamps from verified stock — replaced, flushed and TDS-verified on the spot.",
  },
  {
    icon: "Building2",
    title: "Commercial plants",
    desc: "Sizing, erection and maintenance of 50–250 LPH RO plants for schools, hospitals, hotels, apartments and factories.",
  },
];

export const AMC_PLANS = [
  {
    name: "Basic",
    tag: "Essential cover",
    items: [
      "2 scheduled filter services a year",
      "Labour on all breakdown visits",
      "10% off genuine spares",
      "Annual water quality check",
    ],
  },
  {
    name: "Silver",
    tag: "Most popular",
    items: [
      "3 scheduled visits a year",
      "All filters included & replaced",
      "Priority same-day breakdown cover",
      "Free installation shifts & re-mounts",
    ],
    featured: true,
  },
  {
    name: "Gold",
    tag: "Complete peace of mind",
    items: [
      "4 scheduled visits a year",
      "Filters + RO membrane + UV lamp included",
      "Priority response within 4 hours",
      "Free TDS meter & yearly plumbing audit",
    ],
  },
];

export const LOCALITIES = [
  "Tilakwadi",
  "Camp",
  "Shahapur",
  "Hindwadi",
  "Udyambag",
  "Vadgaon",
  "Angol",
  "Chidambar Nagar",
  "Kanabargi",
  "Majagaon",
];

export const MARQUEE_ITEMS = [
  "Free Water Test",
  "Genuine Certified Products",
  "Same-Day Service",
  "Free Installation",
  "10+ Years in Belgavi",
  "Genuine Spares in Stock",
  "AMC Plans from ₹1,499",
];

export const BLOG_POSTS = [
  {
    slug: "average-tds-Belgavi",
    title:
      "What is the average water TDS in Belgavi — and how to choose the right purifier?",
    date: "Jan 12, 2026",
    readTime: "6 min read",
    image: IMAGES.step1,
    excerpt:
      "Borewell pockets in Tilakwadi can run past 1,500 ppm while corporation supply stays under 250. Here is what those numbers mean for your family's health — and your purifier choice.",
    body: [
      "TDS — total dissolved solids — is the single most important number when choosing a purifier. Belgavi's water changes dramatically by locality: borewells in Tilakwadi and Udyambag frequently test above 1,200 ppm, while corporation tap water typically sits between 120 and 250 ppm.",
      "Above 500 ppm, water tastes brackish, scales your kettle and geysers, and steadily shortens the life of non-RO purifiers. This is the range where an RO membrane with a TDS controller stops being optional and becomes essential.",
      "For municipal supply under 300 ppm, a UV+UF system or a gravity purifier is usually the smarter buy: it retains natural minerals, wastes no water and costs far less to maintain. Installing an RO on low-TDS water strips minerals you actually want.",
      "Our advice is always the same: test first, buy second. A free doorstep test from Water Zone takes ten minutes and gives you a written report — so you spend on the right technology, not the loudest advertisement.",
    ],
  },
  {
    slug: "borewell-vs-tap-purifier",
    title:
      "Borewell water vs corporation tap water: which RO system do you need?",
    date: "Jan 05, 2026",
    readTime: "5 min read",
    image: IMAGES.apart1,
    excerpt:
      "The two water sources that reach Belgavi homes need completely different treatment. Match the technology to the source and your purifier lasts years longer.",
    body: [
      "Borewell water is groundwater: high in dissolved salts and often hard with calcium and magnesium. It needs pressure-driven RO purification to physically reject those salts, plus post-carbon polishing for taste.",
      "Corporation tap water is surface water that has already been treated at the city level. Its risks are biological and plumbing-related — residual bacteria and rust from old distribution lines — which is exactly what a UV chamber and UF membrane are designed for.",
      "Tanker water is the wildcard: quality varies by supplier and season. If tanker is your primary source, treat it like low-grade borewell water and choose an RO system with a wide tolerance band.",
      "Homes with mixed supply — corporation water most of the year, tanker in summer — should choose an RO+UV+UF unit with a TDS controller, which adapts as the source changes.",
    ],
  },
  {
    slug: "5-signs-replace-ro-membrane",
    title: "5 signs your RO membrane needs replacement immediately",
    date: "Dec 20, 2025",
    readTime: "4 min read",
    image: IMAGES.apart4,
    excerpt:
      "A failing membrane doesn't announce itself. Watch for these five signals before your family starts drinking water that only looks clean.",
    body: [
      "1. Output TDS is creeping up. If your purifier's TDS reading has risen 20–30% over recent months, the membrane's salt rejection is fading. A healthy membrane rejects around 97% of dissolved solids.",
      "2. Water flow has slowed to a trickle. A scaled or fouled membrane restricts permeate flow. If your storage tank takes twice as long to refill, the membrane is struggling.",
      "3. The taste has changed. Brackish or flat taste on a purifier that once tasted sweet is the classic household signal that rejection has dropped.",
      "4. The purifier runs constantly. When the membrane weakens, the system keeps pumping to fill the tank, wearing down the pump and your electricity bill.",
      "5. It has been over 18 months. Membranes have a finite life — typically 12 to 24 months on Belgavi's hard water. If yours is older, replace it on schedule rather than on failure.",
    ],
  },
  {
    slug: "copper-alkaline-benefits",
    title: "Copper + alkaline water purifiers: health benefits explained",
    date: "Dec 08, 2025",
    readTime: "5 min read",
    image: IMAGES.apart2,
    excerpt:
      "Copper-charged and alkaline water are everywhere in showrooms. Here is the honest science — and who genuinely benefits from these cartridges.",
    body: [
      "Copper-enriched water is an old practice with modern validation: storing water in copper vessels releases trace copper ions with recognized antimicrobial properties. Today's purifiers reproduce this with a controlled copper cartridge after RO purification.",
      "Alkaline cartridges raise output water's pH to around 8–9. For most people the benefit is taste and mouthfeel rather than medicine — your body regulates its own pH regardless of what you drink. If you enjoy the taste, that alone is a reason.",
      "What matters more is what happens before these cartridges: a properly maintained RO+UV stage doing the heavy purification. Copper and alkaline stages enhance good water; they cannot rescue a purifier whose membranes are exhausted.",
      "Our flagship AquaShield and HydroPure models combine both stages with digital TDS displays, so you can see the purification numbers, not just trust the marketing.",
    ],
  },
];
