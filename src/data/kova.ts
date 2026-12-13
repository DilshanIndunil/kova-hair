export const BRAND = {
  name: "KOVA",
  fullName: "KOVA Hair Studio",
  city: "Melbourne",
  neighborhood: "Fitzroy, Melbourne",
  address: "42 Gertrude Street, Fitzroy",
  addressFull: "42 Gertrude Street, Fitzroy, Melbourne VIC 3065",
  hours: "Tue to Sun, 9 am to 8 pm",
  phone: "+61 3 9018 4420",
  phoneHref: "tel:+61390184420",
  email: "hello@kovahair.com.au",
  rating: "4.9",
  reviewCount: "980+",
  copyright: "© 2026 KOVA Hair Studio · Fitzroy, Melbourne",
} as const;

export const NAV_LINKS = [
  { label: "About", href: "/about" },
  { label: "Studio", href: "/#studio" },
  { label: "Services", href: "/services" },
  { label: "Stylists", href: "/stylists" },
  { label: "Contact", href: "/contact" },
] as const;

export const HERO_MARQUEE = [
  "Skin fades",
  "Balayage",
  "Beard sculpts",
  "Silk press",
  "Colour correction",
  "Hot towel shaves",
  "Kids cuts",
] as const;

export const SPECIALTIES = [
  {
    num: "01",
    title: "Skin fade",
    description: "Sharp fades, blended by hand.",
    image: "/images/kova-fade.jpg",
  },
  {
    num: "02",
    title: "Curls",
    description: "Shape and definition for every curl pattern.",
    image: "/images/kova-curls.jpg",
  },
  {
    num: "03",
    title: "Balayage",
    description: "Hand-painted colour that grows out softly.",
    image: "/images/kova-balayage.jpg",
  },
  {
    num: "04",
    title: "Beard",
    description: "Sculpted lines and a hot towel finish.",
    image: "/images/kova-beard.jpg",
  },
  {
    num: "05",
    title: "Long layers",
    description: "Movement for hair past the shoulders.",
    image: "/images/kova-layers.jpg",
  },
] as const;

export interface ServiceMenuItem {
  name: string;
  description: string;
  price: string;
  duration: string;
}

export interface ServiceTab {
  id: string;
  label: string;
  tags: string[];
  intro: string;
  items: ServiceMenuItem[];
}

export const SERVICE_TABS: ServiceTab[] = [
  {
    id: "cuts",
    label: "Cuts",
    tags: ["Cuts", "Fades", "Crops"],
    intro:
      "Precision cuts for every length and texture, finished the way you actually wear it.",
    items: [
      {
        name: "Signature cut",
        description: "Consultation, wash, precision cut and finish.",
        price: "from $75",
        duration: "45 min",
      },
      {
        name: "Skin fade",
        description: "Clipper fade blended by hand, with a sharp line up.",
        price: "from $55",
        duration: "40 min",
      },
      {
        name: "Long cut and blow dry",
        description:
          "For hair past the shoulders, shaped and finished with a round brush.",
        price: "from $95",
        duration: "75 min",
      },
      {
        name: "Kids cut",
        description: "Under twelve, any style, patience included.",
        price: "from $40",
        duration: "30 min",
      },
    ],
  },
  {
    id: "colour",
    label: "Colour",
    tags: ["Balayage", "Gloss", "Grey blending"],
    intro:
      "Low-tox, luminous colour tailored to your undertone and designed to grow out softly.",
    items: [
      {
        name: "Full balayage",
        description:
          "Hand-painted dimension, bond builder, gloss toner and blow dry.",
        price: "from $210",
        duration: "165 min",
      },
      {
        name: "Global tint & refresh",
        description: "Rich root-to-tip colour with shine-sealing botanical glaze.",
        price: "from $135",
        duration: "90 min",
      },
      {
        name: "Gloss & tone",
        description: "Neutralise brassiness and restore mirror-like shine.",
        price: "from $75",
        duration: "45 min",
      },
      {
        name: "Grey blending",
        description: "Subtle demi-permanent camouflage with zero harsh line.",
        price: "from $65",
        duration: "35 min",
      },
    ],
  },
  {
    id: "grooming",
    label: "Grooming",
    tags: ["Beard", "Shave", "Line up"],
    intro:
      "Hot eucalyptus towels, straight-razor precision, and soothing post-shave botanical oils.",
    items: [
      {
        name: "Skin fade and beard",
        description:
          "Hand-blended skin fade paired with a sculpted beard and hot towel.",
        price: "from $80",
        duration: "60 min",
      },
      {
        name: "Beard sculpt",
        description: "Clipper & scissor shaping, razor cheek lines, cedar oil.",
        price: "from $40",
        duration: "30 min",
      },
      {
        name: "Hot towel shave",
        description: "Traditional straight-razor shave with three steam towels.",
        price: "from $55",
        duration: "40 min",
      },
      {
        name: "Line up & neck tidy",
        description: "Crisp hairline and nape clean-up between full cuts.",
        price: "from $25",
        duration: "15 min",
      },
    ],
  },
  {
    id: "care",
    label: "Care",
    tags: ["Keratin", "Scalp", "Silk press"],
    intro:
      "Targeted scalp health, moisture restoration, and smoothing rituals for every texture.",
    items: [
      {
        name: "Scalp detox ritual",
        description:
          "Exfoliating botanical tonic, steam infusion and tension massage.",
        price: "from $70",
        duration: "45 min",
      },
      {
        name: "Bond repair treatment",
        description: "Intensive peptide mask for colour-treated or dry hair.",
        price: "from $60",
        duration: "35 min",
      },
      {
        name: "Keratin smoothing",
        description: "Humidity-resistant, formaldehyde-free frizz control.",
        price: "from $260",
        duration: "150 min",
      },
      {
        name: "Silk press & trim",
        description: "Hydrating cleanse, heat-protected press and crisp ends.",
        price: "from $110",
        duration: "90 min",
      },
    ],
  },
];

