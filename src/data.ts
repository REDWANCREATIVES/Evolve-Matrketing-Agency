import { Service, TeamMember, Project, PricingTier, AdProductionPack, SingleServicePricing, Testimonial, FAQItem } from './types';

export const servicesData: Service[] = [
  {
    id: 'digital-marketing',
    title: 'Digital Marketing',
    description: 'Hyper-targeted multi-channel growth campaigns combining performance marketing, SEO, and paid social engineered to capture market demand.',
    icon: 'Megaphone',
    metric: '4.8x Avg ROI',
    features: [
      'Meta, Google & Telegram Ads Management',
      'AI-Powered Audience Optimization',
      'High-Intent SEO & Keyword Dominance',
      'Precision Conversion Rate Optimization (CRO)'
    ]
  },
  {
    id: 'production',
    title: 'Short-Form & Production',
    description: 'Virality-optimized short-form content, sleek high-end commercials, and platform-native storytelling designed for ultimate engagement.',
    icon: 'Video',
    metric: '950K+ Views',
    features: [
      'End-to-End Short-Form Creation (Tiktok, Reels, Shorts)',
      'Cinematic Commercial Video Production',
      'Scriptwriting & Storyboard Engineering',
      'High-Impact Graphic Design & Brand Assets'
    ]
  },
  {
    id: 'webdev',
    title: 'Web Design & Dev',
    description: 'Bespoke, high-converting digital products, interactive 3D WebGL experiences, and ultra-fast speed-optimized landing pages.',
    icon: 'Terminal',
    metric: '0.1s Loading Time',
    features: [
      'Tailored UI/UX Craftsmanship',
      'Interactive 3D Elements & Animations',
      'Responsive Web & Mobile Architecture',
      'Speed, SEO & Conversion-Optimized Codebase'
    ]
  }
];

export const teamData: TeamMember[] = [
  {
    name: 'Redwan Kemer',
    role: 'Co-Founder & Digital Marketing Lead',
    bio: 'Performance marketing architect specialized in scaling paid acquisition, programmatic search optimization, and automated conversion funnels.',
    image: 'https://i.ibb.co/xthrMjM7/1783489173922-2.jpg',
    socials: {
      twitter: '#',
      linkedin: '#',
      instagram: '#'
    }
  },
  {
    name: 'Mesud Husen',
    role: 'Co-Founder & Growth Marketing Director',
    bio: 'Growth strategist expert in multi-channel paid social campaigns, conversion rate optimization (CRO), and customer attribution systems.',
    image: 'https://i.ibb.co/wZyD9qYj/2147483648-217535.jpg',
    socials: {
      twitter: '#',
      linkedin: '#',
      instagram: '#'
    }
  }
];

