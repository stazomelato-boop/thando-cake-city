export type SeasonId = 'spring-summer' | 'autumn-winter' | 'festive' | 'year-round';

export type GalleryCategory = 'All' | 'Weddings' | 'Celebrations' | 'Seasonal' | 'Chocolate';

export type SocialPlatform = 'All' | 'Instagram' | 'TikTok' | 'Facebook';

export interface SeasonConfig {
  id: SeasonId;
  name: string;
  shortName: string;
  period: string;
  multiplier: number;
  adjustmentLabel: string;
  summary: string;
  featuredIngredients: string[];
  leadTimeDays: number;
}

export interface CakeTier {
  id: string;
  name: string;
  dimensions: string;
  serves: string;
  basePrice: number;
  summary: string;
  recommendedFor: string;
}

export interface CakeFlavour {
  id: string;
  name: string;
  notes: string;
  surcharge: number;
  bestSeason: SeasonId | 'all';
}

export interface CakeFinish {
  id: string;
  name: string;
  description: string;
  surcharge: number;
}

export interface DietaryOption {
  id: 'standard' | 'eggless' | 'gluten-free' | 'vegan';
  name: string;
  surcharge: number;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'All'>;
  seasonId: SeasonId;
  tierId: string;
  flavourId: string;
  finishId: string;
  serves: string;
  image: string;
  alt: string;
  description: string;
  featured?: boolean;
}

export interface SocialComment {
  id: string;
  author: string;
  text: string;
  timeAgo: string;
}

export interface SocialPost {
  id: string;
  platform: Exclude<SocialPlatform, 'All'>;
  handle: string;
  dateLabel: string;
  image: string;
  alt: string;
  caption: string;
  tags: string[];
  likes: number;
  comments: SocialComment[];
  linkedPreset: {
    tierId: string;
    flavourId: string;
    finishId: string;
    seasonId: SeasonId;
    styleNote: string;
  };
}

export const IMAGES = {
  heroSignature: '/src/assets/images/hero_signature_cake_1795506778687.jpg',
  weddingFloral: '/src/assets/images/cake_wedding_floral_1795506778322.jpg',
  chocolateGanache: '/src/assets/images/cake_chocolate_ganache_1795506778017.jpg',
  citrusSummer: '/src/assets/images/cake_citrus_summer_1795506778202.jpg',
  festiveSpice: '/src/assets/images/cake_festive_spice_1795506777405.jpg',
  atelierCraft: '/src/assets/images/cake_atelier_craft_1795506779981.jpg',
} as const;

export const SEASONS: SeasonConfig[] = [
  {
    id: 'spring-summer',
    name: 'Spring & Summer Floral',
    shortName: 'Spring & Summer',
    period: 'September – February',
    multiplier: 1.05,
    adjustmentLabel: '+5% fresh seasonal floral & orchard fruit sourcing',
    summary:
      'Light sponge structures layered with elderflower syrup, toasted Sicilian pistachio, citrus curd, and locally grown edible blooms.',
    featuredIngredients: ['Blood Orange & Elderflower', 'Iranian Pistachio', 'Fresh Raspberries', 'Garden Roses'],
    leadTimeDays: 4,
  },
  {
    id: 'autumn-winter',
    name: 'Autumn & Winter Harvest',
    shortName: 'Autumn & Winter',
    period: 'March – August',
    multiplier: 1.0,
    adjustmentLabel: 'Standard studio harvest pricing',
    summary:
      'Velvety Belgian dark chocolate ganache, poached orchard pears, roasted Piedmont hazelnuts, dark figs, and brown-butter sponges.',
    featuredIngredients: ['70% Belgian Cocoa', 'Black Mission Figs', 'Roasted Hazelnut Praline', 'Spiced Pear'],
    leadTimeDays: 3,
  },
  {
    id: 'festive',
    name: 'Festive Holiday Peak',
    shortName: 'Festive Holiday',
    period: '15 November – 5 January',
    multiplier: 1.15,
    adjustmentLabel: '+15% peak holiday studio calendar & specialty garnish',
    summary:
      'Rich celebration centres featuring spiced plum compote, velvet cocoa layers, sugared cranberries, and slow-infused Madagascar vanilla.',
    featuredIngredients: ['Spiced Plum & Star Anise', 'Sugared Cranberries', 'Madagascar Vanilla', 'Dark Berry Glaze'],
    leadTimeDays: 7,
  },
  {
    id: 'year-round',
    name: 'Classic Studio Menu',
    shortName: 'Year-Round Classic',
    period: 'Available All Year',
    multiplier: 0.95,
    adjustmentLabel: '-5% signature house-recipe weekday value',
    summary:
      'Our dependable atelier favourites baked fresh daily using cultured farm butter, free-range eggs, and timeless Swiss meringue finishes.',
    featuredIngredients: ['Cultured Vanilla Bean', 'Salted Caramel', 'Classic Red Velvet', 'Dark Espresso'],
    leadTimeDays: 3,
  },
];

