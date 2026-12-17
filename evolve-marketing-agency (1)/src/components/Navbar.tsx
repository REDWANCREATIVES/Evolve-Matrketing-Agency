import { useState, useEffect, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Sparkles, ArrowUpRight, LogIn, LogOut, Shield, Key, Chrome, User as UserIcon } from 'lucide-react';
import { auth, googleProvider, saveUserToBackend } from '../lib/firebase';
import { onAuthStateChanged, signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut, updateProfile, signInWithPopup } from 'firebase/auth';

interface NavbarProps {
  currentPage: string;
  setCurrentPage: (page: string) => void;
}

export default function Navbar({ currentPage, setCurrentPage }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Auth States
  const [user, setUser] = useState<any | null>(null);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSignUp, setIsSignUp] = useState(false);
  const [authError, setAuthError] = useState('');
  const [name, setName] = useState('');
  const [authSubmitting, setAuthSubmitting] = useState(false);

  // Track scrolling to apply backdrop blur and border effects
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Monitor auth state changes and save user information to Firestore
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      if (currentUser) {
        saveUserToBackend(currentUser);
      }
    });
    return () => unsubscribe();
  }, []);

  const handleGoogleLogin = async () => {
    try {
      setAuthError('');
      const result = await signInWithPopup(auth, googleProvider);
      if (result.user) {
        await saveUserToBackend(result.user);
        setShowAuthModal(false);
      }
    } catch (error: any) {
      console.error(error);
      setAuthError(error.message || 'Failed to sign in with Google');
    }
  };

  const handleEmailAuth = async (e: FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setAuthSubmitting(true);
    try {
      if (isSignUp) {
        const result = await createUserWithEmailAndPassword(auth, email, password);
        if (result.user) {
          await updateProfile(result.user, { displayName: name });
          const updatedUser = { ...result.user, displayName: name };
          await saveUserToBackend(updatedUser);
        }
      } else {
        const result = await signInWithEmailAndPassword(auth, email, password);
        if (result.user) {
          await saveUserToBackend(result.user);
        }
      }
      setShowAuthModal(false);
      setEmail('');
      setPassword('');
      setName('');
    } catch (error: any) {
      console.error(error);
      setAuthError(error.message || 'Authentication failed');
    } finally {
      setAuthSubmitting(false);
    }
  };

  const handleSignOut = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error("Error signing out: ", error);
    }
  };

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'why-us', label: 'Why Us' },
    { id: 'projects', label: 'Projects' },
    { id: 'pricing', label: 'Pricing' }
  ];

  const handleNavClick = (id: string) => {
    setCurrentPage(id);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <header
        id="navbar-header"
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 py-4 ${
          scrolled 
            ? 'bg-zinc-950/70 backdrop-blur-md border-b border-white/5 py-3 shadow-[0_4px_30px_rgba(0,0,0,0.4)]' 
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <button
              onClick={() => handleNavClick('home')}
              id="nav-logo-btn"
              className="flex items-center gap-3 group cursor-pointer"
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

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-1.5 bg-zinc-900/40 p-1.5 rounded-full border border-white/5 backdrop-blur-sm">
              {navItems.map((item) => {
                const isActive = currentPage === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    id={`nav-link-${item.id}`}
                    className={`relative px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide transition-all duration-300 ${
                      isActive 
                        ? 'text-white' 
                        : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="navTabIndicator"
                        className="absolute inset-0 bg-white/10 rounded-full border border-white/5"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                    {item.label}
                  </button>
                );
              })}
            </nav>

            {/* CTA Action */}
            <div className="hidden md:flex items-center gap-4">
              {/* Login / Profile Button */}
              {user ? (
                <div className="flex items-center gap-3 bg-zinc-900/60 pl-2.5 pr-4 py-1.5 rounded-full border border-white/10">
                  {user.photoURL ? (
                    <img src={user.photoURL} alt={user.displayName || 'User'} className="w-6 h-6 rounded-full border border-brand/40" />
                  ) : (
                    <div className="w-6 h-6 rounded-full bg-brand/20 flex items-center justify-center text-brand text-[10px] font-bold">
                      {user.displayName ? user.displayName.charAt(0).toUpperCase() : 'C'}
                    </div>
                  )}
                  <div className="text-left">
                    <p className="text-[9px] text-zinc-500 font-mono uppercase tracking-wider leading-none font-semibold">Partner</p>
                    <p className="text-xs font-semibold text-white leading-tight truncate max-w-[100px]">{user.displayName || 'Client'}</p>
                  </div>
                  <button
                    onClick={handleSignOut}
                    className="ml-2 text-zinc-400 hover:text-red-400 transition-colors p-1 cursor-pointer"
                    title="Sign Out"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setShowAuthModal(true)}
                  id="navbar-login-btn"
                  className="flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold text-zinc-300 hover:text-white bg-zinc-900 hover:bg-zinc-800 border border-white/5 hover:border-white/15 transition-all cursor-pointer"
                >
                  <LogIn className="w-3.5 h-3.5 text-brand" />
                  Client Login
                </button>
              )}

              <button
                onClick={() => handleNavClick('pricing')}
                id="navbar-cta"
                className="relative inline-flex items-center justify-center px-5 py-2.5 rounded-full text-xs font-extrabold tracking-wide text-zinc-950 overflow-hidden group transition-all duration-300"
              >
                {/* Button background with brand color and dynamic hover */}
                <span className="absolute inset-0 bg-brand group-hover:bg-brand-dark transition-all duration-300" />
                {/* Glow effect on hover */}
                <span className="absolute -inset-2 bg-gradient-to-r from-brand to-accent opacity-0 group-hover:opacity-40 blur-lg transition-all duration-300" />
                <span className="relative flex items-center gap-1.5">
                  Scale Your Brand
                  <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </span>
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="flex md:hidden">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                id="mobile-menu-toggle"
                className="w-10 h-10 rounded-full bg-zinc-900 border border-white/10 flex items-center justify-center text-zinc-300 hover:text-white hover:border-white/20 transition-all focus:outline-none"
                aria-label="Toggle Menu"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-x-0 top-16 z-40 bg-zinc-950/95 backdrop-blur-xl border-b border-white/10 md:hidden overflow-hidden"
          >
            <div className="px-4 pt-4 pb-6 space-y-3 shadow-2xl">
              <div className="flex flex-col gap-1">
                {navItems.map((item) => {
                  const isActive = currentPage === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => handleNavClick(item.id)}
                      id={`mobile-nav-link-${item.id}`}
                      className={`w-full text-left px-4 py-3 rounded-xl text-sm font-semibold tracking-wide transition-all ${
                        isActive
                          ? 'bg-brand/10 border border-brand/20 text-brand-light'
                          : 'text-zinc-300 hover:bg-zinc-900 hover:text-white border border-transparent'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>

              <div className="pt-4 border-t border-white/5 flex flex-col gap-2">
                {user ? (
                  <div className="flex items-center justify-between p-3 bg-zinc-900 border border-white/10 rounded-xl">
                    <div className="flex items-center gap-3">
                      {user.photoURL ? (
                        <img src={user.photoURL} alt={user.displayName} className="w-8 h-8 rounded-full border border-brand/40" />
                      ) : (
                        <div className="w-8 h-8 rounded-full bg-brand/20 flex items-center justify-center text-brand text-xs font-bold">
                          {user.displayName ? user.displayName.charAt(0).toUpperCase() : 'C'}
                        </div>
                      )}
                      <div>
                        <p className="text-[10px] text-zinc-500 font-mono uppercase">Partner</p>
                        <p className="text-sm font-semibold text-white">{user.displayName || 'Client'}</p>
                      </div>
                    </div>
                    <button onClick={handleSignOut} className="text-red-400 p-2 text-xs flex items-center gap-1">
                      <LogOut className="w-4 h-4" />
                      Sign Out
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => {
                      setShowAuthModal(true);
                      setMobileMenuOpen(false);
                    }}
                    className="w-full flex items-center justify-center gap-2 bg-zinc-900 border border-white/10 text-white py-3 px-4 rounded-xl text-sm font-semibold cursor-pointer"
                  >
                    <LogIn className="w-4 h-4 text-brand" />
                    Client Login
                  </button>
                )}

                <button
                  onClick={() => handleNavClick('pricing')}
                  id="mobile-navbar-cta"
                  className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-brand to-brand-dark hover:from-brand-dark hover:to-brand text-zinc-950 py-3 px-4 rounded-xl text-sm font-extrabold shadow-[0_4px_20px_rgba(189,253,0,0.3)]"
                >
                  Scale Your Brand
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      {/* High-Tech Auth Modal Overlay */}
      <AnimatePresence>
        {showAuthModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowAuthModal(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-md bg-zinc-950 border border-white/10 rounded-2xl p-6 overflow-hidden shadow-2xl z-10"
            >
              {/* Glowing Corner Accents */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand/10 rounded-full blur-2xl pointer-events-none" />
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-accent/15 rounded-full blur-2xl pointer-events-none" />

              <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-6">
                <div className="flex items-center gap-2">
                  <Shield className="w-5 h-5 text-brand" />
                  <span className="text-sm font-mono tracking-wider text-zinc-400 font-semibold uppercase">
                    Evolve Client Access
                  </span>
                </div>
                <button
                  onClick={() => setShowAuthModal(false)}
                  className="w-8 h-8 rounded-full bg-zinc-900 border border-white/5 flex items-center justify-center text-zinc-400 hover:text-white transition-all cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {authError && (
                <div className="mb-4 p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-xs text-left leading-relaxed">
                  {authError}
                </div>
              )}

              {/* Identity Providers */}
              <button
                onClick={handleGoogleLogin}
                className="w-full flex items-center justify-center gap-2.5 py-3 px-4 bg-zinc-900 hover:bg-zinc-800 border border-white/5 hover:border-white/15 rounded-xl text-xs font-semibold text-white transition-all duration-300 mb-6 cursor-pointer shadow-md"
              >
                <Chrome className="w-4 h-4 text-brand" />
                Continue with Google Account
              </button>

              <div className="relative flex items-center justify-center mb-6">
                <span className="absolute inset-x-0 h-px bg-white/5" />
                <span className="relative px-3 bg-zinc-950 text-[10px] font-mono tracking-widest text-zinc-500 uppercase">
                  Or Secure Email Gateway
                </span>
              </div>

              {/* Credentials Form */}
              <form onSubmit={handleEmailAuth} className="space-y-4 text-left">
                {isSignUp && (
                  <div>
                    <label className="block text-[10px] font-mono text-zinc-400 uppercase tracking-widest mb-1.5">
                      Client Contact Name
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        required
                        placeholder="e.g. Redwan"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full bg-zinc-900/60 border border-white/10 rounded-xl py-2.5 pl-4 pr-4 text-xs text-white placeholder-zinc-600 focus:outline-none focus:border-brand/60 focus:ring-1 focus:ring-brand/40"
                      />
                    </div>
                  </div>
                )}

                <div>
                  <label className="block text-[10px] font-mono text-zinc-400 uppercase tracking-widest mb-1.5">
                    Authorized Email Address
                  </label>
                  <div className="relative">
                    <input
                      type="email"
                      required
                      placeholder="e.g. client@brand.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-zinc-900/60 border border-white/10 rounded-xl py-2.5 pl-4 pr-4 text-xs text-white placeholder-zinc-600 focus:outline-none focus:border-brand/60 focus:ring-1 focus:ring-brand/40"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-mono text-zinc-400 uppercase tracking-widest mb-1.5">
                    Access Code / Password
                  </label>
                  <div className="relative">
                    <input
                      type="password"
                      required
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full bg-zinc-900/60 border border-white/10 rounded-xl py-2.5 pl-4 pr-4 text-xs text-white placeholder-zinc-600 focus:outline-none focus:border-brand/60 focus:ring-1 focus:ring-brand/40"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={authSubmitting}
                  className="w-full py-3 px-4 rounded-xl text-xs font-extrabold text-zinc-950 bg-brand hover:bg-brand-dark transition-all duration-300 flex items-center justify-center gap-1.5 shadow-md cursor-pointer mt-6"
                >
                  <Key className="w-3.5 h-3.5" />
                  {authSubmitting ? 'Securing Portal...' : isSignUp ? 'Create Brand Profile' : 'Gain Workspace Access'}
                </button>
              </form>

              {/* Mode Toggle */}
              <p className="mt-6 text-center text-xs text-zinc-500">
                {isSignUp ? 'Already registered?' : 'First time scaled here?'}
                <button
                  onClick={() => {
                    setIsSignUp(!isSignUp);
                    setAuthError('');
                  }}
                  className="ml-1 text-brand hover:text-brand-light font-semibold transition-colors bg-transparent border-none p-0 cursor-pointer"
                >
                  {isSignUp ? 'Login to Access' : 'Register brand account'}
                </button>
              </p>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