export const WHY_KOVA = [
  {
    step: "01 / 04",
    title: "Consultation first",
    description:
      "Every visit starts with ten unhurried minutes at the mirror. We agree on the look, the time and the price before we begin.",
    pills: ["Face shape", "Texture check", "Clear pricing"],
  },
  {
    step: "02 / 04",
    title: "Every hair type, every person",
    description:
      "Fades, coils, fine straight hair or thick curls. Our barbers and colourists train across every texture, so nobody is turned away.",
    pills: ["Barbers", "Colourists", "Curl specialists"],
  },
  {
    step: "03 / 04",
    title: "Products we trust",
    description:
      "Professional, low-tox colour and care, matched to your hair and explained so you can keep it looking good at home.",
    pills: ["Low tox", "Salon grade", "Cruelty free"],
  },
  {
    step: "04 / 04",
    title: "A calm, open studio",
    description:
      "Natural light, good music and no rush. One open floor where everyone books by the service, never by who they are.",
    pills: ["Open floor", "Walk ins", "Free coffee"],
  },
] as const;

export interface Transformation {
  id: string;
  tabLabel: string;
  title: string;
  description: string;
  service: string;
  time: string;
  stylist: string;
  beforeImage: string;
  afterImage: string;
}

export const TRANSFORMATIONS: Transformation[] = [
  {
    id: "fade",
    tabLabel: "Skin fade & beard",
    title: "From overgrown to sharp",
    description:
      "A low skin fade blended into textured length on top, with the beard shaped to match the jawline.",
    service: "Skin fade and beard sculpt",
    time: "70 min",
    stylist: "Mateo, senior barber",
    beforeImage: "/images/kova-beard.jpg",
    afterImage: "/images/kova-fade.jpg",
  },
  {
    id: "balayage",
    tabLabel: "Brunette to soft blonde",
    title: "Lived-in sunlit dimension",
    description:
      "Hand-painted ribbon highlights paired with a bond-building gloss for soft movement and effortless grow-out.",
    service: "Full balayage & gloss",
    time: "165 min",
    stylist: "Elena, colour director",
    beforeImage: "/images/kova-layers.jpg",
    afterImage: "/images/kova-balayage.jpg",
  },
  {
    id: "curls",
    tabLabel: "Curl reshape",
    title: "Weightless curl definition",
    description:
      "Dry curl-by-curl carving to remove triangular bulk, followed by a hydrating steam mask and diffused finish.",
    service: "Curl reshape & hydration",
    time: "75 min",
    stylist: "Liam, barber & curl specialist",
    beforeImage: "/images/kova-layers.jpg",
    afterImage: "/images/kova-curls.jpg",
  },
];

export interface Stylist {
  slug: string;
  name: string;
  role: string;
  specialty: string;
  experience: string;
  bio: string;
  signatureServices: string[];
  availability: string;
  image: string;
}