export const CAKE_TIERS: CakeTier[] = [
  {
    id: 'petite-6',
    name: 'Petite Single Tier (6-inch)',
    dimensions: '15 cm diameter · 4 layers tall',
    serves: '10 – 14 guests',
    basePrice: 820,
    summary: 'Intimate dinner gatherings, milestone birthdays, and refined gift tables.',
    recommendedFor: 'Intimate dinners',
  },
  {
    id: 'celebration-8',
    name: 'Celebration Single Tier (8-inch)',
    dimensions: '20 cm diameter · 4 layers tall',
    serves: '20 – 28 guests',
    basePrice: 1280,
    summary: 'Our most requested single-tier centrepiece with generous height and clean lines.',
    recommendedFor: 'Birthdays & showers',
  },
  {
    id: 'two-tier',
    name: 'Two-Tier Bespoke (6" + 8")',
    dimensions: '15 cm + 20 cm stacked tiers',
    serves: '38 – 48 guests',
    basePrice: 2450,
    summary: 'Sculptural two-tier presence ideal for engagements, anniversaries, and studio launches.',
    recommendedFor: 'Engagements & parties',
  },
  {
    id: 'three-tier-wedding',
    name: 'Three-Tier Wedding Centerpiece (5" + 7" + 9")',
    dimensions: '13 cm + 18 cm + 23 cm stacked tiers',
    serves: '85 – 110 guests',
    basePrice: 4600,
    summary: 'Architectural tiered wedding cake with internal dowelling and custom venue setup.',
    recommendedFor: 'Weddings & galas',
  },
  {
    id: 'tasting-suite',
    name: 'Artisan Cupcake & Petit Gateaux Suite (24 pcs)',
    dimensions: '24 individually dressed pastries',
    serves: '24 guests',
    basePrice: 960,
    summary: 'Hand-piped buttercream and seasonal curd pastries boxed in linen-textured keepsakes.',
    recommendedFor: 'Office & bridal mornings',
  },
];

export const CAKE_FLAVOURS: CakeFlavour[] = [
  {
    id: 'vanilla-fig',
    name: 'Madagascar Vanilla Bean & Roasted Fig',
    notes: 'Cultured butter sponge, roasted black fig compote, mascarpone Swiss meringue.',
    surcharge: 0,
    bestSeason: 'autumn-winter',
  },
  {
    id: 'pistachio-citrus',
    name: 'Pistachio, Lemon Elderflower & Blood Orange',
    notes: 'Toasted pistachio crumb, bright elderflower soak, whipped mascarpone cream.',
    surcharge: 140,
    bestSeason: 'spring-summer',
  },
  {
    id: 'belgian-ganache',
    name: '70% Belgian Dark Chocolate & Hazelnut Pear',
    notes: 'Deep cocoa sponge, roasted Piedmont praline crunch, glossy dark ganache.',
    surcharge: 120,
    bestSeason: 'autumn-winter',
  },
  {
    id: 'festive-plum',
    name: 'Spiced Plum, Cocoa Velvet & Cranberry',
    notes: 'Warm cinnamon-clove velvet sponge, plum berry reduction, tangy cream cheese icing.',
    surcharge: 160,
    bestSeason: 'festive',
  },
  {
    id: 'white-rose-almond',
    name: 'Toasted Almond, White Chocolate & Raspberry',
    notes: 'Velvety almond sponge, tart raspberry preserve, silky white chocolate buttercream.',
    surcharge: 90,
    bestSeason: 'all',
  },
];

