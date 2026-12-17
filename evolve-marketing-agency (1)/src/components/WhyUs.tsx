import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  TrendingUp, 
  Users, 
  Clock, 
  Flame, 
  Zap, 
  ShieldAlert, 
  BadgeCheck, 
  CheckCircle2, 
  Coffee, 
  ShoppingBag, 
  Building, 
  Send, 
  ArrowRight, 
  Check, 
  Sparkles 
} from 'lucide-react';
import ParallaxCard from './ParallaxCard';

const LOCAL_NICHES = [
  {
    id: 'coffee',
    name: 'Coffee & Hospitality',
    subtitle: 'Buna Cafes & Exporters',
    icon: Coffee,
    color: 'from-amber-500/20 to-amber-700/5',
    borderColor: 'group-hover:border-amber-500/30',
    strategy: 'We design high-aesthetic social hooks shooting directly inside premium Addis Ababa coffee lounges. By highlighting the craftsmanship of local baristas and roasting rituals, we drive physical foot traffic and wholesale export leads.',
    channels: ['TikTok Organic Content', 'Instagram Reels', 'Telegram Broadcasts'],
    budget: 'ETB 15,000 - 30,000 / month',
    expectedOutcome: '50K - 120K Monthly Reach, +45% Direct Walk-ins'
  },
  {
    id: 'ecommerce',
    name: 'E-Commerce & Retail',
    subtitle: 'Fashion, Tech & Boutiques',
    icon: ShoppingBag,
    color: 'from-brand/20 to-brand-dark/5',
    borderColor: 'group-hover:border-brand/30',
    strategy: 'Our automated Telegram catalog funnels synchronize natively with local payment gateways like Chapa. We create cinematic outfit-transformation sequences on TikTok and retarget high-intent buyers in the capital.',
    channels: ['Telegram Mini-catalogs', 'TikTok Search-intent Ads', 'Meta Reels Funnel'],
    budget: 'ETB 20,000 - 45,000 / month',
    expectedOutcome: 'ETB 80K - 200K Sales Driven, 150+ Direct Orders'
  },
  {
    id: 'services',
    name: 'Services & Logistics',
    subtitle: 'Startups & Delivery Networks',
    icon: Send,
    color: 'from-sky-500/20 to-sky-700/5',
    borderColor: 'group-hover:border-sky-500/30',
    strategy: 'We establish Google Search dominance for active localized inquiries. Backed by high-energy TikTok reviews and direct-to-Telegram-chat CTA buttons, we streamline client acquisitions and app-install pipelines.',
    channels: ['Google Search Ads', 'TikTok Spark Ads', 'Telegram Ad Networks'],
    budget: 'ETB 25,000 - 55,000 / month',
    expectedOutcome: '350+ App Installations, +80% Account Registrations'
  },
  {
    id: 'realestate',
    name: 'Real Estate & Land',
    subtitle: 'Luxury Addis Developments',
    icon: Building,
    color: 'from-accent/20 to-accent-dark/5',
    borderColor: 'group-hover:border-accent/30',
    strategy: 'We target premium home-seekers and the Ethiopian diaspora abroad through detailed, highly cinematic video walkthroughs. We build light, interactive capture forms to secure high-intent inquiries.',
    channels: ['Diaspora Facebook targeting', 'YouTube Tour Pre-rolls', 'Telegram Channels'],
    budget: 'ETB 35,000 - 75,000 / month',
    expectedOutcome: '150+ Premium Lead Inquiries, Direct Site Walk-ins'
  }
];

