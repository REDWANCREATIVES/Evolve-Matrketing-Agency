import { useState, FormEvent, SVGProps } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Mail, CheckCircle2, Instagram, Phone, Briefcase, User } from 'lucide-react';
import { db } from '../lib/firebase';
import { collection, addDoc } from 'firebase/firestore';

const TelegramIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M21.5 2L2 11.5l6 2.5 11-8-8 9.5v5l3.5-3 5 4z" />
  </svg>
);

const TikTokIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
  </svg>
);

interface FooterProps {
  setCurrentPage: (page: string) => void;
}

export default function Footer({ setCurrentPage }: FooterProps) {
  const [clientName, setClientName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [companyType, setCompanyType] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubscribe = async (e: FormEvent) => {
    e.preventDefault();
    if (!clientName.trim() || !email.trim() || !phone.trim() || !companyType.trim()) return;
    setSubmitting(true);
    try {
      await addDoc(collection(db, 'insight_submissions'), {
        clientName: clientName.trim(),
        email: email.trim(),
        phone: phone.trim(),
        companyType: companyType.trim(),
        createdAt: new Date().toISOString()
      });
      setSubscribed(true);
      setClientName('');
      setEmail('');
      setPhone('');
      setCompanyType('');
      setTimeout(() => setSubscribed(false), 5000);
    } catch (err) {
      console.error("Error submitting details to Firestore: ", err);
    } finally {
      setSubmitting(false);
    }
  };

  const handleLinkClick = (id: string) => {
    setCurrentPage(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="footer-main" className="relative bg-zinc-950 border-t border-white/10 pt-20 pb-10 overflow-hidden">
      {/* Decorative Radial Background */}
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-brand/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-0 left-0 w-80 h-80 bg-accent/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 pb-16 border-b border-white/5">
          {/* Brand Column */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <button
              onClick={() => handleLinkClick('home')}
              id="footer-logo-btn"
              className="flex items-center gap-3 group text-left cursor-pointer"
            >
              <img
                src="https://i.ibb.co/vxsr7V9m/evolve-logo-01.png"
                alt="Evolve Logo"
                referrerPolicy="no-referrer"
                className="w-12 h-12 object-contain group-hover:scale-110 transition-transform duration-300"
              />
              <span className="text-2xl font-display font-extrabold tracking-tight text-white group-hover:text-brand-light transition-colors duration-300">
                EVOLVE
              </span>
            </button>

            <p className="text-zinc-400 text-sm max-w-sm leading-relaxed">
              We bridge elite creative execution with high-performance marketing data. Transforming promising brands into dominant market leaders.
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-3">
              {[
                { 
                  icon: TikTokIcon, 
                  label: 'TikTok', 
                  href: 'https://www.tiktok.com/@evolvedigitals.et?_r=1&_d=eg26l2l4g64acj&sec_uid=MS4wLjABAAAA7qMP3CeH85Lh8bjUbNXxlrDYt5qWkdgGe8RJO4LwfyUPCWnEbFekfpiVySJLyxy6&share_author_id=7267122335135892486&sharer_language=en&source=h5_m&u_code=e9e10b6l8i7050&timestamp=1783419631&user_id=7267122335135892486&sec_user_id=MS4wLjABAAAA7qMP3CeH85Lh8bjUbNXxlrDYt5qWkdgGe8RJO4LwfyUPCWnEbFekfpiVySJLyxy6&item_author_type=1&utm_source=copy&utm_campaign=client_share&utm_medium=android&share_iid=7656334906427737874&share_link_id=cac5a2f8-4954-4331-ad4e-6c62a280af46&share_app_id=1233&ugbiz_name=ACCOUNT&ug_btm=b8727%2Cb7360&social_share_type=5&enable_checksum=1' 
                },
                { 
                  icon: Instagram, 
                  label: 'Instagram', 
                  href: 'https://www.instagram.com/evolvedigitals.et?igsh=MTdmY2owbzUxZDRiMw==' 
                },
                { 
                  icon: TelegramIcon, 
                  label: 'Telegram', 
                  href: 'https://t.me/Evolve_Digitals' 
                }
              ].map((social, idx) => {
                const Icon = social.icon;
                return (
                  <a
                    key={idx}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    id={`footer-social-${social.label.toLowerCase()}`}
                    className="w-10 h-10 rounded-full bg-zinc-900 border border-white/5 hover:border-brand/40 flex items-center justify-center text-zinc-400 hover:text-white transition-all duration-300"
                    aria-label={social.label}
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Links Column */}
          <div className="lg:col-span-3 grid grid-cols-2 gap-4">
            <div>
              <h3 className="text-white text-xs font-bold tracking-widest uppercase mb-4">
                Sitemap
              </h3>
              <ul className="space-y-3">
                {[
                  { id: 'home', label: 'Home' },
                  { id: 'about', label: 'About Agency' },
                  { id: 'why-us', label: 'The Edge' },
                  { id: 'projects', label: 'Portfolio' },
                  { id: 'pricing', label: 'Pricing' }
                ].map((link) => (
                  <li key={link.id}>
                    <button
                      onClick={() => handleLinkClick(link.id)}
                      id={`footer-sitemap-${link.id}`}
                      className="text-zinc-400 text-sm hover:text-brand-light transition-all text-left"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-white text-xs font-bold tracking-widest uppercase mb-4">
                Services
              </h3>
              <ul className="space-y-3">
                {['Digital Marketing', 'Short-Form Production', 'Web UI & WebGL', 'Audience Analytics'].map((service, idx) => (
                  <li key={idx}>
                    <button
                      onClick={() => handleLinkClick('home')}
                      id={`footer-service-link-${idx}`}
                      className="text-zinc-400 text-sm hover:text-accent-light transition-all text-left"
                    >
                      {service}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Newsletter Column */}
          <div className="lg:col-span-4 flex flex-col gap-4 bg-zinc-900/30 p-6 rounded-2xl border border-white/5 backdrop-blur-sm">
            <div>
              <h3 className="text-white text-sm font-semibold mb-2">
                Join Evolve Insights
              </h3>
              <p className="text-zinc-400 text-xs leading-relaxed">
                Receive cutting-edge tactics to double your conversions and organic short-form hook formulas every week. No spam.
              </p>
            </div>

            <form onSubmit={handleSubscribe} className="relative flex flex-col gap-2.5 mt-2">
              <div className="relative">
                <input
                  type="text"
                  required
                  placeholder="Your Name..."
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  id="newsletter-name-input"
                  className="w-full bg-zinc-950 border border-white/10 rounded-lg py-2 pl-9 pr-4 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-brand/60 focus:ring-1 focus:ring-brand/40"
                />
                <User className="absolute left-3 top-2.5 w-3.5 h-3.5 text-zinc-500" />
              </div>

              <div className="relative">
                <input
                  type="email"
                  required
                  placeholder="Work Email..."
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  id="newsletter-email-input"
                  className="w-full bg-zinc-950 border border-white/10 rounded-lg py-2 pl-9 pr-4 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-brand/60 focus:ring-1 focus:ring-brand/40"
                />
                <Mail className="absolute left-3 top-2.5 w-3.5 h-3.5 text-zinc-500" />
              </div>

              <div className="relative">
                <input
                  type="tel"
                  required
                  placeholder="Phone Number..."
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  id="newsletter-phone-input"
                  className="w-full bg-zinc-950 border border-white/10 rounded-lg py-2 pl-9 pr-4 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-brand/60 focus:ring-1 focus:ring-brand/40"
                />
                <Phone className="absolute left-3 top-2.5 w-3.5 h-3.5 text-zinc-500" />
              </div>

              <div className="relative">
                <input
                  type="text"
                  required
                  placeholder="Company Type / Business Category..."
                  value={companyType}
                  onChange={(e) => setCompanyType(e.target.value)}
                  id="newsletter-company-input"
                  className="w-full bg-zinc-950 border border-white/10 rounded-lg py-2 pl-9 pr-4 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-brand/60 focus:ring-1 focus:ring-brand/40"
                />
                <Briefcase className="absolute left-3 top-2.5 w-3.5 h-3.5 text-zinc-500" />
              </div>

              <button
                type="submit"
                id="newsletter-submit-btn"
                disabled={submitting}
                className="w-full relative py-2.5 px-4 rounded-lg text-xs font-extrabold text-zinc-950 overflow-hidden group transition-all duration-300 shadow-md bg-brand hover:bg-brand-dark cursor-pointer disabled:opacity-50"
              >
                {/* Organic morphing background effect */}
                <span className="absolute inset-0 bg-gradient-to-r from-brand via-brand-dark to-accent opacity-0 group-hover:opacity-100 transition-all duration-500 rounded-lg" />
                <span className="relative flex items-center justify-center gap-1.5">
                  {submitting ? 'Submitting...' : subscribed ? 'Subscribed Successfully' : 'Get Marketing Insights'}
                  {!subscribed && !submitting && <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />}
                </span>
              </button>
            </form>

            {subscribed && (
              <motion.div
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-1.5 text-emerald-400 text-[11px] font-medium"
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                Welcome onboard! Check your inbox soon.
              </motion.div>
            )}
          </div>
        </div>

        {/* Legal Row */}
        <div className="flex flex-col md:flex-row items-center justify-between pt-8 text-xs text-zinc-500 gap-4">
          <p>© {new Date().getFullYear()} Evolve Marketing Agency Inc. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-zinc-300 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-zinc-300 transition-colors">Terms of Partnership</a>
            <a href="#" className="hover:text-zinc-300 transition-colors">Onboarding System</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
