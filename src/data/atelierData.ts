export const assetUrl = (path: string) =>
  `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;

export interface OccasionItem {
  id: string;
  category: 'Daily & Office' | 'Wedding' | 'Party' | 'Farewell' | 'Festive & Ritual';
  eyebrow: string;
  title: string;
  subtitle: string;
  cloth: string;
  mill: string;
  turnaround: string;
  fittings: string;
  image: string;
  detailNote: string;
  startingSpec: string;
}

export interface CraftPillar {
  num: string;
  title: string;
  summary: string;
  telemetry: string;
  detail: string;
}

export interface ProcessStep {
  num: string;
  title: string;
  timing: string;
  description: string;
}

export interface FabricItem {
  id: string;
  tag: string;
  name: string;
  origin: string;
  description: string;
  weight: string;
  season: string;
  swatchHex: string;
  weavePattern: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  featured?: boolean;
  actionLabel?: string;
  actionType?: 'booking' | 'custom' | 'swatches';
}

export const SHOP_INFO = {
  name: 'Mark Man Tailors',
  shortName: 'MARK MAN',
  owner: 'Mahesh Gupta',
  role: 'Master Cutter & Proprietor',
  addressLine1: '119/195, Gumti No. 5, Shop No. 7',
  addressLine2: 'Darshan Purwa, Kanpur - 208012',
  state: 'Uttar Pradesh, India',
  fullAddress:
    '119/195, Gumti No. 5, Shop No. 7, Darshan Purwa, Kanpur - 208012, Uttar Pradesh',
  mapUrl: 'https://maps.app.goo.gl/Pei7Nrmv9ooZg5pW7',
  hours: [
    { day: 'Monday – Saturday', time: '10:30 AM – 8:30 PM' },
    { day: 'Sunday', time: 'By Prior Appointment' },
    { day: 'Public Holidays', time: 'Closed' },
  ],
};

export const IMPORTED_MILLS = [
  { city: 'Biella', country: 'Italy', specialty: 'Super 130s–160s Merino Wool' },
  { city: 'Huddersfield', country: 'England', specialty: 'Barathea & Worsted Suiting' },
  { city: 'County Down', country: 'Ireland', specialty: 'Breathable Pure Irish Linen' },
  { city: 'Como', country: 'Italy', specialty: 'Jacquard & Velvet Evening Cloth' },
  { city: 'Harris', country: 'Scotland', specialty: 'Hand-Woven Heritage Tweed' },
  { city: 'Kyoto', country: 'Japan', specialty: 'Crisp Chambray & Shirting' },
  { city: 'Giza', country: 'Egypt', specialty: 'Extra-Long Staple Cotton' },
];

export const OCCASIONS: OccasionItem[] = [
  {
    id: 'daily-shirt-chino',
    category: 'Daily & Office',
    eyebrow: 'DAILY WEAR',
    title: 'The Atelier Giza Shirt & Pleated Chino',
    subtitle: 'Extra-long staple Giza cotton, hand-turned collar, tapered sand chinos.',
    cloth: 'Giza 87 Cotton & Stretch Twill',
    mill: 'Giza, Egypt',
    turnaround: '5-Day Turnaround',
    fittings: '1 Fitting',
    image: assetUrl('images/occasion-daily.jpg'),
    detailNote: 'Split-yoke shoulder & single-needle 22 SPI side seams for effortless daily drape.',
    startingSpec: 'Ideal for daily business & smart-casual elegance',
  },
  {
    id: 'office-double-breasted',
    category: 'Daily & Office',
    eyebrow: 'OFFICE & BOARDROOM',
    title: 'The Boardroom Double-Breasted',
    subtitle: 'Super 150s Biella wool, sculpted peak lapels, floating horsehair canvas.',
    cloth: 'Super 150s Merino Worsted',
    mill: 'Biella, Italy',
    turnaround: '10 Days',
    fittings: '2 Fittings',
    image: assetUrl('images/occasion-office.jpg'),
    detailNote: 'Full floating canvas chest that molds naturally to your posture over years of wear.',
    startingSpec: 'Built for boardrooms, conferences & formal authority',
  },
  {
    id: 'wedding-zardozi-sherwani',
    category: 'Wedding',
    eyebrow: 'WEDDING',
    title: 'The Ivory Zardozi Sherwani',
    subtitle: 'Hand-loomed raw silk, antique gold zardozi collar, tailored Aligarhi churidar.',
    cloth: 'Pure Mulberry Raw Silk',
    mill: 'Varanasi & Como Trim',
    turnaround: '21 Days',
    fittings: '3 Fittings',
    image: assetUrl('images/occasion-wedding.jpg'),
    detailNote: 'Drafted on a bespoke architectural block so ornate handwork hangs weightlessly.',
    startingSpec: 'Custom groom & royal Baraat commissions',
  },
  {
    id: 'party-velvet-dinner',
    category: 'Party',
    eyebrow: 'PARTY & COCKTAIL',
    title: 'The Midnight Velvet Dinner Jacket',
    subtitle: 'Sapphire Italian cotton-velvet, silk satin shawl lapel, hand-covered buttons.',
    cloth: 'Como Silk-Pile Velvet',
    mill: 'Como, Italy',
    turnaround: '10 Days',
    fittings: '2 Fittings',
    image: assetUrl('images/occasion-party.jpg'),
    detailNote: 'Silk grosgrain facing and mitered interior pockets tuned for evening movement.',
    startingSpec: 'Sangeet nights, receptions & black-tie galas',
  },
  {
    id: 'farewell-three-piece',
    category: 'Farewell',
    eyebrow: 'FAREWELL',
    title: 'The Golden Hour Three-Piece',
    subtitle: 'Super 150s champagne-grey worsted, sculpted lapel waistcoat, silk pocket square.',
    cloth: 'Super 150s Worsted Wool',
    mill: 'Huddersfield, England',
    turnaround: '12 Days',
    fittings: '2 Fittings',
    image: assetUrl('images/occasion-farewell.jpg'),
    detailNote: 'High-armhole bespoke sleeve pitch lets you raise a toast without pulling the jacket.',
    startingSpec: 'Graduation farewells, milestone dinners & tributes',
  },
  {
    id: 'festive-oxblood-kurta',
    category: 'Festive & Ritual',
    eyebrow: 'FESTIVE & RITUAL',
    title: 'The Oxblood Silk Kurta & Nehru',
    subtitle: 'Banarasi raw silk kurta paired with structured woven bandi & antique brass buttons.',
    cloth: 'Banarasi Slub Raw Silk',
    mill: 'Heritage Handloom',
    turnaround: '8 Days',
    fittings: '2 Fittings',
    image: assetUrl('images/occasion-festive.jpg'),
    detailNote: 'Reinforced mandarin collar and breathable cupro lining for all-day festive comfort.',
    startingSpec: 'Puja rituals, Diwali, engagements & family celebrations',
  },
];

export const CRAFT_PILLARS: CraftPillar[] = [
  {
    num: '01',
    title: 'Hand-felled lapels',
    summary: 'Each lapel edge is stitched by hand, so it rolls cleanly and keeps its natural arch.',
    telemetry: '340+ invisible pad stitches per lapel',
    detail:
      'Instead of fusing stiff glue that bubbles after dry-cleaning, Mahesh Gupta pad-stitches the under-collar and lapel roll by hand for a soft, three-dimensional curve.',
  },
  {
    num: '02',
    title: 'Floating canvas construction',
    summary: 'Horsehair and natural camel-hair canvas shape the chest and never delaminate.',
    telemetry: 'Zero chemical fusing · 100% breathable drape',
    detail:
      'Our suspended canvas floats freely between the outer imported wool and Bemberg lining, adapting to your shoulder slope and breathing effortlessly in Indian summers.',
  },
  {
    num: '03',
    title: 'Hand-worked buttonholes',
    summary: 'Every buttonhole is cut and silk-twisted by hand so it never frays or loosens.',
    telemetry: 'Silk twist gimp · 18 min per buttonhole',
    detail:
      'Working surgeon cuffs and hand-finished Milanese lapel buttonholes give an unmistakable hallmark of true bespoke tailoring you can feel every time you button up.',
  },
  {
    num: '04',
    title: 'Bar-tacked stress points',
    summary: 'Pockets, vents, and trouser forks are reinforced so the cloth outlasts decades.',
    telemetry: '22 SPI lock-stitching & silk bar-tacks',
    detail:
      'High-tension seams are hand bar-tacked and finished with generous 2-inch interior inlays, allowing effortless future alterations as life evolves.',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    num: '01',
    title: 'Private Consultation',
    timing: 'DAY 1',
    description:
      'Share the occasion, setting, and personal silhouette you envision. Visit our Gumti No. 5 atelier or request a call directly with Mahesh Gupta.',
  },
  {
    num: '02',
    title: 'Measure & Posture Map',
    timing: 'DAY 1–2',
    description:
      'Over 30 anatomical measurements plus shoulder slope, chest balance, and stance notes so the garment moves naturally with how you stand.',
  },
  {
    num: '03',
    title: 'Select Imported Cloth',
    timing: 'DAY 2–4',
    description:
      'Inspect over 45 imported European, British, and Japanese bolts in natural light—from Biella Super 150s wool to crisp Irish linen and pure silk.',
  },
  {
    num: '04',
    title: 'First Basted Fitting',
    timing: 'WEEK 2',
    description:
      'Step into the chalk-marked basted canvas. We refine collar hug, shoulder pitch, waist suppression, and trouser break live in the mirror.',
  },
  {
    num: '05',
    title: 'Hand-Finish & Press',
    timing: 'WEEK 3',
    description:
      'Lining, Milanese buttonholes, horn buttons, and steam-shaping are completed by hand. You inspect every seam before final sign-off.',
  },
  {
    num: '06',
    title: 'Delivered with Care Card',
    timing: 'WEEK 3–4',
    description:
      'Presented in a breathable cotton garment bag with cedar hanger, care instructions, and our complimentary 1-year fit adjustment promise.',
  },
];

export const IMPORTED_FABRICS: FabricItem[] = [
  {
    id: 'biella-wool',
    tag: 'SIGNATURE',
    name: 'Super 150s Merino Wool',
    origin: 'BIELLA, ITALY',
    description:
      'Silky hand-feel, natural crease recovery, and breathable drape for year-round suits and bandhgalas.',
    weight: '260 g/m²',
    season: 'All-Season',
    swatchHex: '#232832',
    weavePattern: 'Twill Worsted',
  },
  {
    id: 'irish-linen',
    tag: 'SUMMER EDIT',
    name: 'Pure County Down Linen',
    origin: 'COUNTY DOWN, IRELAND',
    description:
      'Slub-textured, airy, and softer with every press. Tailored for summer jackets, resort shirts, and kurtas.',
    weight: '185 g/m²',
    season: 'Spring & Summer',
    swatchHex: '#DFD7C8',
    weavePattern: 'Plain Open Weave',
  },
  {
    id: 'huddersfield-barathea',
    tag: 'EVENING & FORMAL',
    name: 'Huddersfield Worsted & Barathea',
    origin: 'HUDDERSFIELD, ENGLAND',
    description:
      'Crisp British structure that holds razor-sharp pleats and sculptural shoulders through marathon weddings.',
    weight: '310 g/m²',
    season: 'Formal & Winter',
    swatchHex: '#484542',
    weavePattern: 'Pebble Barathea',
  },
  {
    id: 'harris-tweed',
    tag: 'WINTER HERITAGE',
    name: 'Hand-Woven Harris Tweed',
    origin: 'OUTER HEBRIDES, SCOTLAND',
    description:
      'Richly flecked heirloom wool woven on island looms for country blazers, overcoats, and winter waistcoats.',
    weight: '400 g/m²',
    season: 'Autumn & Winter',
    swatchHex: '#5B4636',
    weavePattern: 'Herringbone',
  },
];

export const CONFIGURATOR_SILHOUETTES = [
  {
    id: 'bandhgala',
    name: 'Royal Bandhgala',
    baseDays: 10,
    fittings: 2,
    tag: 'SIGNATURE',
    nativeShade: 'midnight',
    nativeCloth: 'biella-150',
    nativeLapel: 'mandarin',
    photo: assetUrl('images/studio-bandhgala.jpg'),
    fitNote: 'High-armhole structured shoulder with hand-padded mandarin collar.',
  },
  {
    id: 'double-breasted',
    name: 'Double-Breasted Suit',
    baseDays: 12,
    fittings: 2,
    tag: 'EXECUTIVE',
    nativeShade: 'charcoal',
    nativeCloth: 'huddersfield',
    nativeLapel: 'peak',
    photo: assetUrl('images/studio-double-breasted.jpg'),
    fitNote: '6×2 Savile button stance with sweeping peak lapels & twin vents.',
  },
  {
    id: 'sherwani',
    name: 'Ivory Zardozi Sherwani',
    baseDays: 21,
    fittings: 3,
    tag: 'WEDDING',
    nativeShade: 'ivory',
    nativeCloth: 'banarasi-silk',
    nativeLapel: 'mandarin',
    photo: assetUrl('images/studio-sherwani.jpg'),
    fitNote: 'Full architectural block cut to carry intricate hand-embroidery effortlessly.',
  },
  {
    id: 'velvet-dinner',
    name: 'Midnight Velvet Dinner Jacket',
    baseDays: 10,
    fittings: 2,
    tag: 'PARTY',
    nativeShade: 'velvet',
    nativeCloth: 'como-velvet',
    nativeLapel: 'shawl',
    photo: assetUrl('images/studio-velvet-dinner.jpg'),
    fitNote: 'Italian silk-pile velvet with continuous silk satin shawl facing.',
  },
  {
    id: 'three-piece',
    name: 'Three-Piece Suit',
    baseDays: 12,
    fittings: 2,
    tag: 'FAREWELL',
    nativeShade: 'sand',
    nativeCloth: 'huddersfield',
    nativeLapel: 'notch',
    photo: assetUrl('images/studio-three-piece.jpg'),
    fitNote: 'Lapelled horseshoe waistcoat beneath a lightly roped tailored jacket.',
  },
  {
    id: 'nehru-kurta',
    name: 'Nehru Jacket & Kurta',
    baseDays: 7,
    fittings: 1,
    tag: 'FESTIVE',
    nativeShade: 'oxblood',
    nativeCloth: 'banarasi-silk',
    nativeLapel: 'mandarin',
    photo: assetUrl('images/studio-nehru-kurta.jpg'),
    fitNote: 'Contoured waist suppression with antique brass buttons & crisp cuff pitch.',
  },
];

export const CONFIGURATOR_CLOTHS = [
  {
    id: 'biella-150',
    name: 'Biella Super 150s Wool',
    origin: 'Biella, Italy',
    gsm: '260 GSM',
    drape: 'Fluid & Breathable',
    weave: '2/2 Diagonal Twill',
    yarn: '15.5 Micron Australian Merino',
    season: 'All-Season · Year-Round',
    care: 'Steam & Cedar Rest',
    macroImage: assetUrl('images/macro-biella-150.jpg'),
    sheen: 'Subtle Matte Worsted Lustre',
  },
  {
    id: 'huddersfield',
    name: 'Huddersfield Worsted',
    origin: 'Huddersfield, England',
    gsm: '310 GSM',
    drape: 'Crisp Architectural',
    weave: 'Pebble Barathea & Hopsack',
    yarn: '2-Ply High-Twist English Wool',
    season: 'Formal & Autumn/Winter',
    care: 'Brush & Steam Press',
    macroImage: assetUrl('images/macro-huddersfield.jpg'),
    sheen: 'Structured Architectural Matte',
  },
  {
    id: 'irish-linen',
    name: 'County Down Linen',
    origin: 'County Down, Ireland',
    gsm: '185 GSM',
    drape: 'Airy Summer Texture',
    weave: 'Open Plain Slub Weave',
    yarn: 'Long-Staple Irish Flax',
    season: 'Spring & Indian Summer',
    care: 'Gentle Cold Steam',
    macroImage: assetUrl('images/macro-irish-linen.jpg'),
    sheen: 'Natural Crisp Organic Slub',
  },
  {
    id: 'como-velvet',
    name: 'Como Silk-Pile Velvet',
    origin: 'Como, Italy',
    gsm: '340 GSM',
    drape: 'Deep Evening Lustre',
    weave: 'Dense Cut-Pile Velvet',
    yarn: '82% Cotton / 18% Mulberry Silk',
    season: 'Evening Gala & Winter',
    care: 'Low-Moisture Velvet Brush',
    macroImage: assetUrl('images/macro-como-velvet.jpg'),
    sheen: 'Rich Directional Plush Sheen',
  },
  {
    id: 'banarasi-silk',
    name: 'Banarasi Raw Silk',
    origin: 'Varanasi, India',
    gsm: '220 GSM',
    drape: 'Regal Structured Sheen',
    weave: 'Handloom Slub Plain Weave',
    yarn: 'Pure Degummed Mulberry Silk',
    season: 'Wedding & Festive Rituals',
    care: 'Dry Clean & Muslin Wrap',
    macroImage: assetUrl('images/macro-banarasi-silk.jpg'),
    sheen: 'Luminous Handloom Silk Slub',
  },
];

export const CONFIGURATOR_SHADES = [
  { id: 'midnight', name: 'Midnight Indigo', hex: '#1B2432', tintHex: '#22334D', silhouetteId: 'bandhgala' },
  { id: 'charcoal', name: 'Savile Charcoal', hex: '#373634', tintHex: '#3B3A39', silhouetteId: 'double-breasted' },
  { id: 'ivory', name: 'Champagne Ivory', hex: '#EDE6D6', tintHex: '#EFE6D5', silhouetteId: 'sherwani' },
  { id: 'velvet', name: 'Midnight Sapphire', hex: '#0F1B2E', tintHex: '#152540', silhouetteId: 'velvet-dinner' },
  { id: 'sand', name: 'Travertine Sand', hex: '#C7B89E', tintHex: '#CEBEA3', silhouetteId: 'three-piece' },
  { id: 'oxblood', name: 'Heritage Oxblood', hex: '#5E2128', tintHex: '#6F222C', silhouetteId: 'nehru-kurta' },
];

export const CONFIGURATOR_LAPELS = [
  {
    id: 'peak',
    name: 'Sculpted Peak Lapel',
    note: 'Broad commanding shoulder line',
    width: '9.5 cm Peak Gorge',
    stitch: 'Hand Pick-Stitched Edge',
    silhouetteId: 'double-breasted',
  },
  {
    id: 'mandarin',
    name: 'Hand-Stitched Mandarin',
    note: 'Clean regal neck collar',
    width: '3.8 cm Contoured Stand',
    stitch: 'Floating Collar Interlining',
    silhouetteId: 'bandhgala',
  },
  {
    id: 'shawl',
    name: 'Silk Satin Shawl',
    note: 'Continuous evening curve',
    width: '8.2 cm Rolled Curve',
    stitch: 'Mitered Silk Facing',
    silhouetteId: 'velvet-dinner',
  },
  {
    id: 'notch',
    name: 'Classic Savile Notch',
    note: 'Timeless everyday versatility',
    width: '8.5 cm Balanced Notch',
    stitch: '340+ Pad Stitches',
    silhouetteId: 'three-piece',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'bespoke-suits',
    title: 'Full Bespoke Suits & Bandhgalas',
    description:
      'Drafted from a blank paper pattern exclusively to your posture. Multiple live basted fittings for zero-compromise balance.',
    actionLabel: 'Book bespoke fitting',
    actionType: 'booking',
  },
  {
    id: 'made-to-measure',
    title: 'Made-to-Measure Tailoring',
    description:
      'Our refined house blocks tuned to 30+ personal measurements—delivering sharp tailored precision on accelerated timelines.',
    actionLabel: 'Schedule consultation',
    actionType: 'booking',
  },
  {
    id: 'custom-stitch',
    title: 'Custom Stitch Design Brief',
    description:
      'Bring a sketch, Pinterest look, or heirloom reference. We source the exact imported cloth, draft the cut, and stitch it to order.',
    featured: true,
    actionLabel: 'Send custom brief',
    actionType: 'custom',
  },
  {
    id: 'wedding-trousseau',
    title: 'Wedding & Family Trousseau',
    description:
      'Coordinated sherwanis, bandhgalas, and cocktail suits for the groom, father, and groomsmen under one master cutter.',
    actionLabel: 'Plan group order',
    actionType: 'booking',
  },
  {
    id: 'alterations',
    title: 'Master Alterations & Re-Cut',
    description:
      'Re-proportion shoulders, taper trousers, or re-line heirloom jackets—even garments originally stitched elsewhere.',
    actionLabel: 'Book fitting slot',
    actionType: 'booking',
  },
  {
    id: 'garment-care',
    title: 'Seasonal Care & Swatch Advisory',
    description:
      'Steam-shaping, cedar storage prep, and curated imported fabric recommendations matched to your build and season.',
    actionLabel: 'Request swatches',
    actionType: 'swatches',
  },
];

export const CLIENT_NOTES = [
  {
    quote:
      'Three weddings in my family, one tailor. Mahesh ji cut my son’s sherwani and my bandhgala so cleanly they felt weightless from morning pheras till midnight.',
    author: 'Vikramaditya Tiwari',
    context: "Groom's Father · Civil Lines, Kanpur",
    garment: 'Ivory Sherwani & Bandhgala',
  },
  {
    quote:
      'I walked into Gumti No. 5 wanting any navy blazer. Mahesh Gupta showed me why Biella Super 150s drapes better on sloped shoulders—every stitch proved him right.',
    author: 'Aditya Malhotra',
    context: 'Director · Kanpur & New Delhi',
    garment: 'Double-Breasted Wool Suit',
  },
  {
    quote:
      'Sent a custom reference photo for my college farewell three-piece. The shawl waistcoat, pick-stitched lapels, and fitting timeline were flawless.',
    author: 'Raghavendra Singhania',
    context: 'Graduating Batch · Farewell 2025',
    garment: 'Champagne Three-Piece',
  },
];

export const ATELIER_FAQS = [
  {
    q: 'Where is Mark Man Tailors (Markman Tailors) located in Kanpur?',
    a: 'Mark Man Tailors is located at 119/195, Gumti No. 5, Shop No. 7, Darshan Purwa, Kanpur - 208012, Uttar Pradesh, led by Proprietor and Master Cutter Mahesh Gupta.',
  },
  {
    q: 'How long does it take to stitch a bespoke suit, bandhgala, or wedding sherwani?',
    a: 'Daily Giza cotton shirts and chinos typically complete in 5 days (1 fitting). Double-breasted suits, bandhgalas, and three-piece suits take 10 to 12 days (2 fittings), while custom zardozi wedding sherwanis are crafted over 21 days with 3 basted fittings.',
  },
  {
    q: 'Can I bring my own design photo or custom stitch reference?',
    a: 'Yes. Through our Custom Stitch Query form or in-atelier consultation, you can upload a photograph, Pinterest look, or sketch. Mahesh Gupta recommends matching imported cloth bolts, lapel proportions, and a clear fitting timeline before cutting.',
  },
  {
    q: 'Which imported fabric mills are available at Mark Man Tailors?',
    a: 'Our Gumti No. 5 showroom stocks bolts sourced from Biella, Italy (Super 130s–160s Merino wool), Huddersfield, England (barathea and worsted suiting), County Down, Ireland (pure linen), Como silk-velvet, Harris Tweed, Kyoto shirting, and Egyptian Giza cotton.',
  },
  {
    q: 'What are the atelier hours and how do I book a fitting appointment?',
    a: 'The atelier is open Monday to Saturday from 10:30 AM to 8:30 PM, and Sundays by prior appointment. You can reserve a real-time In-Atelier Fitting, Design Consultation, or Video Consultation directly online through our booking calendar.',
  },
];