export const projectsData: Project[] = [
  // Short-Form Content (10 videos: 5 real, 5 placeholders)
  {
    id: 'sf-1',
    title: 'Thyroid Gland Awareness & Care',
    client: 'Dr. Hanan Alebachew',
    category: 'short-form',
    categoryLabel: 'Short-Form Content',
    image: 'https://img.youtube.com/vi/Yyoyuz3dbX8/hqdefault.jpg',
    metric: '+45%',
    metricLabel: 'Patient Inquiries',
    description: 'Expert medical guidance on thyroid gland symptoms, diagnosis, and care by Dr. Hanan Alebachew. Engineered with engaging healthcare hooks and educational slides to build absolute public trust.',
    year: '2026',
    youtubeId: 'Yyoyuz3dbX8'
  },
  {
    id: 'sf-2',
    title: 'Enterprise Guarding Operations',
    client: 'Omni Guard System',
    category: 'short-form',
    categoryLabel: 'Short-Form Content',
    image: 'https://img.youtube.com/vi/mQEb2QZ-O7w/hqdefault.jpg',
    metric: '85+',
    metricLabel: 'Corporate Leads',
    description: 'A professional walk-through of modern surveillance setups, elite security training, and tactical rapid-response standards engineered for Omni Guard System.',
    year: '2025',
    youtubeId: 'mQEb2QZ-O7w'
  },
  {
    id: 'sf-3',
    title: 'Coffee School',
    client: 'Yoya Coffee Roasters',
    category: 'short-form',
    categoryLabel: 'Short-Form Content',
    image: 'https://img.youtube.com/vi/R8wEx0Iu-ac/hqdefault.jpg',
    metric: '+75%',
    metricLabel: 'Course Signups',
    description: 'Bespoke high-aesthetic visual storytelling highlighting the sensory techniques and barista training at Yoya Coffee School. Designed with native platform hooks to drive online registrations.',
    year: '2025',
    youtubeId: 'R8wEx0Iu-ac'
  },
  {
    id: 'sf-4',
    title: 'Random Project Overview',
    client: 'Evolve Agency',
    category: 'short-form',
    categoryLabel: 'Short-Form Content',
    image: 'https://img.youtube.com/vi/UWUgg7HGiQc/hqdefault.jpg',
    metric: '+55%',
    metricLabel: 'Engagement Boost',
    description: 'A dynamic, high-energy compilation showcasing multiple creative campaign frameworks, video styling techniques, and digital storytelling models designed by Evolve.',
    year: '2026',
    youtubeId: 'UWUgg7HGiQc'
  },
  {
    id: 'sf-5',
    title: 'Barista Techniques',
    client: 'Yoya Coffee Roasters',
    category: 'short-form',
    categoryLabel: 'Short-Form Content',
    image: 'https://img.youtube.com/vi/udHzTy1XNFs/hqdefault.jpg',
    metric: '+80%',
    metricLabel: 'Audience Retention',
    description: 'An engaging cinematic breakdown of professional barista craft, milk pouring art, and specialty brewing methods at Yoya Coffee Roasters.',
    year: '2026',
    youtubeId: 'udHzTy1XNFs'
  },
  // Placeholders (remaining 5)
  {
    id: 'sf-6',
    title: 'Disease Progression & Early Action',
    client: 'Dr. Hanan Alebachew',
    category: 'short-form',
    categoryLabel: 'Short-Form Content',
    image: 'https://img.youtube.com/vi/9bFcurjfk0U/hqdefault.jpg',
    metric: '+55%',
    metricLabel: 'Urgent Consultations',
    description: 'A crucial medical awareness campaign warning about various diseases and health conditions that cause permanent bodily damage if action is not taken as soon as possible. Crafted with high-urgency educational hooks to prompt proactive medical consults.',
    year: '2026',
    youtubeId: '9bFcurjfk0U'
  },
  {
    id: 'sf-7',
    title: 'Advanced Barista Art',
    client: 'Yoya Coffee Roasters',
    category: 'short-form',
    categoryLabel: 'Short-Form Content',
    image: 'https://img.youtube.com/vi/yJg0D7q4OVI/hqdefault.jpg',
    metric: '+85%',
    metricLabel: 'Engagement Boost',
    description: 'Premium short-form highlight focusing on high-speed milk steaming, advanced latte art patterns, and exceptional client service at Yoya Coffee Roasters.',
    year: '2026',
    youtubeId: 'yJg0D7q4OVI'
  },
  {
    id: 'sf-8',
    title: 'Video Project Slot #8',
    client: 'Addis Retail',
    category: 'short-form',
    categoryLabel: 'Short-Form Content',
    image: '',
    metric: 'ETB 50K+',
    metricLabel: 'Target Sales',
    description: 'Custom short-form content in pre-production. Draft approved, final edits uploading soon.',
    year: '2026',
    isPlaceholder: true
  },
  {
    id: 'sf-9',
    title: 'Video Project Slot #9',
    client: 'Addis Retail',
    category: 'short-form',
    categoryLabel: 'Short-Form Content',
    image: '',
    metric: 'ETB 50K+',
    metricLabel: 'Target Sales',
    description: 'Custom short-form content in pre-production. Draft approved, final edits uploading soon.',
    year: '2026',
    isPlaceholder: true
  },
  {
    id: 'sf-10',
    title: 'Video Project Slot #10',
    client: 'Addis Retail',
    category: 'short-form',
    categoryLabel: 'Short-Form Content',
    image: '',
    metric: 'ETB 50K+',
    metricLabel: 'Target Sales',
    description: 'Custom short-form content in pre-production. Draft approved, final edits uploading soon.',
    year: '2026',
    isPlaceholder: true
  },

  // Intros category (Motion graphics, openers, intro titles)
  {
    id: 'intro-1',
    title: 'Podcast Branding & Identity Opener',
    client: 'Ramas Media Podcast',
    category: 'intros',
    categoryLabel: 'Intros & Openers',
    image: 'https://img.youtube.com/vi/jWY9jCSUZZo/hqdefault.jpg',
    metric: '98% Retention',
    metricLabel: 'Viewer Retention',
    description: 'A premium horizontal branding intro and opener sequence crafted for Ramas Media Podcast. Engineered with dynamic visual layers, custom motion text, and smooth sound-synced brand reveals.',
    year: '2026',
    youtubeId: 'jWY9jCSUZZo'
  },
  {
    id: 'intro-2',
    title: 'TV Show Identity Opener',
    client: 'Nejashi TV',
    category: 'intros',
    categoryLabel: 'Intros & Openers',
    image: 'https://img.youtube.com/vi/7Cst9JG1LeI/hqdefault.jpg',
    metric: '95% Retention',
    metricLabel: 'Opening Rate',
    description: 'A stunning broadcast-quality television show intro developed for Nejashi TV. Designed with dynamic kinetic text and eye-catching animated transitions.',
    year: '2026',
    youtubeId: '7Cst9JG1LeI'
  },
  {
    id: 'intro-3',
    title: 'Kitchen Show Intro & Title',
    client: 'Nejashi TV',
    category: 'intros',
    categoryLabel: 'Intros & Openers',
    image: 'https://img.youtube.com/vi/OXSBFhZ1kC4/hqdefault.jpg',
    metric: '96% Reach',
    metricLabel: 'Audience Interest',
    description: 'An engaging, colorful food-and-culinary show intro for Nejashi TV. Crafted with custom cooking vectors, transitions, and appetizing animations.',
    year: '2026',
    youtubeId: 'OXSBFhZ1kC4'
  },
  {
    id: 'intro-4',
    title: 'Law Show Intro & Opener',
    client: 'Nejashi TV',
    category: 'intros',
    categoryLabel: 'Intros & Openers',
    image: 'https://img.youtube.com/vi/8dnzb-BR3mg/hqdefault.jpg',
    metric: '99% Integrity',
    metricLabel: 'Professional Appeal',
    description: 'A clean, authoritative television intro for legal broadcast shows on Nejashi TV, designed with cinematic legal motifs and sleek professional layouts.',
    year: '2026',
    youtubeId: '8dnzb-BR3mg'
  },

  // Branding category (Visual identities, portal websites, design lines)
  {
    id: 'brand-1',
    title: 'Habesha Brews Portal',
    client: 'Buna Farmers Co.',
    category: 'branding',
    categoryLabel: 'Branding & Design',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=800&h=500',
    metric: '+145%',
    metricLabel: 'Inbound Orders',
    description: 'A custom web portal and mobile-optimized ordering dashboard crafted for a premium local coffee collective in Addis.',
    year: '2026'
  },
  {
    id: 'brand-2',
    title: 'Safaricom Distributor Ads',
    client: 'Safaricom Dealer',
    category: 'branding',
    categoryLabel: 'Branding & Design',
    image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&q=80&w=800&h=500',
    metric: '4.8x',
    metricLabel: 'ROAS Achieved',
    description: 'Engineered a localized Meta ads retargeting funnel that scaled dealer registrations across Addis Ababa.',
    year: '2025'
  },
  {
    id: 'brand-3',
    title: 'ZayRide Delivery UI',
    client: 'Tikvah Logistics',
    category: 'branding',
    categoryLabel: 'Branding & Design',
    image: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&q=80&w=800&h=500',
    metric: 'ETB 350K+',
    metricLabel: 'Transacted in 30 Days',
    description: 'Designed a lightweight, lightning-fast order tracking system integrating local payment options.',
    year: '2026'
  },
  {
    id: 'brand-4',
    title: 'Real Estate Lead Generation',
    client: 'Addis Skyline Homes',
    category: 'branding',
    categoryLabel: 'Branding & Design',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800&h=500',
    metric: '-38%',
    metricLabel: 'Cost-Per-Lead',
    description: 'Google Search dominance campaigns combined with highly engaging Telegram channel campaigns for local luxury apartments.',
    year: '2025'
  }
];

