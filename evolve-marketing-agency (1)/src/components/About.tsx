import { Shield, Zap, TrendingUp } from 'lucide-react';

export default function About() {
  const pillars = [
    {
      icon: <Zap className="w-5 h-5 text-brand-light" />,
      title: 'Velocity',
      description: 'The market rewards speed. We execute content generation, funnel setups, and database updates in days, not months.'
    },
    {
      icon: <Shield className="w-5 h-5 text-accent" />,
      title: 'Precision',
      description: 'Zero guesswork. Every visual asset we design, video we edit, and keyword we rank is backed by real-time behavioral data.'
    },
    {
      icon: <TrendingUp className="w-5 h-5 text-emerald-400" />,
      title: 'Scalability',
      description: 'We construct server-side architectures, programmatic funnels, and tracking arrays engineered for compound expansion.'
    }
  ];

  return (
    <div id="about-view" className="bg-zinc-950 min-h-screen pt-28 pb-16 bg-grid-pattern relative overflow-hidden">
      {/* Glow Effects */}
      <div className="absolute top-1/4 right-0 w-96 h-96 radial-glow pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-[400px] h-[400px] radial-glow-accent pointer-events-none" />

      {/* Narrative Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Headline and Narrative */}
          <div className="lg:col-span-6 text-left flex flex-col gap-6">
            <span className="text-xs font-mono font-extrabold tracking-widest text-brand-light bg-brand/10 inline-block px-3 py-1 rounded-full w-fit">
              ABOUT THE AGENCY
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-white tracking-tight leading-tight">
              Bridging Elite Creative <br />
              With <span className="text-gradient">Data-Driven Strategy.</span>
            </h2>
            <p className="text-zinc-400 text-sm leading-relaxed">
              At Evolve, we realized that the modern marketing industry is fundamentally broken. Traditional agencies either offer stunning artistic layouts with zero performance analytics, or high-tech dashboards with absolutely dull visual storytelling.
            </p>
            <p className="text-zinc-400 text-sm leading-relaxed">
              We were founded to erase that division. We integrate world-class content production, bespoke web applications, and hyper-targeted paid digital media arrays into a high-conquest scaling engine that generates real-time compounding ROI.
            </p>
          </div>

          {/* Interactive Stat / Visual Box */}
          <div className="lg:col-span-6 relative">
            <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-brand to-accent opacity-20 blur-xl" />
            <div className="relative bg-zinc-900/60 border border-white/10 p-8 rounded-2xl flex flex-col justify-between h-96 shadow-2xl overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand/10 rounded-full blur-2xl group-hover:bg-brand/20 transition-all duration-500" />
              
              <div>
                <span className="text-[10px] font-mono text-zinc-500 block uppercase">OUR PRIMARY MANDATE</span>
                <p className="text-xl font-display font-bold text-white mt-3 leading-relaxed">
                  "We do not generate traffic. We engineer digital assets that convert total strangers into active partners."
                </p>
              </div>

              <div className="border-t border-white/5 pt-6 flex justify-between items-center text-left">
                <div>
                  <span className="text-3xl font-display font-extrabold text-white">100%</span>
                  <span className="text-[10px] font-mono text-zinc-400 block mt-1">NATIVE CODE (NO CODE TEMPLATES)</span>
                </div>
                <div>
                  <span className="text-3xl font-display font-extrabold text-accent">5.2x</span>
                  <span className="text-[10px] font-mono text-zinc-400 block mt-1">AVERAGE CLIENT CAMPAIGN ROAS</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Pillars Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h3 className="text-xs font-mono font-extrabold tracking-widest text-accent uppercase bg-accent/10 inline-block px-3 py-1 rounded-full mb-4">
            THE EVOLVE MANIFESTO
          </h3>
          <h4 className="text-2xl sm:text-3xl font-display font-extrabold text-white tracking-tight">
            Our Core Agency Pillars
          </h4>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {pillars.map((pillar, idx) => (
            <div
              key={idx}
              className="glass-panel glass-panel-hover rounded-2xl p-6 text-left flex flex-col gap-4 border border-white/5 bg-zinc-900/20"
            >
              <div className="w-10 h-10 rounded-xl bg-zinc-900 border border-white/10 flex items-center justify-center shadow-inner">
                {pillar.icon}
              </div>
              <h5 className="text-lg font-bold text-white tracking-tight">
                {pillar.title}
              </h5>
              <p className="text-zinc-400 text-xs leading-relaxed">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
