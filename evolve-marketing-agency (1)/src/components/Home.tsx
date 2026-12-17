import { motion } from 'motion/react';
import { Megaphone, Video, Terminal, ArrowRight, ArrowUpRight, ShieldCheck, Sparkles, Trophy } from 'lucide-react';
import { Service } from '../types';
import { servicesData } from '../data';
import InteractiveMockup from './InteractiveMockup';

interface HomeProps {
  setCurrentPage: (page: string) => void;
}

export default function Home({ setCurrentPage }: HomeProps) {
  // Premium services for the scrolling marquee
  const servicesMarquee = [
    'Video Editing',
    'Social Media Management',
    'Branding',
    'Shooting Events',
    'Web Development',
    'SEO',
    'Paid Ads'
  ];

  const handleCtaClick = () => {
    setCurrentPage('pricing');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const getServiceIcon = (iconName: string) => {
    switch (iconName) {
      case 'Megaphone': return <Megaphone className="w-5 h-5" />;
      case 'Video': return <Video className="w-5 h-5" />;
      case 'Terminal': return <Terminal className="w-5 h-5" />;
      default: return <Megaphone className="w-5 h-5" />;
    }
  };

  return (
    <div id="home-view" className="bg-zinc-950 min-h-screen pt-24 pb-16 overflow-hidden bg-grid-pattern">
      {/* Hero Section */}
      <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-20">
        {/* Glow effect */}
        <div className="absolute top-1/4 left-1/4 -translate-x-1/2 w-96 h-96 radial-glow pointer-events-none" />
        <div className="absolute top-1/3 right-1/4 translate-x-1/2 w-[450px] h-[450px] radial-glow-accent pointer-events-none" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center relative z-10">
          {/* Hero copywriting */}
          <div className="lg:col-span-6 flex flex-col items-start gap-6 text-left">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-brand/10 text-brand-light border border-brand/20"
            >
              <Sparkles className="w-3.5 h-3.5 text-accent" />
              <span>THE EVOLUTION OF MULTI-CHANNEL SCALING</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-display font-extrabold text-white leading-[1.1] tracking-tight"
            >
              We Evolve Brands <br />
              <span className="text-gradient">Into Market Leaders.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-zinc-400 text-sm sm:text-base leading-relaxed max-w-lg"
            >
              Stop settling for fragmented strategies. Evolve integrates elite short-form production, hyper-targeted performance marketing, and ultra-high-converting custom Web platforms into a unified scaling engine.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto"
            >
              <button
                onClick={handleCtaClick}
                id="hero-cta-primary"
                className="relative py-3.5 px-8 rounded-full text-xs font-extrabold tracking-widest uppercase text-zinc-950 bg-brand hover:bg-brand-dark shadow-[0_0_20px_rgba(189,253,0,0.3)] hover:shadow-[0_0_30px_rgba(189,253,0,0.5)] transition-all duration-300"
              >
                Scale Your Brand
              </button>

              <button
                onClick={() => {
                  setCurrentPage('projects');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                id="hero-cta-secondary"
                className="flex items-center justify-center gap-1.5 py-3 px-6 rounded-full text-xs font-bold tracking-widest uppercase text-zinc-300 hover:text-white bg-white/5 hover:bg-white/10 border border-white/5 hover:border-white/15 transition-all"
              >
                View Case Studies
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </motion.div>

            {/* Micro proof badges */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="grid grid-cols-2 gap-4 border-t border-white/5 pt-6 w-full max-w-md"
            >
              <div className="flex items-center gap-2">
                <Trophy className="w-4 h-4 text-accent" />
                <span className="text-[11px] font-mono text-zinc-400 font-semibold uppercase">8-Figure Client Milestones</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-brand-light" />
                <span className="text-[11px] font-mono text-zinc-400 font-semibold uppercase">Real-Time ROI Auditing</span>
              </div>
            </motion.div>
          </div>

          {/* Interactive mockup side */}
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
            >
              <InteractiveMockup />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Trust Bar (Client Marquee) */}
      <section className="bg-zinc-950 border-y border-white/5 py-10 overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-4">
          <p className="text-center text-[10px] font-mono font-bold tracking-widest text-zinc-500 uppercase">
            OUR SERVICES
          </p>
        </div>

        {/* Marquee Container */}
        <div className="relative flex overflow-x-hidden w-full">
          <div className="animate-marquee whitespace-nowrap flex gap-12 pr-12">
            {[...servicesMarquee, ...servicesMarquee, ...servicesMarquee].map((service, idx) => (
              <div
                key={idx}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl border border-white/5 bg-zinc-900/30 text-zinc-400 font-display font-extrabold tracking-wider text-sm hover:text-white hover:border-brand/30 transition-all duration-300"
              >
                <div className="w-1.5 h-1.5 rounded-full bg-brand" />
                {service}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Services Overview Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 relative">
        {/* Glow behind section */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-brand/5 blur-[120px] pointer-events-none" />

        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-mono font-extrabold tracking-widest text-brand-light uppercase bg-brand/10 inline-block px-3 py-1 rounded-full mb-4">
            Bespoke Creative Capabilities
          </h2>
          <h3 className="text-3xl sm:text-4xl font-display font-extrabold text-white tracking-tight">
            Our Core Scaling Ecosystem
          </h3>
          <p className="text-zinc-400 text-sm sm:text-base mt-4 max-w-xl mx-auto">
            We do not sell general digital services. We construct a multi-channel funnel that captures human attention and converts it into secure revenue.
          </p>
        </div>

        {/* Services Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {servicesData.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              id={`service-card-${service.id}`}
              className="glass-panel glass-panel-hover rounded-2xl p-6 flex flex-col justify-between group cursor-pointer"
              onClick={() => setCurrentPage('projects')}
            >
              <div>
                {/* Icon Circle */}
                <div className="w-10 h-10 rounded-xl bg-zinc-900 border border-white/10 flex items-center justify-center text-brand-light group-hover:bg-brand group-hover:text-white group-hover:border-brand transition-all duration-300 shadow-md">
                  {getServiceIcon(service.icon)}
                </div>

                <div className="mt-6 flex items-center justify-between">
                  <h4 className="text-lg font-bold text-white group-hover:text-brand-light transition-colors duration-300">
                    {service.title}
                  </h4>
                  <span className="text-[10px] font-mono text-zinc-500 bg-zinc-950 px-2.5 py-0.5 rounded border border-white/5 font-semibold">
                    {service.metric}
                  </span>
                </div>

                <p className="text-zinc-400 text-xs leading-relaxed mt-3">
                  {service.description}
                </p>

                {/* Bulleted Features */}
                <ul className="mt-6 space-y-2.5">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-[11px] text-zinc-300">
                      <span className="w-1 h-1 rounded-full bg-accent mt-1.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Card Footer CTA indicator */}
              <div className="mt-8 pt-4 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-zinc-400 group-hover:text-white transition-colors duration-300">
                <span>EXPLORE WORK</span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform text-brand-light" />
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