export const pricingPackages: PricingTier[] = [
  {
    id: 'tier-basic',
    name: 'Basic',
    priceMonthly: 38400,
    priceYearly: 30720,
    description: 'Sustained organic growth with standard high-performance short-form content output.',
    ctaText: 'Start Basic Growth',
    videosPerMonth: '12 VIDEOS / MONTH',
    features: [
      { text: '12 Short-form Videos / Month', included: true },
      { text: 'Content Creation', included: true },
      { text: 'Shooting — Professional Camera', included: true },
      { text: 'Video Editing', included: true },
      { text: 'Social Media Management', included: true },
      { text: 'Full Content Strategy', included: false },
      { text: 'Priority Account Management', included: false }
    ]
  },
  {
    id: 'tier-standard',
    name: 'Standard',
    priceMonthly: 58600,
    priceYearly: 46880,
    description: 'Enhanced creative cadence and social management built to rapidly scale brand presence.',
    badge: 'MOST POPULAR',
    isPopular: true,
    ctaText: 'Deploy Standard Scale',
    videosPerMonth: '16 VIDEOS / MONTH',
    features: [
      { text: '16 Short-form Videos / Month', included: true },
      { text: 'Full Content Creation', included: true },
      { text: 'Shooting — Professional Camera', included: true },
      { text: 'High-Quality Editing', included: true },
      { text: 'Professional Host / Presenter', included: true },
      { text: 'Full Social Media Management', included: true },
      { text: 'Full Content Strategy', included: false },
      { text: 'Priority Account Management', included: false }
    ]
  },
  {
    id: 'tier-premium',
    name: 'Premium',
    priceMonthly: 80000,
    priceYearly: 64000,
    description: 'Bespoke full-scale content dominance with graphic designs and direct strategic steering.',
    ctaText: 'Deploy Premium Dominance',
    videosPerMonth: '20 VIDEOS / MONTH',
    features: [
      { text: '20 Short-form Videos / Month', included: true },
      { text: '4 Graphic Designs / Month', included: true },
      { text: 'Full Content Strategy', included: true },
      { text: 'Shooting — Professional Camera', included: true },
      { text: 'Premium Editing', included: true },
      { text: 'Professional Host / Presenter', included: true },
      { text: 'Priority Account Management', included: true }
    ]
  }
];