export const STYLISTS: Stylist[] = [
  {
    slug: "mei-tanaka",
    name: "Mei Tanaka",
    role: "Senior stylist",
    specialty: "Long layers and blow dries",
    experience: "11 years experience",
    bio: "Trained in Tokyo and Melbourne, Mei specialises in effortless dry-cut layering, face-framing movement, and glossy round-brush finishes that hold their shape for weeks.",
    signatureServices: ["Signature cut", "Long cut and blow dry", "Gloss & tone"],
    availability: "Tue, Wed, Fri, Sat",
    image: "/images/stylist-mei.jpg",
  },
  {
    slug: "liam-brooks",
    name: "Liam Brooks",
    role: "Barber and stylist",
    specialty: "Textured crops and curls",
    experience: "9 years experience",
    bio: "Liam bridges precision barbering and natural curl artistry. Whether carving a scissor crop or defining 3C coils, he focuses on shapes that air-dry cleanly.",
    signatureServices: ["Signature cut", "Curl reshape", "Beard sculpt"],
    availability: "Wed, Thu, Sat, Sun",
    image: "/images/stylist-liam.jpg",
  },
  {
    slug: "elena-voss",
    name: "Elena Voss",
    role: "Colour director",
    specialty: "Balayage and lived-in colour",
    experience: "14 years experience",
    bio: "Formerly lead colourist in Berlin and Sydney, Elena creates low-maintenance, sunlit balayage and seamless colour corrections using gentle low-tox formulations.",
    signatureServices: ["Full balayage", "Global tint & refresh", "Grey blending"],
    availability: "Tue, Thu, Fri, Sat",
    image: "/images/stylist-elena.jpg",
  },
  {
    slug: "mateo-silva",
    name: "Mateo Silva",
    role: "Senior barber",
    specialty: "Skin fades and beard sculpts",
    experience: "12 years experience",
    bio: "Known across Fitzroy for razor-clean fades and unhurried hot towel shaves, Mateo starts every appointment by studying natural growth patterns and head shape.",
    signatureServices: ["Skin fade and beard", "Skin fade", "Hot towel shave"],
    availability: "Tue, Wed, Thu, Fri, Sun",
    image: "/images/stylist-mateo.jpg",
  },
];

export const VISIT_STEPS = [
  {
    step: "Step 01",
    title: "Book",
    description:
      "Pick a service and a stylist online or by phone. We confirm within the hour.",
    time: "2 minutes",
  },
  {
    step: "Step 02",
    title: "Consult",
    description:
      "Ten minutes at the mirror to agree on the look, the time and the price.",
    time: "10 minutes",
  },
  {
    step: "Step 03",
    title: "Create",
    description:
      "Your stylist gets to work while you relax with a coffee and good music.",
    time: "45 to 180 minutes",
  },
  {
    step: "Step 04",
    title: "Finish",
    description:
      "Leave with a styling tip, the right products and a rebook date that suits you.",
    time: "5 minutes",
  },
] as const;

export const CLIENT_REVIEWS = [
  {
    headline: "Best fade in Melbourne",
    quote:
      "I have been to a lot of barbers. Mateo is the first one who asked how I actually wear my hair before picking up the clippers.",
    author: "Daniel Okafor",
    shortAuthor: "Daniel O.",
    detail: "Skin fade with Mateo",
  },
  {
    headline: "My colour has never looked this soft",
    quote:
      "Elena transformed my brassy lengths into the softest dimensional brunette. Three months later the grow-out still looks intentional.",
    author: "Sofia Rossi",
    shortAuthor: "Sofia R.",
    detail: "Balayage with Elena",
  },
  {
    headline: "They actually listen",
    quote:
      "Ten full minutes talking through my daily routine before a single scissor touched my hair. Calm, honest, and zero hard sell.",
    author: "Priya Kapoor",
    shortAuthor: "Priya K.",
    detail: "Long layers with Mei",
  },
  {
    headline: "Curls finally done right",
    quote:
      "Liam cut my curls dry, piece by piece, and taught me how to diffuse them in five minutes. Easily the best cut I have ever had.",
    author: "Leah Miller",
    shortAuthor: "Leah M.",
    detail: "Curl reshape with Liam",
  },
  {
    headline: "Calm, kind and so skilled",
    quote:
      "Great Fitzroy coffee, warm architectural light, gender-neutral pricing, and a team that genuinely cares about craft.",
    author: "Mina Lin",
    shortAuthor: "Mina L.",
    detail: "Signature cut with Mei",
  },
] as const;

export const KOVA_FAQS = [
  {
    question: "Do you charge differently for men and women?",
    answer:
      "No. Our prices are set strictly by the service, the length of your hair and the time it takes, never by gender.",
  },
  {
    question: "How do I book an appointment?",
    answer:
      "Use the booking request form on this page or call our Fitzroy studio directly. We confirm every online request within the hour during studio hours.",
  },
  {
    question: "Do you take walk-ins?",
    answer:
      "Yes — we keep a rotating chair open for walk-in cuts, fades, and beard trims Tuesday through Friday. Calling ahead helps us hold the next slot for you.",
  },
  {
    question: "How long does a colour appointment take?",
    answer:
      "A gloss or grey blend takes 35–45 minutes, a global tint takes around 90 minutes, and a full hand-painted balayage takes 2.5 to 3 hours including consultation and styling.",
  },
  {
    question: "Which products do you use?",
    answer:
      "We stock professional, low-tox, cruelty-free colour and botanical care formulated without harsh ammonia or heavy silicones.",
  },
  {
    question: "What is your cancellation policy?",
    answer:
      "Free rescheduling or cancellation up to 24 hours before your chair time. Late cancellations within 24 hours incur a 50% booking fee.",
  },
] as const;
