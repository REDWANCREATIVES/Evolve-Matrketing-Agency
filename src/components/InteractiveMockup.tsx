import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, TrendingUp, Users, ArrowUpRight, CheckCircle, RefreshCw } from 'lucide-react';

export default function InteractiveMockup() {
  const [activeChannel, setActiveChannel] = useState<'social' | 'web' | 'paid'>('social');
  const [liveLeads, setLiveLeads] = useState<number>(472);
  const [metrics, setMetrics] = useState({
    val1: '+340%',
    val2: '1.2M+',
    val3: '8.4%',
    label1: 'ORGANIC GROWTH',
    label2: 'TOTAL REACH',
    label3: 'ENGAGEMENT RATE'
  });

  // Periodically increment leads to simulate a live database pipeline
  useEffect(() => {
    const interval = setInterval(() => {
      setLiveLeads((prev) => prev + Math.floor(Math.random() * 3) + 1);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  // Update metrics based on channels
  useEffect(() => {
    if (activeChannel === 'social') {
      setMetrics({
        val1: '+340%',
        val2: '1.2M+',
        val3: '8.4%',
        label1: 'ORGANIC GROWTH',
        label2: 'TOTAL REACH',
        label3: 'ENGAGEMENT RATE'
      });
    } else if (activeChannel === 'web') {
      setMetrics({
        val1: '0.1s',
        val2: '+42%',
        val3: '18.5%',
        label1: 'LOAD TIME',
        label2: 'CONVERSION LIFT',
        label3: 'BOUNCE RATE'
      });
    } else {
      setMetrics({
        val1: '5.8x',
        val2: '$12.40',
        val3: '4.8%',
        label1: 'REAL-TIME ROAS',
        label2: 'TARGET CPA',
        label3: 'CTR INDEX'
      });
    }
  }, [activeChannel]);

  const getGraphTitle = () => {
    if (activeChannel === 'social') return 'Organic Audience Reach';
    if (activeChannel === 'web') return 'Web Conversion Volume';
    return 'Funnel Campaign Leads';
  };

  return (
    <div className="relative w-full max-w-2xl mx-auto perspective-card">
      {/* 3D glow backdrops */}
      <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-brand to-accent opacity-20 blur-2xl group-hover:opacity-30 transition-all duration-1000" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-brand/10 rounded-full blur-3xl pointer-events-none" />

      {/* Main glass card dashboard */}
      <div className="relative glass-panel rounded-2xl border border-white/10 p-5 shadow-2xl overflow-hidden">
        {/* Mockup Header bar */}
        <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-4">
          <div className="flex items-center gap-2">
            <div className="flex gap-1.5">
              <span className="w-3 h-3 rounded-full bg-red-500/80 block" />
              <span className="w-3 h-3 rounded-full bg-yellow-500/80 block" />
              <span className="w-3 h-3 rounded-full bg-green-500/80 block" />
            </div>
            <span className="text-[10px] font-mono tracking-wider text-zinc-500 uppercase ml-2 bg-zinc-900/80 px-2 py-0.5 rounded border border-white/5">
              live_campaign_tracker.sh
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Pipeline Live
            </span>
          </div>
        </div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-4">
          {/* Main Traffic Switcher */}
          <div className="md:col-span-1 flex flex-col gap-2">
            <span className="text-[10px] font-semibold uppercase tracking-widest text-zinc-400 px-1">
              Select Tracker
            </span>
            {([
              { id: 'social', label: 'Social Brand', sub: 'Growth' },
              { id: 'web', label: 'Web Dev', sub: 'UI/UX' },
              { id: 'paid', label: 'Paid Ads', sub: 'ROI' }
            ] as const).map((channel) => (
              <button
                key={channel.id}
                onClick={() => setActiveChannel(channel.id)}
                id={`channel-btn-${channel.id}`}
                className={`relative flex flex-col p-2.5 rounded-lg border text-xs font-medium transition-all text-left ${
                  activeChannel === channel.id
                    ? 'bg-brand/15 border-brand/50 text-white shadow-[0_0_15px_-3px_rgba(139,92,246,0.3)]'
                    : 'bg-zinc-950/40 border-white/5 text-zinc-400 hover:bg-zinc-900/60 hover:border-white/10 hover:text-white'
                }`}
              >
                <span className="font-bold">{channel.label}</span>
                <span className="text-[9px] font-mono text-zinc-500 mt-0.5 uppercase tracking-wider">
                  {channel.sub}
                </span>
                {activeChannel === channel.id && (
                  <motion.div
                    layoutId="activeIndicator"
                    className="absolute inset-y-0 left-0 w-1 bg-brand rounded-l-lg"
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </div>

          {/* Central Graph & Pipeline metrics */}
          <div className="md:col-span-2 bg-zinc-950/60 border border-white/5 rounded-xl p-3 flex flex-col justify-between">
            <div className="flex justify-between items-start mb-2">
              <div>
                <span className="text-[10px] font-mono text-zinc-500 block uppercase">{getGraphTitle()}</span>
                <span className="text-2xl font-bold text-white tracking-tight font-mono">
                  {liveLeads.toLocaleString()}
                </span>
              </div>
              <div className="text-right">
                <span className="text-[10px] font-mono text-zinc-500 block uppercase">Conversion Rate</span>
                <span className="text-sm font-semibold text-accent-light flex items-center justify-end gap-1 font-mono">
                  <TrendingUp className="w-3.5 h-3.5" />
                  +28.4%
                </span>
              </div>
            </div>

            {/* Custom Interactive Graphical Bars */}
            <div className="h-24 flex items-end gap-1.5 pt-4">
              {Array.from({ length: 12 }).map((_, index) => {
                // Dynamically vary heights based on channel and position
                const multiplier = activeChannel === 'social' 
                  ? [40, 55, 45, 65, 80, 70, 85, 95, 75, 90, 110, 120] 
                  : activeChannel === 'web'
                  ? [60, 50, 70, 65, 75, 85, 80, 95, 105, 115, 110, 125]
                  : [30, 45, 60, 50, 80, 95, 70, 85, 100, 120, 105, 130];
                
                const heightVal = multiplier[index % multiplier.length];
                return (
                  <div key={index} className="flex-1 flex flex-col justify-end h-full group">
                    <div className="text-[8px] text-zinc-500 font-mono text-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 mb-1">
                      {heightVal}
                    </div>
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: `${(heightVal / 130) * 100}%` }}
                      transition={{ type: 'spring', stiffness: 100, damping: 15 }}
                      className={`w-full rounded-t-sm transition-colors duration-300 ${
                        index === 11 
                          ? 'bg-gradient-to-t from-accent to-accent-light shadow-[0_0_12px_rgba(34,211,238,0.5)]' 
                          : 'bg-gradient-to-t from-brand/20 to-brand shadow-[0_0_8px_rgba(139,92,246,0.2)] hover:from-brand/40 hover:to-brand-light'
                      }`}
                    />
                  </div>
                );
              })}
            </div>

            <div className="flex justify-between items-center border-t border-white/5 pt-2 mt-2 text-[8px] font-mono text-zinc-500">
              <span>09:00 AM</span>
              <span>12:00 PM</span>
              <span>03:00 PM</span>
              <span>06:00 PM LIVE</span>
            </div>
          </div>
        </div>

        {/* Live Metrics Row */}
        <div className="grid grid-cols-3 gap-2 text-center">
          <div className="bg-zinc-900/50 border border-white/5 p-2 rounded-lg">
            <span className="text-[10px] text-zinc-500 font-mono block uppercase">{metrics.label1}</span>
            <span className="text-base font-bold text-gradient-accent tracking-tight font-mono">{metrics.val1}</span>
          </div>
          <div className="bg-zinc-900/50 border border-white/5 p-2 rounded-lg">
            <span className="text-[10px] text-zinc-500 font-mono block uppercase">{metrics.label2}</span>
            <span className="text-base font-bold text-white tracking-tight font-mono">{metrics.val2}</span>
          </div>
          <div className="bg-zinc-900/50 border border-white/5 p-2 rounded-lg">
            <span className="text-[10px] text-zinc-500 font-mono block uppercase">{metrics.label3}</span>
            <span className="text-base font-bold text-white tracking-tight font-mono">{metrics.val3}</span>
          </div>
        </div>

        {/* Console / Status update footer */}
        <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-[10px] font-mono text-zinc-400">
          <div className="flex items-center gap-1.5 text-zinc-500">
            <Sparkles className="w-3 h-3 text-brand" />
            <span>AI Campaign Auto-Pilot Active</span>
          </div>
          <div className="text-[10px] font-semibold text-brand-light flex items-center gap-1">
            <RefreshCw className="w-3 h-3 animate-spin" />
            <span>Optimizing...</span>
          </div>
        </div>
      </div>

    </div>
  );
}