export const adProductionPacks: AdProductionPack[] = [
  {
    id: 'ad-basic',
    name: 'Basic Ad Pack',
    adsCount: '4 Ads / mo',
    monthlyFee: 7800,
    description: 'Ideal for brands entering paid channels — 4 polished creatives per month.',
    features: [
      '4 Ads / month',
      'Professional Creative Production',
      'Client-Managed Media Spend'
    ]
  },
  {
    id: 'ad-standard',
    name: 'Standard Ad Pack',
    adsCount: '8 Ads / mo',
    monthlyFee: 15600,
    description: 'Scale your reach with 8 ads — consistent high-converting creatives.',
    features: [
      '8 Ads / month',
      'Professional Creative Production',
      'Client-Managed Media Spend',
      'Custom high-converting layouts',
      'Creative director oversight'
    ]
  },
  {
    id: 'ad-premium',
    name: 'Premium Ad Pack',
    adsCount: '12 Ads / mo',
    monthlyFee: 23400,
    description: 'Maximum ad volume for high-growth campaigns — comprehensive ad creative testing.',
    features: [
      '12 Ads / month',
      'Professional Creative Production',
      'Client-Managed Media Spend',
      'Full copywriting & hook ideation',
      'Priority production timeline'
    ]
  }
];

export const singleServices: SingleServicePricing[] = [
  {
    id: 'single-web',
    name: 'Bespoke Web Design & Development',
    price: 'Starting at ETB 120,000',
    delivery: '3-4 Weeks',
    features: [
      'Tailored UI/UX layout crafted in Figma',
      'Fully responsive Vite-React application',
      'Ultra-smooth animations and glassmorphism',
      'Fully SEO optimized & ready for scaling'
    ]
  },
  {
    id: 'single-production',
    name: 'Short-Form Production Pack',
    price: 'ETB 45,000 / month',
    delivery: 'Continuous Flow',
    features: [
      '15 Virality-optimized short-form edits',
      'Trending audio research & hook ideation',
      'Custom kinetic subtitles & motion effects',
      'Optimized publishing guidelines & schedules'
    ]
  },
  {
    id: 'single-marketing',
    name: 'Growth Funnel Architecture',
    price: 'ETB 35,000 / setup',
    delivery: '2 Weeks',
    features: [
      'Meta / Google Ads account pixel auditing',
      'Precision landing page setup & CRO tuning',
      'A/B creative testing matrix development',
      'Custom client tracking dashboards'
    ]
  }
];