export const CAKE_FINISHES: CakeFinish[] = [
  {
    id: 'smooth-swiss',
    name: 'Silky Smooth Swiss Meringue',
    description: 'Razor-sharp contemporary finish in ivory or subtle custom tint.',
    surcharge: 0,
  },
  {
    id: 'pleated-floral',
    name: 'Pleated Texture & Fresh Seasonal Florals',
    description: 'Hand-combed architectural pleats styled with curated fresh stems.',
    surcharge: 380,
  },
  {
    id: 'figs-gold-leaf',
    name: 'Dark Figs, Berries & 24k Edible Gold Leaf',
    description: 'Our signature Thando studio arrangement with fruit and delicate gold leaf.',
    surcharge: 440,
  },
  {
    id: 'mirror-ganache',
    name: 'Glossy Dark Chocolate Ganache Pour',
    description: 'Mirror-smooth bitter chocolate glaze with roasted nuts and cocoa nibs.',
    surcharge: 260,
  },
];

export const DIETARY_OPTIONS: DietaryOption[] = [
  { id: 'standard', name: 'Classic Patisserie (Butter, Eggs, Wheat)', surcharge: 0 },
  { id: 'eggless', name: 'Eggless Formulation', surcharge: 120 },
  { id: 'gluten-free', name: 'Gluten-Free Almond & Rice Flour Blend', surcharge: 180 },
  { id: 'vegan', name: 'Plant-Based Vegan', surcharge: 220 },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-fig-ranunculus',
    title: 'The Fig & Burgundy Ranunculus Tier',
    category: 'Weddings',
    seasonId: 'autumn-winter',
    tierId: 'three-tier-wedding',
    flavourId: 'vanilla-fig',
    finishId: 'figs-gold-leaf',
    serves: '90 guests',
    image: IMAGES.heroSignature,
    alt: 'Three-tier ivory buttercream cake decorated with dark figs, blackberries, burgundy ranunculus, and edible gold leaf on a travertine stand',
    description:
      'Three sculptural ivory Swiss meringue tiers finished with halved black mission figs, deep burgundy ranunculus, blackberries, and subtle 24k gold leaf accents.',
    featured: true,
  },
  {
    id: 'gal-pleated-garden',
    title: 'Pleated Ivory & White Garden Rose',
    category: 'Weddings',
    seasonId: 'spring-summer',
    tierId: 'three-tier-wedding',
    flavourId: 'white-rose-almond',
    finishId: 'pleated-floral',
    serves: '100 guests',
    image: IMAGES.weddingFloral,
    alt: 'Three-tier pleated ivory wedding cake adorned with cascading white garden roses, cosmos blooms, and olive sprigs',
    description:
      'Architectural vertical buttercream pleating paired with cascading white garden roses, airy cosmos blooms, and silvery olive sprigs for sunlit estate weddings.',
    featured: true,
  },
  {
    id: 'gal-belgian-pear',
    title: 'Dark Belgian Ganache & Poached Pear',
    category: 'Chocolate',
    seasonId: 'autumn-winter',
    tierId: 'two-tier',
    flavourId: 'belgian-ganache',
    finishId: 'mirror-ganache',
    serves: '42 guests',
    image: IMAGES.chocolateGanache,
    alt: 'Two-tier glossy dark chocolate ganache cake topped with poached pears, roasted hazelnuts, and bronze cocoa nibs',
    description:
      'Double-tier 70% Belgian cocoa sponge sealed in mirror-smooth dark ganache and crowned with vanilla-poached pears, roasted Piedmont hazelnuts, and bronze cocoa nibs.',
    featured: true,
  },
  {
    id: 'gal-pistachio-orange',
    title: 'Pistachio & Blood Orange Orchard',
    category: 'Seasonal',
    seasonId: 'spring-summer',
    tierId: 'celebration-8',
    flavourId: 'pistachio-citrus',
    finishId: 'smooth-swiss',
    serves: '24 guests',
    image: IMAGES.citrusSummer,
    alt: 'Semi-naked pistachio and elderflower layer cake garnished with candied blood orange slices, crushed pistachios, and fresh raspberries',
    description:
      'Semi-naked lemon elderflower and roasted pistachio sponge layered with whipped mascarpone, candied blood orange wheels, and tart spring raspberries.',
  },
  {
    id: 'gal-festive-plum',
    title: 'Spiced Plum & Cranberry Velvet',
    category: 'Seasonal',
    seasonId: 'festive',
    tierId: 'celebration-8',
    flavourId: 'festive-plum',
    finishId: 'figs-gold-leaf',
    serves: '22 guests',
    image: IMAGES.festiveSpice,
    alt: 'Festive spiced cocoa velvet cake with cream cheese icing, berry glaze drip, frosted cranberries, figs, and rosemary sprigs',
    description:
      'Our December signature: spiced cocoa velvet layers filled with dark plum reduction, frosted in whipped cream cheese, and crowned with sugared cranberries and rosemary.',
  },
  {
    id: 'gal-atelier-floral',
    title: 'Pressed Botanical Celebration Tier',
    category: 'Celebrations',
    seasonId: 'spring-summer',
    tierId: 'two-tier',
    flavourId: 'white-rose-almond',
    finishId: 'pleated-floral',
    serves: '40 guests',
    image: IMAGES.atelierCraft,
    alt: 'Pastry chef piping delicate buttercream details and placing edible botanical flowers onto a two-tier celebration cake in the studio',
    description:
      'Hand-piped botanical two-tier cake adorned with seasonal pansies, lavender, and fresh orchard berries — dressed to order in our Rosebank studio.',
  },
];

