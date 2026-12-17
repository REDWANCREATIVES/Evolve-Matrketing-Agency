import { useState } from 'react';
import { motion } from 'motion/react';
import { TrendingUp, Award, BarChart3 } from 'lucide-react';

interface ClientResult {
  id: string;
  client: string;
  channel: string;
  headlineMetric: string;
  headlineLabel: string;
  badge: string;
  growthBars: { stage: string; value: number }[];
  highlights: { label: string; value: string }[];
}

const CLIENT_RESULTS: ClientResult[] = [
  {
    id: 'hanan',
    client: 'Dr. Hanan',
    channel: 'Social Reels & Awareness',
    headlineMetric: '180K+',
    headlineLabel: 'Organic Reach in 2 Weeks',
    badge: '+55% Consults',
    growthBars: [
      { stage: 'W1', value: 28 },
      { stage: 'W2', value: 46 },
      { stage: 'W3', value: 72 },
      { stage: 'W4', value: 94 },
      { stage: 'W5', value: 118 },
      { stage: 'W6', value: 145 },
    ],
    highlights: [
      { label: 'ORGANIC REACH', value: '180K+' },
      { label: 'PATIENT INQUIRIES', value: '+45%' },
      { label: 'URGENT CONSULTS', value: '+55%' },
    ],
  },
  {
    id: 'yoya',
    client: 'Yoya Coffee',
    channel: 'Short-Form Content',
    headlineMetric: '+85%',
    headlineLabel: 'Social Engagement Lift',
    badge: '+80% Retention',
    growthBars: [
      { stage: 'M1', value: 35 },
      { stage: 'M2', value: 52 },
      { stage: 'M3', value: 68 },
      { stage: 'M4', value: 89 },
      { stage: 'M5', value: 108 },
      { stage: 'M6', value: 132 },
    ],
    highlights: [
      { label: 'ENGAGEMENT BOOST', value: '+85%' },
      { label: 'AUDIENCE RETENTION', value: '+80%' },
      { label: 'COURSE SIGNUPS', value: '+75%' },
    ],
  },
  {
    id: 'was',
    client: 'Was Machinery',
    channel: 'Targeted Social & Ads',
    headlineMetric: '+145%',
    headlineLabel: 'Inbound Inquiries (Month 1)',
    badge: '4.8x ROAS',
    growthBars: [
      { stage: 'W1', value: 25 },
      { stage: 'W2', value: 48 },
      { stage: 'W3', value: 76 },
      { stage: 'W4', value: 102 },
      { stage: 'W5', value: 124 },
      { stage: 'W6', value: 145 },
    ],
    highlights: [
      { label: 'INBOUND INQUIRIES', value: '+145%' },
      { label: 'CAMPAIGN ROAS', value: '4.8x' },
      { label: 'LEAD QUALITY', value: 'High-Intent' },
    ],
  },
  {
    id: 'ruaf',
    client: 'Ruaf Cafe',
    channel: 'Reels & Social Growth',
    headlineMetric: '95K+',
    headlineLabel: 'Real Local Engagements',
    badge: 'Daily Traffic',
    growthBars: [
      { stage: 'W1', value: 30 },
      { stage: 'W2', value: 49 },
      { stage: 'W3', value: 67 },
      { stage: 'W4', value: 88 },
      { stage: 'W5', value: 112 },
      { stage: 'W6', value: 136 },
    ],
    highlights: [
      { label: 'REAL ENGAGEMENTS', value: '95K+' },
      { label: 'FOOT TRAFFIC', value: 'Sustained' },
      { label: 'CONTENT FORMAT', value: 'Reels & TikTok' },
    ],
  },
  {
    id: 'kiya',
    client: 'Kiya Dentals',
    channel: 'Branding & Patient Ads',
    headlineMetric: 'ETB 350K+',
    headlineLabel: 'Bookings Generated (30 Days)',
    badge: 'Patient Growth',
    growthBars: [
      { stage: 'W1', value: 24 },
      { stage: 'W2', value: 45 },
      { stage: 'W3', value: 70 },
      { stage: 'W4', value: 98 },
      { stage: 'W5', value: 122 },
      { stage: 'W6', value: 148 },
    ],
    highlights: [
      { label: 'BOOKINGS VALUE', value: 'ETB 350K+' },
      { label: 'TIMEFRAME', value: 'First 30 Days' },
      { label: 'FOCUS', value: 'Patient Trust' },
    ],
  },
  {
    id: 'qaqa',
    client: 'Qaqa Machinery',
    channel: 'Industrial Social & Leads',
    headlineMetric: '+130%',
    headlineLabel: 'Equipment Sales Inquiries',
    badge: 'B2B Lead Scale',
    growthBars: [
      { stage: 'M1', value: 28 },
      { stage: 'M2', value: 46 },
      { stage: 'M3', value: 69 },
      { stage: 'M4', value: 92 },
      { stage: 'M5', value: 114 },
      { stage: 'M6', value: 138 },
    ],
    highlights: [
      { label: 'INQUIRY GROWTH', value: '+130%' },
      { label: 'BUYER TARGETING', value: 'Contractors' },
      { label: 'CHANNELS', value: 'Video & Ads' },
    ],
  },
  {
    id: 'arda',
    client: 'Arda Store',
    channel: 'Social Commerce & Reels',
    headlineMetric: '+160%',
    headlineLabel: 'Social Storefront Orders',
    badge: 'Direct Sales',
    growthBars: [
      { stage: 'W1', value: 26 },
      { stage: 'W2', value: 50 },
      { stage: 'W3', value: 74 },
      { stage: 'W4', value: 96 },
      { stage: 'W5', value: 126 },
      { stage: 'W6', value: 152 },
    ],
    highlights: [
      { label: 'ORDER VOLUME', value: '+160%' },
      { label: 'CONTENT', value: 'Product Reels' },
      { label: 'CONVERSION', value: 'Social DM & Web' },
    ],
  },
  {
    id: 'nejashi',
    client: 'Nejashi TV',
    channel: 'Broadcast & Motion Identity',
    headlineMetric: '96%',
    headlineLabel: 'Show Opening Retention & Reach',
    badge: '3 Show Intros',
    growthBars: [
      { stage: 'P1', value: 40 },
      { stage: 'P2', value: 62 },
      { stage: 'P3', value: 84 },
      { stage: 'P4', value: 105 },
      { stage: 'P5', value: 124 },
      { stage: 'P6', value: 144 },
    ],
    highlights: [
      { label: 'AUDIENCE REACH', value: '96%' },
      { label: 'VIEWER RETENTION', value: '95%' },
      { label: 'PRODUCTIONS', value: 'Broadcast Intros' },
    ],
  },
  {
    id: 'ajaeb',
    client: 'Ajaeb Building Materials',
    channel: 'Social Presence & Lead Ads',
    headlineMetric: '+120%',
    headlineLabel: 'Wholesale & Retail Inquiries',
    badge: 'Market Reach',
    growthBars: [
      { stage: 'M1', value: 25 },
      { stage: 'M2', value: 44 },
      { stage: 'M3', value: 66 },
      { stage: 'M4', value: 88 },
      { stage: 'M5', value: 110 },
      { stage: 'M6', value: 134 },
    ],
    highlights: [
      { label: 'INQUIRY LIFT', value: '+120%' },
      { label: 'AUDIENCE', value: 'Builders & Retail' },
      { label: 'STRATEGY', value: 'Reels & Paid Ads' },
    ],
  },
  {
    id: 'serebat',
    client: 'Serebat Restaurant',
    channel: 'Food Reels & Local Social',
    headlineMetric: '110K+',
    headlineLabel: 'Local Food & Dining Views',
    badge: 'Dine-In Growth',
    growthBars: [
      { stage: 'W1', value: 32 },
      { stage: 'W2', value: 54 },
      { stage: 'W3', value: 78 },
      { stage: 'W4', value: 100 },
      { stage: 'W5', value: 120 },
      { stage: 'W6', value: 142 },
    ],
    highlights: [
      { label: 'LOCAL VIEWS', value: '110K+' },
      { label: 'FOOT TRAFFIC', value: 'Daily Growth' },
      { label: 'FORMAT', value: 'Short-Form Reels' },
    ],
  },
];

