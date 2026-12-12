export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  summary: string;
  deliverables: string;
  featured?: boolean;
  iconName: 'sparkles' | 'video' | 'layout' | 'palette' | 'printer' | 'globe';
}

export interface PackageItem {
  id: string;
  name: string;
  duration: string;
  scopeLabel: string;
  summary: string;
  deliverables: string[];
  highlighted?: boolean;
}

export type PortfolioCategory = 'All' | 'AI Ads' | 'Reels' | 'Posters/Design';

export interface PortfolioScene {
  timecode: string;
  caption: string;
  visualFocus: string;
  accentTone: string;
}

export interface PortfolioItem {
  id: string;
  title: string;
  client: string;
  location: string;
  category: Exclude<PortfolioCategory, 'All'>;
  format: string;
  duration: string;
  isVideo: boolean;
  outcome: string;
  palette: {
    bg: string;
    surface: string;
    accent: string;
    ink: string;
  };
  scenes: PortfolioScene[];
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  business: string;
  location: string;
  serviceUsed: string;
  metric: string;
  quote: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  timing: string;
  description: string;
}

export const AGENCY_CONTACT = {
  brandDisplay: 'thespoilerz.Media',
  legalName: 'The Spoilers Media',
  domain: 'spoilerzmedia.com',
  tagline: 'Spoil the trends. Set the next one.',
  addressLine1: 'Office No. 123, J7 Building',
  addressLine2: 'MVHS D-17/2, Islamabad',
  fullAddress: 'Office No. 123, J7 Building, MVHS D-17/2, Islamabad',
  instagramHandle: '@thespoilerz.media',
  instagramUrl: 'https://instagram.com/thespoilerz.media',
  whatsappNumberRaw: '923130500606',
  whatsappDisplay: '+92 313 0500606',
  emailDisplay: 'hello@spoilerzmedia.com',
  mapsUrl: 'https://maps.google.com/?q=J7+Building+MVHS+D-17/2+Islamabad',
  mapsEmbedUrl:
    'https://www.google.com/maps?q=J7+Building+MVHS+D-17/2+Islamabad&output=embed',
};

export function buildWhatsAppUrl(message?: string): string {
  const defaultMsg =
    "Hi The Spoilers Media! I'm interested in your ads/content services.";
  const encoded = encodeURIComponent(message || defaultMsg);
  return `https://wa.me/${AGENCY_CONTACT.whatsappNumberRaw}?text=${encoded}`;
}