export const INITIAL_SOCIAL_POSTS: SocialPost[] = [
  {
    id: 'post-1',
    platform: 'Instagram',
    handle: '@thandoscakecity',
    dateLabel: '2 days ago',
    image: IMAGES.heroSignature,
    alt: 'Three-tier fig and burgundy ranunculus cake photographed before delivery',
    caption:
      'Early Saturday light in the Rosebank studio right before we packed this three-tier Vanilla Bean & Roasted Fig centerpiece for an autumn wedding in Houghton.',
    tags: ['ThandosCakeCity', 'JohannesburgWeddings', 'ArtisanPatisserie'],
    likes: 342,
    comments: [
      {
        id: 'c-101',
        author: 'Naledi K.',
        text: 'The burgundy ranunculus with the fresh figs is unreal. Booking our November tasting this week!',
        timeAgo: '1d ago',
      },
      {
        id: 'c-102',
        author: 'Studio Mokoena',
        text: 'Cleanest buttercream edges in Joburg as always.',
        timeAgo: '18h ago',
      },
    ],
    linkedPreset: {
      tierId: 'three-tier-wedding',
      flavourId: 'vanilla-fig',
      finishId: 'figs-gold-leaf',
      seasonId: 'autumn-winter',
      styleNote: 'Inspired by The Fig & Burgundy Ranunculus Tier (@thandoscakecity)',
    },
  },
  {
    id: 'post-2',
    platform: 'TikTok',
    handle: '@thandoscakecity',
    dateLabel: '4 days ago',
    image: IMAGES.atelierCraft,
    alt: 'Behind the scenes piping buttercream and placing edible blossoms at Thando Cake City',
    caption:
      'Behind the bench: 45 minutes of quiet flower placement and brass spatula work for a Sunday garden brunch two-tier. Fresh organic blooms sourced at 5am.',
    tags: ['CakeStudio', 'BehindTheBake', 'RosebankBakery'],
    likes: 819,
    comments: [
      {
        id: 'c-201',
        author: 'Lerato M.',
        text: 'Could watch you pipe borders all morning. So calming!',
        timeAgo: '3d ago',
      },
    ],
    linkedPreset: {
      tierId: 'two-tier',
      flavourId: 'white-rose-almond',
      finishId: 'pleated-floral',
      seasonId: 'spring-summer',
      styleNote: 'Inspired by Pressed Botanical Studio Reel (@thandoscakecity)',
    },
  },
  {
    id: 'post-3',
    platform: 'Instagram',
    handle: '@thandoscakecity',
    dateLabel: '1 week ago',
    image: IMAGES.citrusSummer,
    alt: 'Spring pistachio and blood orange layer cake on travertine plate',
    caption:
      'Spring & Summer seasonal pricing is now open for bookings. Our Pistachio, Lemon Elderflower & Blood Orange sponge is back on the counter through February.',
    tags: ['SeasonalMenu', 'PistachioCake', 'SpringBaking'],
    likes: 478,
    comments: [
      {
        id: 'c-301',
        author: 'Sipho D.',
        text: 'Ordered this for my mom’s 60th last year — not a single crumb survived.',
        timeAgo: '5d ago',
      },
    ],
    linkedPreset: {
      tierId: 'celebration-8',
      flavourId: 'pistachio-citrus',
      finishId: 'smooth-swiss',
      seasonId: 'spring-summer',
      styleNote: 'Inspired by Pistachio & Blood Orange Orchard (@thandoscakecity)',
    },
  },
  {
    id: 'post-4',
    platform: 'Facebook',
    handle: "Thando's Cake City",
    dateLabel: '1 week ago',
    image: IMAGES.festiveSpice,
    alt: 'Festive spiced plum and cranberry velvet cake sliced on a marble table',
    caption:
      'Festive Holiday calendar notice: Our December custom slots fill quickly. Pre-order the Spiced Plum & Cranberry Velvet cake early to secure your collection window.',
    tags: ['FestiveCakes', 'HolidayPreorder', 'ThandosCakeCity'],
    likes: 264,
    comments: [
      {
        id: 'c-401',
        author: 'Claire V.',
        text: 'Can this be made gluten-free for Christmas Eve? We loved your tasting box!',
        timeAgo: '6d ago',
      },
    ],
    linkedPreset: {
      tierId: 'celebration-8',
      flavourId: 'festive-plum',
      finishId: 'figs-gold-leaf',
      seasonId: 'festive',
      styleNote: 'Inspired by Festive Spiced Plum & Cranberry Velvet',
    },
  },
  {
    id: 'post-5',
    platform: 'Instagram',
    handle: '@thandoscakecity',
    dateLabel: '2 weeks ago',
    image: IMAGES.weddingFloral,
    alt: 'Three-tier pleated ivory wedding cake with white roses',
    caption:
      'Hand-combed pleating on three tiers of toasted almond, raspberry preserve, and white chocolate Swiss meringue. Timeless texture without heavy fondant.',
    tags: ['ModernWeddingCake', 'PleatedButtercream', 'BridalSA'],
    likes: 615,
    comments: [],
    linkedPreset: {
      tierId: 'three-tier-wedding',
      flavourId: 'white-rose-almond',
      finishId: 'pleated-floral',
      seasonId: 'spring-summer',
      styleNote: 'Inspired by Pleated Ivory & White Garden Rose',
    },
  },
  {
    id: 'post-6',
    platform: 'TikTok',
    handle: '@thandoscakecity',
    dateLabel: '3 weeks ago',
    image: IMAGES.chocolateGanache,
    alt: 'Two-tier Belgian chocolate ganache cake with poached pears',
    caption:
      'For the dark chocolate purists: 70% Belgian couverture ganache poured warm over hazelnut praline crunch and topped with cardamom-poached pears.',
    tags: ['DarkChocolateCake', 'GanachePour', 'JoburgFoodie'],
    likes: 530,
    comments: [
      {
        id: 'c-601',
        author: 'Bongani T.',
        text: 'That shine on the ganache is perfection.',
        timeAgo: '2w ago',
      },
    ],
    linkedPreset: {
      tierId: 'two-tier',
      flavourId: 'belgian-ganache',
      finishId: 'mirror-ganache',
      seasonId: 'autumn-winter',
      styleNote: 'Inspired by Dark Belgian Ganache & Poached Pear',
    },
  },
];

export const STUDIO_INFO = {
  name: "Thando's Cake City",
  founder: 'Thando Mokoena',
  addressLine1: '14 Tyrwhitt Avenue, The Courtyard',
  addressLine2: 'Rosebank, Johannesburg, 2196',
  phone: '+27 11 447 2890',
  whatsapp: '+27 82 519 4410',
  email: 'orders@thandoscakecity.co.za',
  instagram: '@thandoscakecity',
  hours: [
    { days: 'Tuesday – Friday', time: '08:30 – 17:30' },
    { days: 'Saturday', time: '08:00 – 14:30' },
    { days: 'Sunday – Monday', time: 'Scheduled wedding deliveries only' },
  ],
};
