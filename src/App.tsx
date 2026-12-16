import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring } from 'motion/react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './components/Home';
import About from './components/About';
import WhyUs from './components/WhyUs';
import Projects from './components/Projects';
import Pricing from './components/Pricing';
import LoadingSkeleton from './components/LoadingSkeleton';
import { Sparkles, MessageSquare, PhoneCall, ArrowUp } from 'lucide-react';

export default function App() {
  const [currentPage, setCurrentPage] = useState<string>('home');
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [showScrollTop, setShowScrollTop] = useState<boolean>(false);
  const [activeNotification, setActiveNotification] = useState<string | null>(null);

  // High-fidelity cursor tracking and interactive highlight logic
  const [isHoveringInteractive, setIsHoveringInteractive] = useState<boolean>(false);
  const [isCursorVisible, setIsCursorVisible] = useState<boolean>(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springConfig = { damping: 30, stiffness: 350, mass: 0.6 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      document.documentElement.style.setProperty('--mouse-x', `${e.clientX}px`);
      document.documentElement.style.setProperty('--mouse-y', `${e.clientY}px`);
      
      if (!isCursorVisible) {
        setIsCursorVisible(true);
      }
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      const isInteractive =
        target.closest('button') ||
        target.closest('a') ||
        target.closest('[role="button"]') ||
        target.closest('.cursor-pointer') ||
        target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA' ||
        target.tagName === 'SELECT';

      setIsHoveringInteractive(!!isInteractive);
    };

    const handleMouseLeaveWindow = () => {
      setIsCursorVisible(false);
    };

    const handleMouseEnterWindow = () => {
      setIsCursorVisible(true);
    };

    window.addEventListener('mousemove', moveCursor);
    window.addEventListener('mouseover', handleMouseOver);
    document.addEventListener('mouseleave', handleMouseLeaveWindow);
    document.addEventListener('mouseenter', handleMouseEnterWindow);

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseleave', handleMouseLeaveWindow);
      document.removeEventListener('mouseenter', handleMouseEnterWindow);
    };
  }, [cursorX, cursorY, isCursorVisible]);

  // Trigger dynamic skeleton layout transitions on page changes
  useEffect(() => {
    setIsLoading(true);
    window.scrollTo({ top: 0, behavior: 'instant' as any });
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 650); // Luxury simulated latency for high-fidelity rendering
    return () => clearTimeout(timer);
  }, [currentPage]);

  // Monitor scrolling to show "Back to Top" button
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Simulate a highly strategic notification to drive agency conversions
  useEffect(() => {
    const timer = setTimeout(() => {
      setActiveNotification('support');
    }, 8000);
    return () => clearTimeout(timer);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderActivePage = () => {
    if (isLoading) {
      return <LoadingSkeleton pageType={currentPage} />;
    }

    switch (currentPage) {
      case 'home':
        return <Home setCurrentPage={setCurrentPage} />;
      case 'about':
        return <About />;
      case 'why-us':
        return <WhyUs />;
      case 'projects':
        return <Projects />;
      case 'pricing':
        return <Pricing />;
      default:
        return <Home setCurrentPage={setCurrentPage} />;
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col justify-between selection:bg-brand selection:text-black md:cursor-none">
      {/* High-fidelity Mouse spotlight lighting effects */}
      <div className="fixed inset-0 pointer-events-none z-10 mouse-spotlight" />
      <div className="fixed inset-0 pointer-events-none z-10 mouse-spotlight-core" />

      {/* Dynamic Background Noise/Overlay */}
      <div className="fixed inset-0 pointer-events-none z-40 bg-radial-at-t from-zinc-900/10 via-transparent to-transparent" />

      {/* Micro-responsive Fluid Custom Cursor follower */}
      {isCursorVisible && (
        <>
          {/* Solid core dot tracking mouse instantly */}
          <motion.div
            className="fixed top-0 left-0 w-2 h-2 rounded-full bg-brand pointer-events-none z-50 -translate-x-1/2 -translate-y-1/2 hidden md:block mix-blend-difference"
            style={{
              x: cursorX,
              y: cursorY,
            }}
          />
          {/* Outer elegant tactile ring with smooth spring interpolation */}
          <motion.div
            className="fixed top-0 left-0 rounded-full border border-brand/50 pointer-events-none z-50 -translate-x-1/2 -translate-y-1/2 hidden md:block"
            style={{
              x: cursorXSpring,
              y: cursorYSpring,
              width: isHoveringInteractive ? 44 : 20,
              height: isHoveringInteractive ? 44 : 20,
              backgroundColor: isHoveringInteractive ? 'rgba(189, 253, 0, 0.12)' : 'rgba(189, 253, 0, 0)',
              borderColor: isHoveringInteractive ? 'rgba(189, 253, 0, 1)' : 'rgba(189, 253, 0, 0.4)',
            }}
            transition={{ type: 'spring', stiffness: 450, damping: 25 }}
          />
        </>
      )}

      {/* Sticky Floating Header */}
      <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} />

      {/* Dynamic Animated View Container */}
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          <motion.div
            key={`${currentPage}-${isLoading ? 'loading' : 'ready'}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          >
            {renderActivePage()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Expansive Robust Footer */}
      <Footer setCurrentPage={setCurrentPage} />

      {/* Floating Bottom Triggers */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3 items-end">
        {/* Real-time Sales Onboarding Trigger */}
        <AnimatePresence>
          {activeNotification === 'support' && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 10, x: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0, x: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 10, x: 20 }}
              className="glass-panel border border-brand-light/30 bg-black/90 p-4 rounded-2xl shadow-2xl max-w-sm flex gap-3 text-left items-start"
            >
              <img
                src="https://i.ibb.co/vxsr7V9m/evolve-logo-01.png"
                alt="Evolve Support Team"
                referrerPolicy="no-referrer"
                className="w-12 h-12 rounded-full object-contain bg-zinc-900 p-1 border border-brand/40 mt-0.5 shrink-0"
              />
              <div className="flex flex-col gap-1.5">
                <div>
                  <h4 className="text-white text-xs font-bold uppercase flex items-center gap-1.5">
                    Evolve Support Team
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  </h4>
                  <p className="text-[10px] text-zinc-500 font-mono font-medium">Customer Success & Support</p>
                </div>
                <p className="text-[11px] text-zinc-300 leading-normal font-sans">
                  "Hey! Looking to double your outbound funnel efficiency? Click below to book a free 15-min discovery audit."
                </p>
                <div className="flex items-center gap-2 mt-1">
                  <a
                    href="tel:+251974328910"
                    onClick={() => {
                      setActiveNotification(null);
                    }}
                    id="trigger-book-btn"
                    className="bg-brand hover:bg-brand-dark px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider text-white transition-colors inline-block text-center"
                  >
                    Book Audit
                  </a>
                  <button
                    onClick={() => setActiveNotification(null)}
                    id="trigger-dismiss-btn"
                    className="text-zinc-500 hover:text-zinc-300 text-[10px] font-mono uppercase tracking-wider px-2 py-1"
                  >
                    Dismiss
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Back to Top Floating Button */}
        <AnimatePresence>
          {showScrollTop && (
            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              onClick={scrollToTop}
              id="back-to-top-btn"
              className="w-10 h-10 rounded-full bg-zinc-900 border border-white/10 flex items-center justify-center text-zinc-400 hover:text-white hover:border-brand/40 shadow-xl transition-all cursor-pointer hover:scale-105"
              aria-label="Back to Top"
            >
              <ArrowUp className="w-4 h-4" />
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