export const HERO_REEL_FRAMES = [
  {
    id: 'ai-ad',
    label: 'Commercial AI Ad · 0:25',
    title: 'Global Hospitality & QSR Spot',
    location: 'High-Converting Ad Funnels',
    headline: 'Cinema-grade product motion built for mobile feeds',
    specs: '9:16 Vertical · AI Motion + Voiceover · 48h Turnaround',
  },
  {
    id: 'reel-prod',
    label: 'Video Production · 0:35',
    title: 'Lifestyle & Roastery Campaign Reel',
    location: 'Global E-Commerce & Hospitality',
    headline: 'Dynamic 4K production with beat-synced color grading',
    specs: 'Short-Form Reel · Sound Design · Multi-Platform Export',
  },
  {
    id: 'print-brand',
    label: 'Branding & Print · Complete Kit',
    title: 'Storefront Signage & Packaging',
    location: 'Worldwide Delivery · Print Ready',
    headline: 'From vector logo lockup to large-format signage and apparel',
    specs: 'Logo Suite · Signage & Packaging · Custom Apparel',
  },
  {
    id: 'web-launch',
    label: 'Web & App · Mobile-First',
    title: 'Direct-to-Consumer Funnel Build',
    location: 'Global E-Commerce & Startups',
    headline: 'Fast-loading pages wired straight to instant lead capture',
    specs: 'Under 3s Mobile Load · Worldwide Delivery · SEO Ready',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'ai-ads',
    number: '01',
    title: 'AI Ads',
    summary:
      'High-converting AI commercials and demo ads engineered to stop thumbs on Instagram Reels, TikTok, and paid social feeds without heavy studio overhead.',
    deliverables: 'Scriptwriting · AI visual synthesis · Voiceover & sound mix',
    featured: true,
    iconName: 'sparkles',
  },
  {
    id: 'video-reels',
    number: '02',
    title: 'Video Production & Reels',
    summary:
      'Scroll-stopping Instagram/TikTok reels and brand films crafted for hospitality groups, direct-to-consumer brands, and scaling startups.',
    deliverables: '4K production · Dynamic pacing · Color grading & captions',
    featured: true,
    iconName: 'video',
  },
  {
    id: 'social-posts',
    number: '03',
    title: 'Social Media Posts & Design',
    summary:
      'Consistent monthly creatives, product highlights, promotional carousels, and campaign visuals designed for crisp mobile legibility.',
    deliverables: 'Feed posts · Story formats · Campaign templates',
    iconName: 'layout',
  },
  {
    id: 'branding-logo',
    number: '04',
    title: 'Branding & Logo',
    summary:
      'Complete visual identity, distinctive wordmarks, color systems, and brand guidelines built for ambitious businesses worldwide.',
    deliverables: 'Primary logo · Color & type system · Brand guidelines',
    iconName: 'palette',
  },
  {
    id: 'printing',
    number: '05',
    title: 'Printing',
    summary:
      'Panaflex banners, custom apparel, shop boards, and print-ready packaging designed alongside your digital campaign launch.',
    deliverables: 'Signage & panaflex · Custom shirts · Packaging files',
    iconName: 'printer',
  },
  {
    id: 'web-app',
    number: '06',
    title: 'Web & App Development',
    summary:
      'Modern high-converting websites, digital storefronts, and business apps engineered for fast global loading and lead capture.',
    deliverables: 'Responsive UI · Conversion funnels · Technical SEO setup',
    iconName: 'globe',
  },
];

