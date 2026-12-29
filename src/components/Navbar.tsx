import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ChevronRight, Menu, X } from 'lucide-react';
import { SmartImage } from './SmartImage';
import { apiFetch, getAuthToken } from '../lib/api';

interface NavItem {
  name: string;
  home?: boolean;
  to?: string;
  id?: string;
}

const PRIMARY_NAV: NavItem[] = [
  { name: 'Home', home: true },
  { name: 'About', to: '/about' },
  { name: 'Remote', to: '/remote' },
  { name: 'Download', to: '/download' },
  { name: 'Blog', to: '/blog' },
  { name: 'Guide', to: '/guide' },
  { name: 'Contact', to: '/contact' },
];

const MOBILE_SECONDARY_NAV: NavItem[] = [
  { name: 'Account', to: '/account' },
  { name: 'Admin', to: '/admin' },
  { name: 'AI Character', to: '/ai-character-for-pc' },
  { name: 'Use Cases', to: '/use-cases' },
  { name: 'Compare', to: '/compare' },
  { name: 'Changelog', to: '/changelog' },
  { name: 'Releases', to: '/releases' },
  { name: 'FAQ', id: 'faq' },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [user, setUser] = useState<{ name: string; email: string } | null>(null);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    let active = true;
    const syncAuth = async () => {
      const token = getAuthToken();
      if (!token) {
        if (active) setUser(null);
        return;
      }
      try {
        const res = await apiFetch<{ success: boolean; account?: { name?: string; email?: string } }>('/api/account/me');
        if (active && res.account) {
          setUser({
            name: res.account.name || '',
            email: res.account.email || '',
          });
        }
      } catch {
        if (active) setUser(null);
      }
    };

    syncAuth();
    const onAuthChange = () => {
      syncAuth();
    };
    window.addEventListener('arial-auth-change', onAuthChange);
    window.addEventListener('storage', onAuthChange);
    return () => {
      active = false;
      window.removeEventListener('arial-auth-change', onAuthChange);
      window.removeEventListener('storage', onAuthChange);
    };
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const goToSection = (id: string) => {
    setOpen(false);
    if (location.pathname === '/') {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate(`/#${id}`);
    }
  };

  const goHome = () => {
    setOpen(false);
    if (location.pathname === '/') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      navigate('/');
    }
  };

  const linkClass =
    'text-gray-400 hover:text-white text-[13px] font-semibold tracking-tight transition-colors duration-300 whitespace-nowrap';

  return (
    <div className="fixed w-full z-[100] top-0 left-0 flex justify-center p-4 md:p-6 pointer-events-none">
      <nav
        className={`
        pointer-events-auto
        flex items-center justify-between gap-4
        w-full max-w-[1080px]
        px-4 py-2 md:px-6 md:py-3
        rounded-full border border-white/10
        bg-black/60 backdrop-blur-xl
        transition-all duration-500
        ${scrolled ? 'shadow-[0_20px_50px_rgba(0,0,0,0.5)] scale-[0.98] border-white/[0.14]' : 'shadow-none'}
      `}
      >
        <div className="flex items-center shrink-0">
          <Link to="/" className="flex items-center gap-2.5 group" aria-label="Arial AI — Home">
            <SmartImage
              src="/arial-logo.png"
              alt="Arial AI logo"
              priority
              sizes="32px"
              className="w-7 h-7 md:w-8 md:h-8 object-contain transition-transform duration-300 group-hover:scale-110"
            />
            <span className="hidden sm:block text-white font-bold text-sm tracking-tight uppercase">
              Arial AI
            </span>
          </Link>
        </div>

        <div className="hidden lg:flex items-center gap-6 xl:gap-7">
          {PRIMARY_NAV.map((item) =>
            item.home ? (
              <button key={item.name} onClick={goHome} className={linkClass}>
                {item.name}
              </button>
            ) : item.to ? (
              <Link key={item.name} to={item.to} className={linkClass}>
                {item.name}
              </Link>
            ) : (
              <button key={item.name} onClick={() => item.id && goToSection(item.id)} className={linkClass}>
                {item.name}
              </button>
            )
          )}
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2 md:gap-3 shrink-0">
          {user ? (
            <Link
              to="/account"
              title={user.name || user.email || 'Account'}
              aria-label={`Account (${user.name || user.email || 'Signed in'})`}
              className="group relative w-8 h-8 md:w-9 md:h-9 rounded-full bg-gradient-to-br from-sky-400/20 via-cyan-500/15 to-blue-600/25 border border-cyan-400/35 text-white font-bold text-xs md:text-[13px] flex items-center justify-center shadow-[0_0_18px_-4px_rgba(34,211,238,0.45)] hover:border-cyan-300/70 hover:shadow-[0_0_22px_-2px_rgba(34,211,238,0.65)] hover:scale-105 active:scale-95 transition-all duration-300 shrink-0"
            >
              {(user.name?.trim()?.[0] || user.email?.trim()?.[0] || 'A').toUpperCase()}
            </Link>
          ) : (
            <Link
              to="/account"
              className="block text-gray-400 hover:text-white text-[12px] sm:text-[13px] font-semibold tracking-tight transition-colors duration-300 px-1 whitespace-nowrap"
            >
              Sign in
            </Link>
          )}
          <Link
            to="/download"
            className="group relative flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-4 sm:py-2 md:px-5 md:py-2.5 rounded-full bg-white text-black font-bold text-[11px] sm:text-[12px] md:text-[13px] tracking-tight transition-all duration-300 hover:bg-gray-100 hover:shadow-[0_8px_30px_-8px_rgba(255,255,255,0.45)] active:scale-95 whitespace-nowrap"
          >
            <span>Get to the Future</span>
            <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
          </Link>
          <button
            onClick={() => setOpen(!open)}
            className="lg:hidden p-2 text-white hover:bg-white/5 rounded-full transition-colors"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 bg-black/90 backdrop-blur-2xl z-[110] lg:hidden pointer-events-auto overflow-y-auto"
          >
            <div className="min-h-full flex flex-col px-8 pt-28 pb-12">
              <nav className="flex flex-col">
                {PRIMARY_NAV.map((item, idx) => {
                  const row = (
                    <span className="flex items-center justify-between py-5 border-b border-white/[0.07]">
                      <span className="text-white text-2xl font-semibold tracking-tight">{item.name}</span>
                      <ChevronRight className="w-5 h-5 text-white/30" />
                    </span>
                  );
                  return (
                    <motion.div
                      key={item.name}
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.04 + idx * 0.05, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                    >
                      {item.home ? (
                        <button onClick={goHome} className="block w-full text-left">
                          {row}
                        </button>
                      ) : item.to ? (
                        <Link to={item.to} onClick={() => setOpen(false)} className="block">
                          {row}
                        </Link>
                      ) : (
                        <button
                          onClick={() => item.id && goToSection(item.id)}
                          className="block w-full text-left"
                        >
                          {row}
                        </button>
                      )}
                    </motion.div>
                  );
                })}
              </nav>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-wrap gap-x-8 gap-y-4 mt-10"
              >
                {MOBILE_SECONDARY_NAV.map((item) =>
                  item.to ? (
                    <Link
                      key={item.name}
                      to={item.to}
                      onClick={() => setOpen(false)}
                      className="text-gray-400 hover:text-white text-sm font-medium transition-colors"
                    >
                      {item.name}
                    </Link>
                  ) : (
                    <button
                      key={item.name}
                      onClick={() => item.id && goToSection(item.id)}
                      className="text-left text-gray-400 hover:text-white text-sm font-medium transition-colors"
                    >
                      {item.name}
                    </button>
                  )
                )}
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.48, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="mt-auto pt-12"
              >
                <Link
                  to="/download"
                  onClick={() => setOpen(false)}
                  className="btn-pill btn-pill-primary w-full"
                >
                  Get to the Future <ArrowRight className="w-4 h-4" />
                </Link>
                <p className="text-center text-white/30 text-[11px] tracking-[0.2em] uppercase font-semibold mt-6">
                  Free for Windows 10 / 11 · Gen 1
                </p>
              </motion.div>
            </div>

            <button
              onClick={() => setOpen(false)}
              className="absolute top-6 right-6 text-white p-3 bg-white/5 hover:bg-white/10 rounded-full transition-colors active:scale-90"
              aria-label="Close menu"
            >
              <X className="w-6 h-6" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
