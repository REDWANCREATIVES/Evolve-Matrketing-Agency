import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { pricingPackages, adProductionPacks, testimonialsData, faqsData } from '../data';
import { Check, X, ShieldCheck, Zap, ArrowRight, HelpCircle, Star, Quote, ChevronDown, ChevronUp, MessageSquare, Award } from 'lucide-react';

export default function Pricing() {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');
  const [activeFaqId, setActiveFaqId] = useState<string | null>(null);
  const [activeTestimonialIdx, setActiveTestimonialIdx] = useState<number>(0);

  const toggleFaq = (id: string) => {
    setActiveFaqId((prev) => (prev === id ? null : id));
  };

  const handleNextTestimonial = () => {
    setActiveTestimonialIdx((prev) => (prev + 1) % testimonialsData.length);
  };

  const handlePrevTestimonial = () => {
    setActiveTestimonialIdx((prev) => (prev - 1 + testimonialsData.length) % testimonialsData.length);
  };

  return (
    <div id="pricing-view" className="bg-zinc-950 min-h-screen pt-28 pb-16 bg-grid-pattern relative overflow-hidden text-left">
      {/* Decorative Radial glow backdrops */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] radial-glow pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] radial-glow-accent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-mono font-extrabold tracking-widest text-brand bg-brand/10 inline-block px-3 py-1 rounded-full mb-4 uppercase">
            MONTHLY RETAINERS
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-white tracking-tight">
            Core Packages
          </h2>
          <p className="text-zinc-400 text-sm mt-3">
            Three tiers engineered to match your growth stage — from consistent content presence to full-scale content dominance. Choose yearly billing for 20% organic discount.
          </p>

          {/* Billing Toggle Switch */}
          <div className="flex items-center justify-center gap-3 mt-8">
            <span className={`text-xs font-semibold ${billingCycle === 'monthly' ? 'text-white' : 'text-zinc-500'} transition-colors`}>
              Billed Monthly
            </span>
            <button
              onClick={() => setBillingCycle((cycle) => cycle === 'monthly' ? 'yearly' : 'monthly')}
              id="billing-cycle-toggle"
              className="w-12 h-6 rounded-full bg-zinc-900 border border-white/10 p-1 relative transition-all duration-300 cursor-pointer"
              aria-label="Toggle Billing Cycle"
            >
              <div
                className={`w-4 h-4 rounded-full shadow-md transition-all duration-300 ${
                  billingCycle === 'yearly' ? 'translate-x-6 bg-brand' : 'translate-x-0 bg-brand-dark'
                }`}
              />
            </button>
            <span className={`text-xs font-semibold flex items-center gap-1.5 ${billingCycle === 'yearly' ? 'text-brand' : 'text-zinc-500'} transition-colors`}>
              Billed Yearly
              <span className="bg-brand/10 text-brand text-[9px] font-mono font-extrabold py-0.5 px-2 rounded-full border border-brand/20 animate-pulse">
                SAVE 20%
              </span>
            </span>
          </div>
        </div>

        {/* Strategic Pricing Tiers Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch mb-24">
          {pricingPackages.map((tier) => {
            const price = billingCycle === 'monthly' ? tier.priceMonthly : tier.priceYearly;
            const isStandard = tier.id === 'tier-standard';
            
            return (
              <div
                key={tier.id}
                id={`pricing-card-${tier.id}`}
                className={`relative rounded-3xl flex flex-col justify-between p-8 border shadow-2xl transition-all duration-500 ${
                  isStandard
                    ? 'bg-[#082024]/75 border-brand scale-100 lg:scale-105 z-10 shadow-[0_0_50px_rgba(189,253,0,0.15)] bg-gradient-to-b from-[#082024] to-transparent'
                    : 'bg-zinc-900/30 border-white/5 hover:border-white/15'
                }`}
              >
                {/* Visual Popular Badge */}
                {isStandard && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                    <span className="bg-brand text-black text-[10px] font-mono font-extrabold tracking-widest uppercase px-4 py-1.5 rounded-full border border-brand-light shadow-[0_0_15px_rgba(189,253,0,0.5)]">
                      {tier.badge}
                    </span>
                  </div>
                )}

                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-display font-extrabold text-white tracking-wide uppercase">
                      {tier.name}
                    </h3>
                    {isStandard && <Award className="w-5 h-5 text-brand" />}
                  </div>

                  {/* Videos Count Badge */}
                  <div className="mb-4">
                    <span className={`inline-block text-[11px] font-mono font-bold px-3 py-1 rounded-full uppercase tracking-wider border ${
                      isStandard 
                        ? 'bg-brand text-black border-brand-light' 
                        : 'bg-zinc-950 text-zinc-400 border-white/10'
                    }`}>
                      {tier.videosPerMonth}
                    </span>
                  </div>

                  <p className="text-zinc-400 text-xs leading-relaxed min-h-[40px] mb-6">
                    {tier.description}
                  </p>

                  <div className="flex items-baseline gap-1 mb-8">
                    <span className="text-4xl sm:text-5xl font-display font-extrabold text-white tracking-tight font-mono">
                      {price.toLocaleString()}
                    </span>
                    <span className="text-zinc-500 text-xs font-mono ml-2">ETB / month</span>
                  </div>

                  {/* Bulleted Package Features */}
                  <div className="space-y-4 border-t border-white/5 pt-6">
                    <p className="text-white text-[10px] font-mono font-bold tracking-widest uppercase">What's Included:</p>
                    <ul className="space-y-3">
                      {tier.features.map((feat, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-xs">
                          {feat.included ? (
                            <Check className="w-4 h-4 text-brand shrink-0 mt-0.5" />
                          ) : (
                            <X className="w-4 h-4 text-zinc-600 shrink-0 mt-0.5" />
                          )}
                          <span className={feat.included ? 'text-zinc-300' : 'text-zinc-600 line-through'}>
                            {feat.text}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-10 pt-6 border-t border-white/5">
                  <button
                    id={`pricing-cta-${tier.id}`}
                    className={`w-full py-3 px-4 rounded-xl text-xs font-bold tracking-widest uppercase transition-all duration-300 flex items-center justify-center gap-1.5 cursor-pointer ${
                      isStandard
                        ? 'bg-brand text-black shadow-[0_4px_25px_rgba(189,253,0,0.3)] hover:bg-brand-light'
                        : 'bg-white/5 text-zinc-300 hover:text-white hover:bg-white/10 border border-white/5 hover:border-white/15'
                    }`}
                  >
                    <span>{tier.ctaText}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <p className="text-[10px] text-zinc-500 text-center font-mono mt-3">NO LONG-TERM CONTRACTS REQUIRED</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Ad Production Packs Section */}
        <section className="mb-24 relative" id="ad-production-packs">
          <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-brand/10 to-accent/10 opacity-10 blur-xl pointer-events-none" />
          <div className="relative bg-zinc-900/30 border border-white/5 rounded-3xl p-6 sm:p-8 lg:p-12 shadow-2xl">
            {/* Section Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4 border-b border-white/5 pb-6">
              <div>
                <span className="text-xs font-mono font-extrabold tracking-widest text-brand bg-brand/10 inline-block px-3 py-1 rounded-full mb-3 uppercase">
                  ADD-ON SERVICES
                </span>
                <h3 className="text-2xl sm:text-3xl font-display font-extrabold text-white">Ad Production Packs</h3>
                <p className="text-zinc-400 text-xs sm:text-sm mt-2 max-w-2xl">
                  Standalone paid advertising packages, bookable as a retainer add-on or independently.
                </p>
              </div>
              <span className="bg-[#082024] text-brand text-[10px] font-mono font-bold py-1.5 px-4 rounded-full border border-brand/20 shrink-0 self-start md:self-auto">
                PAID AD PRODUCTION
              </span>
            </div>

            {/* Ad Packs Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
              {adProductionPacks.map((pack) => {
                const isPremium = pack.id === 'ad-premium';
                const isStandard = pack.id === 'ad-standard';
                
                return (
                  <div
                    key={pack.id}
                    className={`rounded-2xl p-6 border transition-all duration-300 flex flex-col justify-between ${
                      isPremium
                        ? 'bg-brand text-black border-brand shadow-[0_0_40px_rgba(189,253,0,0.2)]'
                        : isStandard
                          ? 'bg-[#082024]/75 border-brand/40 text-white'
                          : 'bg-zinc-950/50 border-white/5 text-white hover:border-white/15'
                    }`}
                  >
                    <div>
                      {/* Pack Type Header */}
                      <div className="flex justify-between items-start mb-4">
                        <span className={`text-[10px] font-mono font-bold tracking-widest uppercase ${
                          isPremium ? 'text-black/60' : 'text-zinc-400'
                        }`}>
                          {pack.name}
                        </span>
                        {pack.discountBadge && (
                          <span className={`text-[9px] font-mono font-extrabold px-2 py-0.5 rounded-full uppercase tracking-wider ${
                            isPremium ? 'bg-black text-brand' : 'bg-brand text-black'
                          }`}>
                            {pack.discountBadge}
                          </span>
                        )}
                      </div>

                      {/* Number of Ads Title */}
                      <h4 className={`text-2xl font-display font-extrabold mb-1 tracking-tight ${
                        isPremium ? 'text-black' : 'text-white'
                      }`}>
                        {pack.adsCount}
                      </h4>

                      <p className={`text-[11px] font-mono uppercase tracking-wider ${
                        isPremium ? 'text-black/50' : 'text-zinc-500'
                      }`}>
                        Monthly Fee
                      </p>

                      {/* Pricing Tag */}
                      <div className="flex items-baseline gap-2 mt-2 mb-4">
                        {pack.standardFee && (
                          <span className={`text-sm line-through ${
                            isPremium ? 'text-black/40' : 'text-zinc-500'
                          }`}>
                            ETB {pack.standardFee.toLocaleString()}
                          </span>
                        )}
                        <span className={`text-2xl font-mono font-extrabold ${
                          isPremium ? 'text-black' : 'text-brand'
                        }`}>
                          ETB {pack.monthlyFee.toLocaleString()}
                        </span>
                      </div>

                      {/* Description */}
                      <p className={`text-xs mb-6 min-h-[36px] ${
                        isPremium ? 'text-black/80' : 'text-zinc-400'
                      }`}>
                        {pack.description}
                      </p>

                      {/* Bullet Features */}
                      <ul className={`space-y-2 border-t pt-4 ${
                        isPremium ? 'border-black/10' : 'border-white/5'
                      }`}>
                        {pack.features.map((feat, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-[11px]">
                            <Check className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${
                              isPremium ? 'text-black' : 'text-brand'
                            }`} />
                            <span className={isPremium ? 'text-black/90 font-medium' : 'text-zinc-300'}>
                              {feat}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* CTA Button */}
                    <button
                      id={`ad-pack-cta-${pack.id}`}
                      className={`w-full mt-8 py-2.5 px-4 rounded-xl text-[10px] font-bold uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                        isPremium
                          ? 'bg-black text-brand hover:bg-zinc-900 shadow-lg'
                          : 'bg-zinc-900/60 text-zinc-300 hover:text-white border border-white/10 hover:border-brand/40'
                      }`}
                    >
                      Book Pack Retainer
                    </button>
                  </div>
                );
              })}
            </div>

            {/* Ad Pack Comparison Table Section */}
            <div className="border-t border-white/5 pt-10">
              <h4 className="text-sm font-mono font-extrabold text-white tracking-wider uppercase mb-6 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-brand animate-pulse" />
                Ad Pack Overview
                <span className="text-[10px] font-normal text-zinc-500 normal-case ml-auto font-sans tracking-normal hidden sm:inline">
                  CREATIVE PRODUCTION RATE BREAKDOWN
                </span>
              </h4>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-white/5 text-[10px] font-mono text-zinc-500 uppercase tracking-widest">
                      <th className="pb-3 font-semibold">Pack</th>
                      <th className="pb-3 font-semibold">Ads / Month</th>
                      <th className="pb-3 font-semibold">Rate / Month</th>
                      <th className="pb-3 font-semibold text-right">Per Ad Rate</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5 font-sans">
                    <tr className="hover:bg-white/[0.01] transition-colors">
                      <td className="py-4 font-bold text-white flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-brand" />
                        Basic
                      </td>
                      <td className="py-4 text-zinc-300">4 ads</td>
                      <td className="py-4 font-mono font-bold text-white">ETB 7,800</td>
                      <td className="py-4 text-zinc-400 font-mono text-right">ETB 1,950 / ad</td>
                    </tr>
                    <tr className="hover:bg-white/[0.01] transition-colors">
                      <td className="py-4 font-bold text-white flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-brand" />
                        Standard
                      </td>
                      <td className="py-4 text-zinc-300">8 ads</td>
                      <td className="py-4 font-mono font-bold text-white">ETB 15,600</td>
                      <td className="py-4 text-zinc-400 font-mono text-right">ETB 1,950 / ad</td>
                    </tr>
                    <tr className="hover:bg-white/[0.01] transition-colors">
                      <td className="py-4 font-bold text-white flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-brand" />
                        Premium
                      </td>
                      <td className="py-4 text-zinc-300">12 ads</td>
                      <td className="py-4 font-mono font-bold text-white">ETB 23,400</td>
                      <td className="py-4 text-zinc-400 font-mono text-right">ETB 1,950 / ad</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Table Footnote */}
              <p className="text-[10px] text-zinc-500 font-mono leading-relaxed mt-6 border-t border-white/5 pt-4">
                * Ad packs cover creative production only. Media spend (Meta, Google, TikTok, etc.) is billed separately and client-managed.
              </p>
            </div>
          </div>
        </section>

        {/* Client Success Stories - Testimonials Slider Section */}
        <section className="mb-24 bg-zinc-900/30 border border-white/5 rounded-2xl p-8 lg:p-12 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-brand/5 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-accent/5 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">
            {/* Left intro details */}
            <div className="lg:col-span-5 text-left flex flex-col gap-4">
              <span className="text-xs font-mono font-extrabold tracking-widest text-accent bg-accent/10 inline-block px-3 py-1 rounded-full w-fit">
                CLIENT SUCCESS TESTIMONIALS
              </span>
              <h3 className="text-2xl sm:text-3xl font-display font-extrabold text-white tracking-tight leading-tight">
                Partner Case Outcomes
              </h3>
              <p className="text-zinc-400 text-xs leading-relaxed">
                We believe in establishing transparent, highly profitable long-term partnerships. Here is how our dynamic clients represent their growth results.
              </p>

              {/* Slider Navigation Controls & Client Selectors */}
              <div className="flex items-center gap-3 mt-4">
                <button
                  onClick={handlePrevTestimonial}
                  id="testimonial-prev-btn"
                  className="w-10 h-10 rounded-full bg-zinc-950 border border-white/5 hover:border-brand/40 text-zinc-400 hover:text-white flex items-center justify-center transition-all cursor-pointer"
                  aria-label="Previous Testimonial"
                >
                  ←
                </button>
                <span className="text-xs font-mono text-zinc-500 font-semibold">
                  {activeTestimonialIdx + 1} / {testimonialsData.length}
                </span>
                <button
                  onClick={handleNextTestimonial}
                  id="testimonial-next-btn"
                  className="w-10 h-10 rounded-full bg-zinc-950 border border-white/5 hover:border-brand/40 text-zinc-400 hover:text-white flex items-center justify-center transition-all cursor-pointer"
                  aria-label="Next Testimonial"
                >
                  →
                </button>
              </div>

              {/* Quick Client Selection Pills */}
              <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-white/5">
                {testimonialsData.map((t, idx) => (
                  <button
                    key={t.id}
                    onClick={() => setActiveTestimonialIdx(idx)}
                    className={`text-[11px] font-mono px-3 py-1.5 rounded-lg border transition-all cursor-pointer ${
                      idx === activeTestimonialIdx
                        ? 'bg-brand text-black border-brand font-bold shadow-[0_0_15px_rgba(189,253,0,0.25)]'
                        : 'bg-zinc-950/70 border-white/10 text-zinc-400 hover:text-white hover:border-white/25'
                    }`}
                  >
                    {t.company}
                  </button>
                ))}
              </div>
            </div>

            {/* Right Testimonial card with zoom effect */}
            <div className="lg:col-span-7 relative">
              <AnimatePresence mode="wait">
                {testimonialsData.map((test, idx) => {
                  if (idx !== activeTestimonialIdx) return null;
                  return (
                    <motion.div
                      key={test.id}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.4 }}
                      className="bg-zinc-950/80 border border-white/10 rounded-xl p-6 sm:p-8 text-left flex flex-col gap-6 shadow-xl relative"
                    >
                      <Quote className="absolute top-6 right-6 w-10 h-10 text-brand opacity-10" />

                      {/* Client Key Metric Highlight & Client Badge */}
                      <div className="flex items-center justify-between flex-wrap gap-3">
                        <div className="bg-brand/10 border border-brand/20 rounded-lg p-3 inline-flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full bg-brand-light animate-pulse" />
                          <span className="text-xs font-mono font-bold text-brand-light uppercase">
                            OUTCOME: <span className="text-white ml-1">{test.stats}</span>
                          </span>
                        </div>
                        <span className="text-xs font-mono font-bold px-3 py-1.5 rounded-lg bg-[#082024] border border-brand/30 text-brand">
                          {test.company}
                        </span>
                      </div>

                      <p className="text-zinc-200 text-sm leading-relaxed font-medium italic">
                        {test.quote}
                      </p>

                      <div className="flex items-center gap-3 pt-4 border-t border-white/5">
                        <img
                          src={test.avatar}
                          alt={test.name}
                          referrerPolicy="no-referrer"
                          className="w-10 h-10 rounded-full object-cover border border-white/10"
                        />
                        <div>
                          <h4 className="text-white text-xs font-bold uppercase">{test.name}</h4>
                          <p className="text-zinc-500 text-[10px] font-mono uppercase mt-0.5">
                            {test.role}, <span className="text-brand-light font-semibold">{test.company}</span>
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>
          </div>
        </section>

        {/* Minimalist Accordion FAQ Block */}
        <section className="max-w-4xl mx-auto py-10 relative">
          <div className="text-center mb-12">
            <span className="text-xs font-mono font-extrabold tracking-widest text-accent bg-accent/10 inline-block px-3 py-1 rounded-full mb-4">
              DOCK OF INFORMATION
            </span>
            <h3 className="text-2xl sm:text-3xl font-display font-extrabold text-white tracking-tight">
              High-Intent Onboarding FAQs
            </h3>
          </div>

          <div className="space-y-4">
            {faqsData.map((faq) => {
              const isOpen = activeFaqId === faq.id;
              return (
                <div
                  key={faq.id}
                  className="bg-zinc-900/20 border border-white/5 rounded-xl overflow-hidden transition-all duration-300 hover:border-white/10"
                >
                  <button
                    onClick={() => toggleFaq(faq.id)}
                    id={`faq-btn-${faq.id}`}
                    className="w-full py-4.5 px-6 flex items-center justify-between text-left focus:outline-none cursor-pointer"
                  >
                    <span className="text-white font-semibold text-sm sm:text-base flex items-center gap-2.5">
                      <HelpCircle className="w-4 h-4 text-brand-light shrink-0" />
                      {faq.question}
                    </span>
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4 text-zinc-400" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-zinc-400" />
                    )}
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <div className="px-6 pb-6 pt-1 text-zinc-400 text-xs sm:text-sm leading-relaxed border-t border-white/5">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