export const PACKAGES: PackageItem[] = [
  {
    id: 'ai-ad-15',
    name: 'AI Ad (Demo Video)',
    duration: '15 seconds',
    scopeLabel: '48h Turnaround · Custom Quote',
    summary: 'Quick product teaser or offer hook ready for Reels, Stories, and paid social testing.',
    deliverables: [
      '15-second vertical 9:16 export',
      'Hook headline & motion graphics',
      'Licensed background audio',
    ],
  },
  {
    id: 'ai-ad-25',
    name: 'Commercial AI Ad (Starter)',
    duration: '25 seconds',
    scopeLabel: 'Conversion Spot · Custom Quote',
    summary: 'Focused conversion ad highlighting your product features, value proposition, and call to action.',
    deliverables: [
      '25-second commercial AI sequence',
      'Scripted voiceover + captions',
      'Reels & TikTok safe margins',
    ],
  },
  {
    id: 'ai-ad-40',
    name: 'Commercial AI Ad (Growth)',
    duration: '40 seconds',
    scopeLabel: 'Full Ad Funnel · Custom Quote',
    summary: 'Full narrative ad spot built for brand storytelling, product launches, and paid Meta or TikTok campaigns.',
    deliverables: [
      '40-second multi-scene production',
      'Custom sound design & voiceover',
      'Vertical 9:16 + Square 1:1 formats',
    ],
    highlighted: true,
  },
  {
    id: 'ai-ad-60',
    name: 'Commercial AI Ad (Pro)',
    duration: '1 minute',
    scopeLabel: 'Flagship Film · Custom Quote',
    summary: 'Extended launch film for flagship openings, real estate showcases, and global SaaS or product explainers.',
    deliverables: [
      '60-second flagship AI commercial',
      'Full script & storyboard direction',
      'All aspect ratios for web & social',
    ],
  },
  {
    id: 'social-post',
    name: 'Social Media Post Design',
    duration: 'Campaign Creative',
    scopeLabel: 'On-Demand or Monthly · Custom Quote',
    summary: 'Clean, brand-aligned graphic design for daily deals, product drops, or multi-slide carousels.',
    deliverables: [
      '1080x1350 feed + 1080x1920 story',
      'Crisp mobile-first typography',
      'Fast turnaround for active promos',
    ],
  },
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'p-1',
    title: 'Double Smash Launch Commercial',
    client: 'Buns & Ember',
    location: 'Hospitality & QSR',
    category: 'AI Ads',
    format: '9:16 Commercial AI Ad',
    duration: '0:25',
    isVideo: true,
    outcome: '+185% direct online & WhatsApp orders in 30 days',
    palette: {
      bg: '#161614',
      surface: '#23231E',
      accent: '#B7D400',
      ink: '#F4F4EF',
    },
    scenes: [
      {
        timecode: '00:00 – 00:08',
        caption: 'Sizzling close-up frame with kinetic lime offer callout',
        visualFocus: 'Macro grill sear & steam motion',
        accentTone: '#B7D400',
      },
      {
        timecode: '00:09 – 00:18',
        caption: 'Split-screen combo reveal with crisp studio voiceover',
        visualFocus: 'Double patty stack + fries drop',
        accentTone: '#E5E5DC',
      },
      {
        timecode: '00:19 – 00:25',
        caption: 'Brand endplate & instant order conversion CTA frame',
        visualFocus: 'Storefront visual & deal lockup',
        accentTone: '#B7D400',
      },
    ],
  },
  {
    id: 'p-2',
    title: 'Morning Pour & Pastry Reel',
    client: 'Kaghan Roastery',
    location: 'Specialty Coffee Brand',
    category: 'Reels',
    format: '4K Brand Reel',
    duration: '0:32',
    isVideo: true,
    outcome: '48,000 organic views in first 10 days',
    palette: {
      bg: '#1A1917',
      surface: '#2A2824',
      accent: '#D4B483',
      ink: '#F4F4EF',
    },
    scenes: [
      {
        timecode: '00:00 – 00:10',
        caption: 'Espresso extraction whip-pan transition at counter',
        visualFocus: 'Handheld gimbal shot + ambient audio',
        accentTone: '#D4B483',
      },
      {
        timecode: '00:11 – 00:22',
        caption: 'Croissant tear & table spread in warm morning light',
        visualFocus: '60fps slow-motion texture detail',
        accentTone: '#F4F4EF',
      },
      {
        timecode: '00:23 – 00:32',
        caption: 'Weekend menu highlight card & brand lockup',
        visualFocus: 'Clean editorial menu slate',
        accentTone: '#B7D400',
      },
    ],
  },
  {
    id: 'p-3',
    title: 'Winter Drop Streetwear Spot',
    client: 'Margalla Thread',
    location: 'Global D2C Apparel',
    category: 'AI Ads',
    format: '9:16 AI Commercial',
    duration: '0:40',
    isVideo: true,
    outcome: 'Sold out 120-hoodie batch in 9 days via social DMs',
    palette: {
      bg: '#111111',
      surface: '#1F1F1F',
      accent: '#B7D400',
      ink: '#F4F4EF',
    },
    scenes: [
      {
        timecode: '00:00 – 00:12',
        caption: 'Heavyweight 420gsm fleece texture reveal in moody architectural backdrop',
        visualFocus: 'AI environment + garment detail',
        accentTone: '#B7D400',
      },
      {
        timecode: '00:13 – 00:28',
        caption: '3 colorway fast cuts synced to percussive beat',
        visualFocus: 'Obsidian, Bone, Olive fit checks',
        accentTone: '#F4F4EF',
      },
      {
        timecode: '00:29 – 00:40',
        caption: 'Size chart & worldwide shipping offer lockup',
        visualFocus: 'Direct checkout sizing guide',
        accentTone: '#B7D400',
      },
    ],
  },
  {
    id: 'p-4',
    title: 'Flagship Signage & Apparel Kit',
    client: 'Al-Noor Optics',
    location: 'Retail & Optical Brand',
    category: 'Posters/Design',
    format: 'Signage + Apparel + Social',
    duration: 'Print & Design',
    isVideo: false,
    outcome: 'Complete storefront & uniform rollout in 7 working days',
    palette: {
      bg: '#EAEAE2',
      surface: '#FFFFFF',
      accent: '#111111',
      ink: '#111111',
    },
    scenes: [
      {
        timecode: 'Item 01',
        caption: '18ft illuminated front fascia panaflex board',
        visualFocus: 'High-contrast street visibility',
        accentTone: '#B7D400',
      },
      {
        timecode: 'Item 02',
        caption: 'Embroidered charcoal polo uniforms for retail staff',
        visualFocus: 'Left-chest wordmark & sleeve tag',
        accentTone: '#111111',
      },
      {
        timecode: 'Item 03',
        caption: '12 launch promo posts for Instagram & WhatsApp broadcast',
        visualFocus: 'Consistent frame catalog layout',
        accentTone: '#B7D400',
      },
    ],
  },
  {
    id: 'p-5',
    title: 'Luxury Residence Walk-Through',
    client: 'J7 Heights Living',
    location: 'Commercial Real Estate',
    category: 'Reels',
    format: 'Vertical Property Reel',
    duration: '0:45',
    isVideo: true,
    outcome: '19 qualified buyer enquiries booked in 2 weeks',
    palette: {
      bg: '#181A18',
      surface: '#252825',
      accent: '#B7D400',
      ink: '#F4F4EF',
    },
    scenes: [
      {
        timecode: '00:00 – 00:15',
        caption: 'Exterior elevation aerial-style architectural opener',
        visualFocus: 'Landmark orientation & scale',
        accentTone: '#B7D400',
      },
      {
        timecode: '00:16 – 00:32',
        caption: 'Living room daylight & panoramic terrace view pan',
        visualFocus: 'Wide architectural interior cut',
        accentTone: '#F4F4EF',
      },
      {
        timecode: '00:33 – 00:45',
        caption: 'Payment plan summary & direct private tour booking card',
        visualFocus: 'Lead capture summary',
        accentTone: '#B7D400',
      },
    ],
  },
  {
    id: 'p-6',
    title: 'Identity & Packaging Posters',
    client: 'Saffron & Salt',
    location: 'Artisan Culinary Brand',
    category: 'Posters/Design',
    format: 'Logo + Packaging + Menu',
    duration: 'Brand Kit',
    isVideo: false,
    outcome: 'Unified takeaway boxes, logo mark, and digital menu',
    palette: {
      bg: '#141414',
      surface: '#21211E',
      accent: '#B7D400',
      ink: '#F4F4EF',
    },
    scenes: [
      {
        timecode: 'Phase 01',
        caption: 'Custom geometric wordmark designed for 1-color box stamping',
        visualFocus: 'Scalable vector emblem',
        accentTone: '#B7D400',
      },
      {
        timecode: 'Phase 02',
        caption: 'Kraft takeaway sleeves & QR table tent cards',
        visualFocus: 'Print-ready dielines',
        accentTone: '#F4F4EF',
      },
      {
        timecode: 'Phase 03',
        caption: 'Mobile QR menu page linked directly to ordering',
        visualFocus: 'Zero-commission direct orders',
        accentTone: '#B7D400',
      },
    ],
  },
  {
    id: 'p-7',
    title: 'Dental Studio Awareness Spot',
    client: 'Margalla Smile Studio',
    location: 'Healthcare & Aesthetics',
    category: 'AI Ads',
    format: '1-Minute Commercial AI Ad',
    duration: '1:00',
    isVideo: true,
    outcome: '42 new patient consultations from Meta ad run',
    palette: {
      bg: '#15181C',
      surface: '#20252B',
      accent: '#B7D400',
      ink: '#F4F4EF',
    },
    scenes: [
      {
        timecode: '00:00 – 00:20',
        caption: 'Clean 3D aligner visualization replacing technical jargon',
        visualFocus: 'Patient-friendly visual demo',
        accentTone: '#B7D400',
      },
      {
        timecode: '00:21 – 00:45',
        caption: '3-step consultation walkthrough with clear care timeline',
        visualFocus: 'Trust & hygiene highlights',
        accentTone: '#F4F4EF',
      },
      {
        timecode: '00:46 – 01:00',
        caption: 'Studio hours & same-day WhatsApp booking prompt',
        visualFocus: 'Appointment conversion endplate',
        accentTone: '#B7D400',
      },
    ],
  },
  {
    id: 'p-8',
    title: 'Seasonal Retail Offer Grid',
    client: 'Apex Retail Hub',
    location: 'Consumer Electronics',
    category: 'Posters/Design',
    format: '10-Post Campaign + Standees',
    duration: 'Campaign',
    isVideo: false,
    outcome: 'Consistent storefront & feed look across 3-week sale',
    palette: {
      bg: '#EFEFEA',
      surface: '#FFFFFF',
      accent: '#111111',
      ink: '#111111',
    },
    scenes: [
      {
        timecode: 'Set 01',
        caption: 'High-legibility offer cards built for mobile social feeds',
        visualFocus: 'Bold typographic hierarchy',
        accentTone: '#B7D400',
      },
      {
        timecode: 'Set 02',
        caption: 'Showroom roll-up standees matching feed creatives',
        visualFocus: 'CMYK print production files',
        accentTone: '#111111',
      },
      {
        timecode: 'Set 03',
        caption: '15s AI teaser loop for weekend flash bundles',
        visualFocus: 'Cross-channel offer consistency',
        accentTone: '#B7D400',
      },
    ],
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't-1',
    name: 'Hamza Qureshi',
    role: 'Founder',
    business: 'Buns & Ember',
    location: 'Hospitality Group',
    serviceUsed: '40s Commercial AI Ad + Menu Posts',
    metric: '+185% Direct Orders in 30 Days',
    quote:
      'Before working with The Spoilers Media, our social posts got casual engagement but barely drove orders. Their 40-second AI commercial and matched menu creatives tripled our weekend enquiries within a month.',
  },
  {
    id: 't-2',
    name: 'Ayesha Tariq',
    role: 'Co-Owner',
    business: 'Kaghan Roastery',
    location: 'Specialty Coffee Brand',
    serviceUsed: 'Brand Reels + Custom Apparel',
    metric: '3.4x Organic Reel Reach in 6 Weeks',
    quote:
      'We used to coordinate separately with a videographer, a graphic designer, and a print vendor. Moving everything to one studio saved us weeks of back-and-forth and gave our brand a unified look.',
  },
  {
    id: 't-3',
    name: 'Bilal Mahmood',
    role: 'Managing Partner',
    business: 'Al-Noor Optics',
    location: 'Retail & Optical Brand',
    serviceUsed: 'Branding, Signage & Landing Page',
    metric: 'Complete Brand & Web Launch in 12 Days',
    quote:
      'They understood our growth goals right away—from designing bold physical signage and packaging to building a fast mobile landing page wired straight to WhatsApp enquiries.',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Brief',
    timing: 'Day 1',
    description:
      'Share your business goals, product details, and target audience from anywhere in the world.',
  },
  {
    number: '02',
    title: 'Concept & Advance',
    timing: '50% Advance',
    description:
      'We lock your script, visual direction, and timeline, with 50% advance payment to begin production.',
  },
  {
    number: '03',
    title: 'Production',
    timing: 'In-House',
    description:
      'Shooting, AI generation, editing, and design execution—all under one roof with zero vendor delays.',
  },
  {
    number: '04',
    title: 'Delivery',
    timing: '50% On Completion',
    description:
      'Final review, revisions, and 50% on completion with ready-to-post digital files or print-ready assets.',
  },
];