export default function InteractiveMockup() {
  const [selectedId, setSelectedId] = useState<string>(CLIENT_RESULTS[0].id);
  const activeClient = CLIENT_RESULTS.find((item) => item.id === selectedId) ?? CLIENT_RESULTS[0];
  const maxVal = Math.max(...activeClient.growthBars.map((b) => b.value));

  return (
    <div className="relative w-full max-w-2xl mx-auto perspective-card">
      {/* Glow backdrops */}
      <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-brand to-accent opacity-20 blur-2xl transition-all duration-1000" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-brand/10 rounded-full blur-3xl pointer-events-none" />

      {/* Main Client Growth & Results Card */}
      <div className="relative glass-panel rounded-2xl border border-white/10 p-5 shadow-2xl overflow-hidden text-left">
        {/* Header Bar */}
        <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-brand/15 border border-brand/30 flex items-center justify-center text-brand">
              <BarChart3 className="w-4 h-4" />
            </div>
            <div>
              <span className="text-xs font-display font-bold text-white block leading-none">
                Client Social Growth &amp; Results
              </span>
              <span className="text-[10px] font-mono text-zinc-500 mt-1 block">
                Verified Scaling Outcomes
              </span>
            </div>
          </div>

          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-mono font-bold bg-brand/10 text-brand border border-brand/20">
            <Award className="w-3 h-3" />
            4.8x Avg ROAS
          </span>
        </div>

        {/* Scaled Clients Selector */}
        <div className="mb-4">
          <span className="text-[10px] font-semibold uppercase tracking-widest text-zinc-400 block mb-2">
            Scaled Clients ({CLIENT_RESULTS.length})
          </span>
          <div className="flex flex-wrap gap-1.5">
            {CLIENT_RESULTS.map((item) => {
              const isSelected = activeClient.id === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setSelectedId(item.id)}
                  id={`client-result-btn-${item.id}`}
                  className={`px-2.5 py-1.5 rounded-lg border text-[11px] font-semibold transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-brand text-black border-brand shadow-[0_0_14px_rgba(189,253,0,0.3)]'
                      : 'bg-zinc-950/60 border-white/10 text-zinc-300 hover:bg-zinc-900 hover:border-white/20 hover:text-white'
                  }`}
                >
                  {item.client}
                </button>
              );
            })}
          </div>
        </div>

        {/* Client Growth Chart */}
        <div className="bg-zinc-950/60 border border-white/5 rounded-xl p-4 flex flex-col justify-between mb-4">
          <div className="flex justify-between items-start gap-2 mb-2">
            <div>
              <span className="text-[10px] font-mono text-zinc-400 block uppercase">
                {activeClient.client} &bull; {activeClient.channel}
              </span>
              <span className="text-[10px] font-mono text-zinc-500 block uppercase mt-0.5">
                {activeClient.headlineLabel}
              </span>
              <span className="text-3xl font-display font-extrabold text-white tracking-tight mt-0.5 block">
                {activeClient.headlineMetric}
              </span>
            </div>
            <span className="text-[11px] font-mono font-bold text-accent-light bg-accent/10 border border-accent/20 px-2.5 py-1 rounded-full flex items-center gap-1 shrink-0">
              <TrendingUp className="w-3 h-3" />
              {activeClient.badge}
            </span>
          </div>

          {/* Growth Progression Bars */}
          <div className="h-24 flex items-end gap-2 pt-3">
            {activeClient.growthBars.map((bar, index) => {
              const isPeak = index === activeClient.growthBars.length - 1;
              return (
                <div key={`${activeClient.id}-${bar.stage}`} className="flex-1 flex flex-col justify-end h-full">
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: `${(bar.value / maxVal) * 100}%` }}
                    transition={{ type: 'spring', stiffness: 110, damping: 16, delay: index * 0.04 }}
                    className={`w-full rounded-t-md transition-colors duration-300 ${
                      isPeak
                        ? 'bg-gradient-to-t from-accent to-accent-light shadow-[0_0_12px_rgba(34,211,238,0.4)]'
                        : 'bg-gradient-to-t from-brand/25 to-brand shadow-[0_0_8px_rgba(189,253,0,0.15)]'
                    }`}
                  />
                </div>
              );
            })}
          </div>

          <div className="flex justify-between items-center border-t border-white/5 pt-2 mt-2 text-[9px] font-mono text-zinc-500">
            {activeClient.growthBars.map((bar) => (
              <span key={bar.stage} className="flex-1 text-center">
                {bar.stage}
              </span>
            ))}
          </div>
        </div>

        {/* Client Scaling Highlights Row */}
        <div className="grid grid-cols-3 gap-2 text-center">
          {activeClient.highlights.map((stat, idx) => (
            <div key={stat.label} className="bg-zinc-900/50 border border-white/5 p-2.5 rounded-lg">
              <span className="text-[9px] text-zinc-500 font-mono block uppercase tracking-wider">
                {stat.label}
              </span>
              <span
                className={`text-xs sm:text-sm font-bold tracking-tight font-mono mt-0.5 block ${
                  idx === 0 ? 'text-gradient-accent' : 'text-white'
                }`}
              >
                {stat.value}
              </span>
            </div>
          ))}
        </div>

        {/* Clean Summary Footer */}
        <div className="mt-4 pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-[10px] font-mono text-zinc-400">
          <span>950K+ Social Views Driven</span>
          <span className="text-brand font-semibold">Real Results Delivered For Clients</span>
        </div>
      </div>
    </div>
  );
}

