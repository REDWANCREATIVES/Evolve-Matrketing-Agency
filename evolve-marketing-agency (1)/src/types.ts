export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  features: string[];
  metric: string;
}

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  image: string;
  socials: {
    twitter?: string;
    linkedin?: string;
    instagram?: string;
  };
}

export interface Project {
  id: string;
  title: string;
  client: string;
  category: string;
  categoryLabel: string;
  image: string;
  metric: string;
  metricLabel: string;
  description: string;
  year: string;
  youtubeId?: string;
  isPlaceholder?: boolean;
}

export interface PricingTier {
  id: string;
  name: string;
  priceMonthly: number;
  priceYearly: number;
  description: string;
  badge?: string;
  isPopular?: boolean;
  features: { text: string; included: boolean }[];
  ctaText: string;
  videosPerMonth: string;
}

export interface AdProductionPack {
  id: string;
  name: string;
  adsCount: string;
  monthlyFee: number;
  standardFee?: number;
  discountBadge?: string;
  description: string;
  features: string[];
}

export interface SingleServicePricing {
  id: string;
  name: string;
  price: string;
  delivery: string;
  features: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
  quote: string;
  stats: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}
