export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  summary: string;
  deliverables: string;
  featured?: boolean;
  iconName: 'video' | 'palette' | 'printer' | 'globe' | 'gamepad' | 'megaphone';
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
  brandDisplay: 'Spoilerz.Media',
  legalName: 'Spoilerz.Media',
  domain: 'spoilerzmedia.com',
  tagline: 'One Window Solution for All.',
  addressLine1: 'J7 Mall, MVHS D-17',
  addressLine2: 'Islamabad, 46000, Pakistan',
  fullAddress: 'J7 Mall, MVHS D-17, Islamabad, 46000, Pakistan',
  instagramHandle: '@thespoilerz.media',
  instagramUrl: 'https://instagram.com/thespoilerz.media',
  whatsappNumberRaw: '923130500606',
  whatsappDisplay: '+92 313 0500606',
  emailDisplay: 'hello@spoilerzmedia.com',
  mapsUrl:
    'https://maps.google.com/?q=J7+Mall,+MVHS+D-17,+Islamabad,+46000,+Pakistan',
  mapsEmbedUrl:
    'https://www.google.com/maps?q=J7+Mall,+MVHS+D-17,+Islamabad,+46000,+Pakistan&output=embed',
};

export function buildWhatsAppUrl(message?: string): string {
  const defaultMsg =
    "Hi Spoilerz.Media! I'm interested in your creative and digital services.";
  const encoded = encodeURIComponent(message || defaultMsg);
  return `https://wa.me/${AGENCY_CONTACT.whatsappNumberRaw}?text=${encoded}`;
}

export const HERO_REEL_FRAMES: HeroReelFrame[] = [
  {
    id: 'jy-bites',
    label: 'Food & Hospitality · 0:15',
    title: 'AI Commercial Ad — Food & Lifestyle',
    location: 'Food & Hospitality',
    headline:
      'High-impact short-form AI commercial crafted for food, beverage, and hospitality brands.',
    specs: '9:16 Vertical · Commercial Motion · Fast Turnaround',
    videoSrc: '/videos/jy-bites.mp4',
    videoFallbacks: ['/videos/jy-bites.mp4'],
    category: 'Reels',
    outcome:
      'High-impact short-form AI commercial crafted for food, beverage, and hospitality brands.',
  },
  {
    id: 'construction-progress',
    label: 'Construction & Infrastructure · 0:40',
    title: 'Construction Progress & Site Update',
    location: 'Construction & Infrastructure',
    headline:
      'Visual milestone and on-site development update built for real estate developers and contractors.',
    specs: '9:16 Vertical · Documentary Pacing · Worldwide Delivery',
    videoSrc: '/videos/construction-progress-2.mp4',
    videoFallbacks: ['/videos/construction-progress-2.mp4'],
    category: 'Reels',
    outcome:
      'Visual milestone and on-site development update built for real estate developers and contractors.',
  },
  {
    id: 'fj-view',
    label: 'Real Estate & Architecture · 0:30',
    title: 'Real Estate & Architectural Showcase',
    location: 'Real Estate & Architecture',
    headline:
      'Panoramic property and architectural view reel tailored for buyer and investor enquiries.',
    specs: '9:16 Vertical · Clean Color Grade · Multi-Platform Ready',
    videoSrc: '/videos/fj-view.mp4',
    videoFallbacks: ['/videos/fj-view.mp4'],
    category: 'Reels',
    outcome:
      'Panoramic property and architectural view reel tailored for buyer and investor enquiries.',
  },
  {
    id: 'dec-update',
    label: 'Corporate & Brand Comms · 0:35',
    title: 'Brand Milestone & Campaign Update Reel',
    location: 'Corporate & Brand Comms',
    headline:
      'Dynamic progress and announcement reel designed for ongoing social media engagement.',
    specs: '9:16 Vertical · Beat-Synced Edit · Built for Scale',
    videoSrc: '/videos/dec-2024-update.mp4',
    videoFallbacks: ['/videos/dec-2024-update.mp4'],
    category: 'Reels',
    outcome:
      'Dynamic progress and announcement reel designed for ongoing social media engagement.',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'video-production',
    number: '01',
    title: 'Video Production',
    summary:
      'Camera videos, drone footage, AI videos, reels, and promos produced end-to-end for businesses, hospitality brands, and international teams.',
    deliverables: 'Camera videos · Drone footage · AI videos · Reels & promos',
    iconName: 'video',
  },
  {
    id: 'graphic-design',
    number: '02',
    title: 'Graphic Design',
    summary:
      'Distinctive logos, complete branding identities, and custom designs for shirts, mugs, packaging, and campaign visuals.',
    deliverables: 'Logos · Branding · Designs for shirts, mugs & more',
    iconName: 'palette',
  },
  {
    id: 'printing',
    number: '03',
    title: 'Printing',
    summary:
      'Full-scale print production including panaflex in any size, acrylic boards, wall sheets, see-through sheets, and custom printed shirts.',
    deliverables: 'Panaflex (any size) · Acrylic boards · Wall & see-through sheets · Shirts',
    iconName: 'printer',
  },
  {
    id: 'web-development',
    number: '04',
    title: 'Web Development',
    summary:
      'Fast, mobile-first websites, landing pages, and digital storefronts engineered for performance, clarity, and global conversion.',
    deliverables: 'Business websites · Landing pages · E-commerce & web apps',
    iconName: 'globe',
  },
  {
    id: 'game-development',
    number: '05',
    title: 'Game Development',
    summary:
      'Engaging 2D and 3D games, interactive brand experiences, and cross-platform builds crafted for mobile, web, and desktop.',
    deliverables: '2D & 3D games · Interactive experiences · Cross-platform builds',
    iconName: 'gamepad',
  },
  {
    id: 'digital-marketing',
    number: '06',
    title: 'Digital Marketing',
    summary:
      'Consistent social media content creation, full account management, and audience growth campaigns tailored for global brands.',
    deliverables: 'Social media content · Account management · Growth campaigns',
    iconName: 'megaphone',
  },
];