export default function WhyUs() {
  const [selectedNiche, setSelectedNiche] = useState('coffee');
  
  // Setup local states for the count-up stats
  const [stats, setStats] = useState({
    spendManaged: 0,
    avgRoas: 0.0,
    viewsDriven: 0,
    brandsScaled: 0
  });

  // Automated counter triggers on mount
  useEffect(() => {
    let currentSpend = 0;
    let currentRoas = 0;
    let currentViews = 0;
    let currentBrands = 0;

    const spendTarget = 950; // In Thousands ETB
    const roasTarget = 4.8;  // Multiplier
    const viewsTarget = 850; // In Thousands Views
    const brandsTarget = 42;  // Count

    const duration = 2000; // 2 seconds total duration
    const intervalTime = 30; // 30ms interval
    const totalSteps = duration / intervalTime;

    const spendStep = spendTarget / totalSteps;
    const roasStep = roasTarget / totalSteps;
    const viewsStep = viewsTarget / totalSteps;
    const brandsStep = brandsTarget / totalSteps;

    const interval = setInterval(() => {
      currentSpend = Math.min(spendTarget, currentSpend + spendStep);
      currentRoas = Math.min(roasTarget, currentRoas + roasStep);
      currentViews = Math.min(viewsTarget, currentViews + viewsStep);
      currentBrands = Math.min(brandsTarget, currentBrands + brandsStep);

      setStats({
        spendManaged: Math.round(currentSpend),
        avgRoas: parseFloat(currentRoas.toFixed(1)),
        viewsDriven: Math.round(currentViews),
        brandsScaled: Math.round(currentBrands)
      });

      if (currentSpend >= spendTarget && currentRoas >= roasTarget && currentViews >= viewsTarget && currentBrands >= brandsTarget) {
        clearInterval(interval);
      }
    }, intervalTime);

    return () => clearInterval(interval);
  }, []);

  const activeNicheData = LOCAL_NICHES.find(n => n.id === selectedNiche) || LOCAL_NICHES[0];

  return (
    <div id="why-us-view" className="bg-zinc-950 min-h-screen pt-28 pb-16 bg-grid-pattern relative overflow-hidden text-left">
      {/* Decorative Blur Backdrops */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] radial-glow-accent pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] radial-glow pointer-events-none" />

      {/* Proof & Performance Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-mono font-extrabold tracking-widest text-accent bg-accent/10 inline-block px-3 py-1 rounded-full mb-4">
            PERFORMANCE & METRICS
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-white tracking-tight">
            Proof Built In Solid Numbers
          </h2>
          <p className="text-zinc-400 text-sm mt-3">
            We focus on active client revenue acquisition. Local numbers achieved with absolute transparency in the Ethiopian marketplace.
          </p>
        </div>

        {/* Big numbers grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              id: 'spend',
              value: `ETB ${stats.spendManaged}K+`,
              label: 'LOCAL AD BUDGET MANAGED',
              sub: 'Optimized for high-growth Ethiopian niches'
            },
            {
              id: 'roas',
              value: `${stats.avgRoas}x`,
              label: 'AVERAGE CAMPAIGN ROAS',
              sub: 'Across regional and local funnels'
            },
            {
              id: 'views',
              value: `${stats.viewsDriven}K+`,
              label: 'ORGANIC SHORT-FORM VIEWS',
              sub: 'Engaging hook scripting for Telegram & TikTok'
            },
            {
              id: 'brands',
              value: `${stats.brandsScaled}+`,
              label: 'ETHIOPIAN BRANDS SCALED',
              sub: 'Cafes, delivery networks, and retail brands'
            }
          ].map((stat) => (
            <ParallaxCard
              key={stat.id}
              className="glass-panel border border-white/5 bg-zinc-900/30 rounded-2xl hover:border-brand/30 transition-all duration-300 shadow-xl relative overflow-hidden group min-h-[190px]"
              innerClassName="w-full h-full p-8 flex flex-col justify-between"
            >
              <div 
                className="absolute top-0 right-0 w-16 h-16 bg-brand/5 rounded-full blur-xl group-hover:bg-brand/10 transition-transform duration-300 pointer-events-none" 
                style={{
                  transform: 'translate(var(--img-x, 0px), var(--img-y, 0px)) scale(1.2)',
                }}
              />
              <div className="pointer-events-none">
                <span className="text-4xl sm:text-5xl font-display font-extrabold text-gradient-accent tracking-tighter block font-mono">
                  {stat.value}
                </span>
                <span className="text-[10px] font-mono font-bold text-zinc-400 tracking-widest uppercase block mt-4">
                  {stat.label}
                </span>
              </div>
              <p className="text-zinc-500 text-xs mt-2 pointer-events-none">
                {stat.sub}
              </p>
            </ParallaxCard>
          ))}
        </div>
      </section>

      {/* Evolve Edge Bento Grid Comparison */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-mono font-extrabold tracking-widest text-brand-light bg-brand/10 inline-block px-3 py-1 rounded-full mb-4">
            THE EVOLVE EDGE
          </span>
          <h3 className="text-2xl sm:text-3xl font-display font-extrabold text-white tracking-tight">
            How We Out-Perform Traditional Agencies
          </h3>
          <p className="text-zinc-400 text-sm mt-3">
            Bespoke local content pipelines, extreme speed, and direct transparency vs outdated sheets and generic templates.
          </p>
        </div>

        {/* Bento Grid Comparison Container */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Bento Card 1: Content Pipeline */}
          <ParallaxCard 
            className="glass-panel border border-white/5 bg-zinc-900/20 rounded-2xl hover:border-brand/20 transition-all duration-300"
            innerClassName="w-full h-full p-8 flex flex-col justify-between"
          >
            <div className="pointer-events-none">
              <div className="flex items-center gap-2 mb-4">
                <span className="w-1.5 h-6 bg-brand rounded" />
                <h4 className="text-xl font-display font-bold text-white">Content Architecture</h4>
              </div>
              <p className="text-zinc-400 text-xs leading-relaxed">
                Most traditional agencies rely on slow, outsourced stock imagery that audiences ignore. Evolve deploys a swift, in-house team shooting high-converting visual triggers and platform-native hooks customized for local demographics.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 mt-8 pt-6 border-t border-white/5 pointer-events-none">
              <div className="bg-red-500/5 border border-red-500/10 p-3 rounded-xl">
                <span className="flex items-center gap-1.5 text-red-400 text-[10px] font-bold uppercase tracking-wider mb-1">
                  <ShieldAlert className="w-3.5 h-3.5" /> Traditional Way
                </span>
                <p className="text-[11px] text-zinc-400 leading-relaxed">Generic stock photos and static Facebook templates.</p>
              </div>
              <div className="bg-brand/10 border border-brand/20 p-3 rounded-xl">
                <span className="flex items-center gap-1.5 text-brand-light text-[10px] font-bold uppercase tracking-wider mb-1">
                  <BadgeCheck className="w-3.5 h-3.5" /> Evolve Engine
                </span>
                <p className="text-[11px] text-white leading-relaxed">Virality-engineered short-form hooks tailored for local audiences.</p>
              </div>
            </div>
          </ParallaxCard>

          {/* Bento Card 2: Custom Web Engineering */}
          <ParallaxCard 
            className="glass-panel border border-white/5 bg-zinc-900/20 rounded-2xl hover:border-accent/20 transition-all duration-300"
            innerClassName="w-full h-full p-8 flex flex-col justify-between"
          >
            <div className="pointer-events-none">
              <div className="flex items-center gap-2 mb-4">
                <span className="w-1.5 h-6 bg-accent rounded" />
                <h4 className="text-xl font-display font-bold text-white">Web Experience Engineering</h4>
              </div>
              <p className="text-zinc-400 text-xs leading-relaxed">
                Stop routing expensive ad traffic to slow website builders with long loading times. We write high-speed, lightweight React-Vite web interfaces to ensure instant 0.1-second rendering. This single optimization can double your local signups immediately.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 mt-8 pt-6 border-t border-white/5 pointer-events-none">
              <div className="bg-red-500/5 border border-red-500/10 p-3 rounded-xl">
                <span className="flex items-center gap-1.5 text-red-400 text-[10px] font-bold uppercase tracking-wider mb-1">
                  <ShieldAlert className="w-3.5 h-3.5" /> Traditional Way
                </span>
                <p className="text-[11px] text-zinc-400 leading-relaxed">Heavy templates with 3s+ loading bottlenecks on mobile networks.</p>
              </div>
              <div className="bg-accent/15 border border-accent/30 p-3 rounded-xl">
                <span className="flex items-center gap-1.5 text-accent-light text-[10px] font-bold uppercase tracking-wider mb-1">
                  <BadgeCheck className="w-3.5 h-3.5" /> Evolve Engine
                </span>
                <p className="text-[11px] text-white leading-relaxed">Bespoke performance-coded interactive apps that load instantly under 0.1s.</p>
              </div>
            </div>
          </ParallaxCard>

          {/* Bento Card 3: Live Campaign Auditing */}
          <ParallaxCard 
            className="glass-panel border border-white/5 bg-zinc-900/20 rounded-2xl hover:border-brand/20 transition-all duration-300"
            innerClassName="w-full h-full p-8 flex flex-col justify-between"
          >
            <div className="pointer-events-none">
              <div className="flex items-center gap-2 mb-4">
                <span className="w-1.5 h-6 bg-brand rounded" />
                <h4 className="text-xl font-display font-bold text-white">Live Data Transparency</h4>
              </div>
              <p className="text-zinc-400 text-xs leading-relaxed">
                Traditional agencies hide poor returns behind complex monthly spreadsheets sent weeks late. We provide you with a dedicated real-time client pipeline dashboard showing active leads, conversion paths, and raw spend metrics as they happen.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 mt-8 pt-6 border-t border-white/5 pointer-events-none">
              <div className="bg-red-500/5 border border-red-500/10 p-3 rounded-xl">
                <span className="flex items-center gap-1.5 text-red-400 text-[10px] font-bold uppercase tracking-wider mb-1">
                  <ShieldAlert className="w-3.5 h-3.5" /> Traditional Way
                </span>
                <p className="text-[11px] text-zinc-400 leading-relaxed">Convoluted, delayed PDF reports on vanity metrics.</p>
              </div>
              <div className="bg-brand/10 border border-brand/20 p-3 rounded-xl">
                <span className="flex items-center gap-1.5 text-brand-light text-[10px] font-bold uppercase tracking-wider mb-1">
                  <BadgeCheck className="w-3.5 h-3.5" /> Evolve Engine
                </span>
                <p className="text-[11px] text-white leading-relaxed">Bespoke dynamic pipelines synced with your sales ledger.</p>
              </div>
            </div>
          </ParallaxCard>

          {/* Bento Card 4: Multi-Channel Synchronization */}
          <ParallaxCard 
            className="glass-panel border border-white/5 bg-zinc-900/20 rounded-2xl hover:border-accent/20 transition-all duration-300"
            innerClassName="w-full h-full p-8 flex flex-col justify-between"
          >
            <div className="pointer-events-none">
              <div className="flex items-center gap-2 mb-4">
                <span className="w-1.5 h-6 bg-accent rounded" />
                <h4 className="text-xl font-display font-bold text-white">Unified Multi-Channel Funnel</h4>
              </div>
              <p className="text-zinc-400 text-xs leading-relaxed">
                Do not run paid ads on one channel, post videos randomly on another, and build Web assets on a third. We synchronize paid channels (Meta & Google Search Intent) and organic (TikTok & Telegram) into a centralized, auto-optimizing user acquisition loop.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 mt-8 pt-6 border-t border-white/5 pointer-events-none">
              <div className="bg-red-500/5 border border-red-500/10 p-3 rounded-xl">
                <span className="flex items-center gap-1.5 text-red-400 text-[10px] font-bold uppercase tracking-wider mb-1">
                  <ShieldAlert className="w-3.5 h-3.5" /> Traditional Way
                </span>
                <p className="text-[11px] text-zinc-400 leading-relaxed">Disconnected platforms causing massive lead leakage.</p>
              </div>
              <div className="bg-accent/15 border border-accent/30 p-3 rounded-xl">
                <span className="flex items-center gap-1.5 text-accent-light text-[10px] font-bold uppercase tracking-wider mb-1">
                  <BadgeCheck className="w-3.5 h-3.5" /> Evolve Engine
                </span>
                <p className="text-[11px] text-white leading-relaxed">All channels feed a centralized, local conversion pipeline.</p>
              </div>
            </div>
          </ParallaxCard>
        </div>
      </section>

    </div>
  );
}