export const testimonialsData: Testimonial[] = [
  {
    id: 't-1',
    name: 'Dawit Tadesse',
    role: 'Managing Director',
    company: 'Was Machinery',
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=200&h=200',
    quote: '"Evolve did not just redesign our presence; they completely transformed how we market heavy machinery and industrial equipment in Addis. Our inbound inquiries and equipment sales jumped by 145% within the first month of launching our targeted campaigns."',
    stats: '+145% Inbound Inquiries'
  },
  {
    id: 't-2',
    name: 'Selamawit Alene',
    role: 'Founder & Owner',
    company: 'Ruaf cafe',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200&h=200',
    quote: '"We needed to showcase the cozy atmosphere and artisanal coffee experience at Ruaf cafe. Evolve produced high-impact reels and social campaigns that captured Addis attention, driving sustained daily foot traffic."',
    stats: '95K+ Real Engagements'
  },
  {
    id: 't-3',
    name: 'Dr. Kiya Mengistu',
    role: 'Lead Dental Specialist',
    company: 'Kiya Dentals',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=200&h=200',
    quote: '"Evolve completely overhauled our clinic\'s digital branding and patient acquisition strategy. Patient trust was instantaneous, and our dental appointment bookings grew dramatically in the first 30 days."',
    stats: 'ETB 350K+ In Bookings'
  },
  {
    id: 't-4',
    name: 'Dr. Hanan',
    role: 'Medical Director & Founder',
    company: 'Dr. Hanan',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200&h=200',
    quote: '"Our practice reached over 180K local viewers in two weeks. Evolve knows exactly how to craft authoritative medical branding and structure patient communication that builds immediate trust and conversions."',
    stats: '180K+ Organic Reach'
  }
];

export const faqsData: FAQItem[] = [
  {
    id: 'faq-1',
    question: 'How fast will we see tangible results with Evolve?',
    answer: 'Paid traffic funnel and viral video productions typically show analytical traction within the first 14 days of launch. Deeper multi-channel SEO dominance and compounding organic authority are designed for explosive scaling within 60 to 90 days.'
  },
  {
    id: 'faq-2',
    question: 'Do we need to provide raw footage for the Short-Form Content package?',
    answer: 'We operate both ways! We can craft high-converting short-form videos completely in-house utilizing CGI, b-roll, and digital assets, or we can guide your executives with concrete, remote script prompts, recording guides, and let our editors do the professional heavy lifting.'
  },
  {
    id: 'faq-3',
    question: 'Can we switch packages or cancel as our demand fluctuates?',
    answer: 'Yes! We offer month-to-month dynamic partnerships for Growth and Scale tiers with zero long-term lock-ins. You can transition between pricing tiers as your seasonal marketing demands or financing rounds fluctuate.'
  },
  {
    id: 'faq-4',
    question: 'What platform is Evolve\'s bespoke web engineering built on?',
    answer: 'We build ultra-premium digital products natively using custom-coded React, Vite, and Tailwind for performance. We completely avoid sluggish, heavy WordPress or basic web builders to guarantee load times under 0.2 seconds.'
  }
];
