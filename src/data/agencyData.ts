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

export interface HeroReelFrame {
  id: string;
  label: string;
  title: string;
  location: string;
  headline: string;
  specs: string;
  videoSrc: string;
  videoFallbacks: string[];
  category: Exclude<PortfolioCategory, 'All'>;
  outcome: string;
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
  videoSrc?: string;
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

export const HERO_REEL_FRAMES: HeroReelFrame[] = [
  {
    id: 'jy-bites',
    label: 'Commercial Reel · 0:15',
    title: 'JY Bites — Short-Form Commercial Reel',
    location: 'Food & Lifestyle Campaign',
    headline:
      'High-energy 15s vertical lifestyle reel engineered to stop scrolls and spark instant appetite.',
    specs: '9:16 Vertical · Commercial Motion · 48h Turnaround',
    videoSrc: '/videos/jy-bites.mp4',
    videoFallbacks: ['/videos/jy-bites.mp4'],
    category: 'Reels',
    outcome: 'High-retention 15s vertical showcase engineered for mobile feeds',
  },
  {
    id: 'turkey-visa',
    label: 'Commercial AI Ad · 0:30',
    title: 'Turkey Study & Visa Campaign Ad',
    location: 'International Education & Mobility',
    headline:
      'Conversion-focused vertical ad spot built to drive global student enquiries and visa consultations.',
    specs: '9:16 Vertical · Voiceover + Captions · Worldwide Delivery',
    videoSrc: '/videos/turkey-study-visa-ad.mp4',
    videoFallbacks: ['/videos/turkey-study-visa-ad.mp4'],
    category: 'AI Ads',
    outcome: 'Engineered to convert high-intent international student enquiries',
  },
  {
    id: 'fj-view',
    label: 'Visual Showcase · 0:30',
    title: 'FJ View — Property & Site Reel',
    location: 'Real Estate & Architectural View',
    headline:
      'Crisp vertical visual reel showcasing architectural elevation, surroundings, and panoramic scale.',
    specs: '9:16 Vertical · Clean Color Grade · Multi-Platform Ready',
    videoSrc: '/videos/fj-view.mp4',
    videoFallbacks: ['/videos/fj-view.mp4'],
    category: 'Reels',
    outcome: 'Built to showcase site atmosphere and drive private buyer viewings',
  },
  {
    id: 'dec-update',
    label: 'Campaign Update · 0:35',
    title: 'December 2024 Campaign Update Reel',
    location: 'Brand & Milestone Storytelling',
    headline:
      'Beat-synced campaign update reel crafted to showcase milestones and keep audiences engaged.',
    specs: '9:16 Vertical · Beat-Synced Edit · Built for Scale',
    videoSrc: '/videos/dec-2024-update.mp4',
    videoFallbacks: ['/videos/dec-2024-update.mp4'],
    category: 'Reels',
    outcome: 'High-retention recap designed for cross-platform social momentum',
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
    id: 'p-0',
    title: 'JY Bites — Food & Lifestyle Reel',
    client: 'Hospitality & Culinary',
    location: 'Short-Form Commercial Reel',
    category: 'Reels',
    format: '9:16 Vertical Commercial Reel',
    duration: '0:15',
    isVideo: true,
    videoSrc: '/videos/jy-bites.mp4',
    outcome: 'Scroll-stopping 15s food and lifestyle spot built for paid & organic reach',
    palette: {
      bg: '#161614',
      surface: '#24241F',
      accent: '#B7D400',
      ink: '#F4F4EF',
    },
    scenes: [
      {
        timecode: '00:00 – 00:04',
        caption: 'High-energy macro opening frame designed to halt fast mobile feeds',
        visualFocus: 'Appetite-first visual hook',
        accentTone: '#B7D400',
      },
      {
        timecode: '00:05 – 00:11',
        caption: 'Tightly cut lifestyle sequence synced to percussive audio hits',
        visualFocus: 'Beat-matched pacing',
        accentTone: '#F4F4EF',
      },
      {
        timecode: '00:12 – 00:15',
        caption: 'Clean brand sign-off built for direct social ordering',
        visualFocus: 'Conversion lockup',
        accentTone: '#B7D400',
      },
    ],
  },
  {
    id: 'p-1',
    title: 'Turkey Study Visa Campaign Ad',
    client: 'International Education',
    location: 'Global Student Mobility',
    category: 'AI Ads',
    format: '9:16 Commercial AI Ad',
    duration: '0:30',
    isVideo: true,
    videoSrc: '/videos/turkey-study-visa-ad.mp4',
    outcome: 'Direct-response study-abroad spot engineered for student consultation leads',
    palette: {
      bg: '#161614',
      surface: '#23231E',
      accent: '#B7D400',
      ink: '#F4F4EF',
    },
    scenes: [
      {
        timecode: '00:00 – 00:10',
        caption: 'Scroll-stopping scholarship & visa eligibility hook',
        visualFocus: 'AI visual opener & kinetic typography',
        accentTone: '#B7D400',
      },
      {
        timecode: '00:11 – 00:22',
        caption: 'Campus lifestyle sequence with guided voiceover',
        visualFocus: '3-step admission breakdown',
        accentTone: '#E5E5DC',
      },
      {
        timecode: '00:23 – 00:30',
        caption: 'Direct consultation booking endplate',
        visualFocus: 'Lead-capture call to action',
        accentTone: '#B7D400',
      },
    ],
  },
  {
    id: 'p-2',
    title: 'December 2024 Campaign Update Reel',
    client: 'Brand & Milestone Recap',
    location: 'Global Digital Campaign',
    category: 'Reels',
    format: '9:16 Brand Update Reel',
    duration: '0:35',
    isVideo: true,
    videoSrc: '/videos/dec-2024-update.mp4',
    outcome: 'Rhythmic campaign milestone reel crafted for ongoing social audience growth',
    palette: {
      bg: '#1A1917',
      surface: '#2A2824',
      accent: '#D4B483',
      ink: '#F4F4EF',
    },
    scenes: [
      {
        timecode: '00:00 – 00:12',
        caption: 'Milestone highlight reel with rhythmic editorial cuts',
        visualFocus: 'Key updates & motion headlines',
        accentTone: '#D4B483',
      },
      {
        timecode: '00:13 – 00:25',
        caption: 'Studio & project delivery highlights with crisp pacing',
        visualFocus: 'Dynamic pacing & sound design',
        accentTone: '#F4F4EF',
      },
      {
        timecode: '00:26 – 00:35',
        caption: 'Forward roadmap card & campaign callout',
        visualFocus: 'Brand lockup & CTA',
        accentTone: '#B7D400',
      },
    ],
  },
  {
    id: 'p-3',
    title: 'Danish University Admissions Ad',
    client: 'Higher Education Marketing',
    location: 'Global Admissions Funnel',
    category: 'AI Ads',
    format: '9:16 AI Commercial',
    duration: '0:45',
    isVideo: true,
    videoSrc: '/videos/danish-university-v5.mp4',
    outcome: 'High-impact admissions ad highlighting campus life, programs, and intake deadlines',
    palette: {
      bg: '#111111',
      surface: '#1F1F1F',
      accent: '#B7D400',
      ink: '#F4F4EF',
    },
    scenes: [
      {
        timecode: '00:00 – 00:15',
        caption: 'High-impact intake announcement with bold lime callouts',
        visualFocus: 'AI campus backdrop + hook copy',
        accentTone: '#B7D400',
      },
      {
        timecode: '00:16 – 00:32',
        caption: 'Program highlights and application clarity synced to voiceover',
        visualFocus: 'Structured information cards',
        accentTone: '#F4F4EF',
      },
      {
        timecode: '00:33 – 00:45',
        caption: 'Application deadline lockup & instant enquiry prompt',
        visualFocus: 'Conversion endplate',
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
    title: 'FJ View — Property & Site Reel',
    client: 'Real Estate Showcase',
    location: 'Luxury Property & Vista',
    category: 'Reels',
    format: '4K Vertical Showcase Reel',
    duration: '0:30',
    isVideo: true,
    videoSrc: '/videos/fj-view.mp4',
    outcome: 'Panoramic property and architectural view reel tailored for buyer enquiries',
    palette: {
      bg: '#181A18',
      surface: '#252825',
      accent: '#B7D400',
      ink: '#F4F4EF',
    },
    scenes: [
      {
        timecode: '00:00 – 00:10',
        caption: 'Sweeping scenic vista and architectural arrival frame',
        visualFocus: 'Wide panoramic opener',
        accentTone: '#B7D400',
      },
      {
        timecode: '00:11 – 00:22',
        caption: 'Interior light flow and terrace view transition',
        visualFocus: 'Smooth stabilized motion cut',
        accentTone: '#F4F4EF',
      },
      {
        timecode: '00:23 – 00:30',
        caption: 'Private booking card & direct concierge contact',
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
    title: 'Construction Progress 2.0 Reel',
    client: 'Development & Engineering',
    location: 'Commercial Real Estate',
    category: 'Reels',
    format: 'Vertical Site Progress Reel',
    duration: '0:40',
    isVideo: true,
    videoSrc: '/videos/construction-progress-2.mp4',
    outcome: 'Visual milestone documentation built to strengthen investor and buyer confidence',
    palette: {
      bg: '#15181C',
      surface: '#20252B',
      accent: '#B7D400',
      ink: '#F4F4EF',
    },
    scenes: [
      {
        timecode: '00:00 – 00:14',
        caption: 'Aerial structural overview showing active site scale',
        visualFocus: 'Wide elevation reveal',
        accentTone: '#B7D400',
      },
      {
        timecode: '00:15 – 00:28',
        caption: 'On-site engineering and facade milestone walkthrough',
        visualFocus: 'Crisp documentary pacing',
        accentTone: '#F4F4EF',
      },
      {
        timecode: '00:29 – 00:40',
        caption: 'Investor update lockup & direct sales desk CTA',
        visualFocus: 'Milestone conversion endplate',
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