export const PACKAGES: PackageItem[] = [
  {
    id: 'promo-15',
    name: 'Short Promo Video / Reel',
    duration: '15 seconds',
    scopeLabel: '48h Turnaround · Custom Quote',
    summary: 'Punchy product teaser or vertical promo hook ready for social feeds, stories, and campaigns.',
    deliverables: [
      '15-second vertical 9:16 export',
      'Hook headline & motion graphics',
      'Licensed background audio',
    ],
  },
  {
    id: 'commercial-25',
    name: 'Commercial Spot (Starter)',
    duration: '25 seconds',
    scopeLabel: 'Conversion Spot · Custom Quote',
    summary: 'Focused commercial highlight covering your product features, brand value, and call to action.',
    deliverables: [
      '25-second commercial video edit',
      'Scripted voiceover + captions',
      'Reels & TikTok safe margins',
    ],
  },
  {
    id: 'commercial-40',
    name: 'Commercial Spot (Growth)',
    duration: '40 seconds',
    scopeLabel: 'Full Campaign · Custom Quote',
    summary: 'Full narrative commercial spot built for brand storytelling, launches, and global paid social campaigns.',
    deliverables: [
      '40-second multi-scene production',
      'Custom sound design & voiceover',
      'Vertical 9:16 + Square 1:1 formats',
    ],
    highlighted: true,
  },
  {
    id: 'commercial-60',
    name: 'Brand Showcase Film (Pro)',
    duration: '1 minute',
    scopeLabel: 'Flagship Film · Custom Quote',
    summary: 'Extended launch film for flagship openings, real estate showcases, and international brand explainers.',
    deliverables: [
      '60-second flagship production',
      'Full script & storyboard direction',
      'All aspect ratios for web & social',
    ],
  },
  {
    id: 'social-post',
    name: 'Graphic Design & Print Kit',
    duration: 'Design & Print',
    scopeLabel: 'On-Demand or Monthly · Custom Quote',
    summary: 'Brand-aligned graphic design for social campaigns, logos, shirts, mugs, panaflex, and acrylic signage.',
    deliverables: [
      'Social feed & story creatives',
      'Print-ready signage & apparel artwork',
      'Fast turnaround for active launches',
    ],
  },
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'p-0',
    title: 'AI Commercial Ad — Food & Lifestyle',
    client: 'Food & Hospitality',
    location: 'Food & Hospitality',
    category: 'AI Ads',
    format: '9:16 Commercial AI Ad',
    duration: '0:15',
    isVideo: true,
    videoSrc: '/videos/jy-bites.mp4',
    outcome:
      'High-impact short-form AI commercial crafted for food, beverage, and hospitality brands.',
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
    title: 'International Admissions & Study Promo',
    client: 'Education & Advisory',
    location: 'Education & Advisory',
    category: 'Reels',
    format: '9:16 Vertical Campaign Reel',
    duration: '0:30',
    isVideo: true,
    videoSrc: '/videos/turkey-study-visa-ad.mp4',
    outcome:
      'Direct-response promotional reel engineered for international student recruitment campaigns.',
    palette: {
      bg: '#161614',
      surface: '#23231E',
      accent: '#B7D400',
      ink: '#F4F4EF',
    },
    scenes: [
      {
        timecode: '00:00 – 00:10',
        caption: 'Scroll-stopping admissions & eligibility hook',
        visualFocus: 'Visual opener & kinetic typography',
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
    title: 'Brand Milestone & Campaign Update Reel',
    client: 'Corporate & Brand Comms',
    location: 'Corporate & Brand Comms',
    category: 'Reels',
    format: '9:16 Brand Update Reel',
    duration: '0:35',
    isVideo: true,
    videoSrc: '/videos/dec-2024-update.mp4',
    outcome:
      'Dynamic progress and announcement reel designed for ongoing social media engagement.',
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
    title: 'University Documentary & Campus Feature',
    client: 'Higher Education',
    location: 'Higher Education',
    category: 'Reels',
    format: '9:16 Institutional Feature',
    duration: '0:45',
    isVideo: true,
    videoSrc: '/videos/danish-university-v5.mp4',
    outcome:
      'Documentary-style institutional video highlighting campus life, programs, and student experience.',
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
    title: 'Real Estate & Architectural Showcase',
    client: 'Real Estate & Architecture',
    location: 'Real Estate & Architecture',
    category: 'Reels',
    format: '4K Vertical Showcase Reel',
    duration: '0:30',
    isVideo: true,
    videoSrc: '/videos/fj-view.mp4',
    outcome:
      'Panoramic property and architectural view reel tailored for buyer and investor enquiries.',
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
    title: 'Construction Progress & Site Update',
    client: 'Construction & Infrastructure',
    location: 'Construction & Infrastructure',
    category: 'Reels',
    format: 'Vertical Site Progress Reel',
    duration: '0:40',
    isVideo: true,
    videoSrc: '/videos/construction-progress-2.mp4',
    outcome:
      'Visual milestone and on-site development update built for real estate developers and contractors.',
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
    serviceUsed: '40s Commercial Video + Menu & Print Kit',
    metric: '+185% Direct Orders in 30 Days',
    quote:
      'Before working with Spoilerz.Media, our social posts got casual engagement but barely drove orders. Their 40-second commercial reel and matched menu creatives tripled our weekend enquiries within a month.',
  },
  {
    id: 't-2',
    name: 'Ayesha Tariq',
    role: 'Co-Owner',
    business: 'Kaghan Roastery',
    location: 'Specialty Coffee Brand',
    serviceUsed: 'Brand Reels + Custom Printed Apparel',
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
    serviceUsed: 'Branding, Panaflex Signage & Website',
    metric: 'Complete Brand & Web Launch in 12 Days',
    quote:
      'They understood our growth goals right away—from printing bold panaflex and acrylic signage to building a fast mobile website wired straight to WhatsApp enquiries.',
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
      'We lock your creative direction, deliverables, and timeline, with 50% advance payment to begin production.',
  },
  {
    number: '03',
    title: 'Production',
    timing: 'In-House',
    description:
      'Video shoots, graphic design, printing, web, game, and marketing execution—all under one roof with zero vendor delays.',
  },
  {
    number: '04',
    title: 'Delivery',
    timing: '50% On Completion',
    description:
      'Final review, revisions, and 50% on completion with ready-to-launch digital files or commercial print delivery.',
  },
];
