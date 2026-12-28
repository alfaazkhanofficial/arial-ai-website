import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Youtube } from 'lucide-react';
import { SmartImage } from './SmartImage';

interface FooterLink {
  label: string;
  to?: string;
  scrollId?: string;
  external?: string;
}

const FOOTER_COLUMNS: Array<{ heading: string; links: FooterLink[] }> = [
  {
    heading: 'Product',
    links: [
      { label: 'Overview', to: '/' },
      { label: 'AI Character for PC', to: '/ai-character-for-pc' },
      { label: 'Arial Remote', to: '/remote' },
      { label: 'Download', to: '/download' },
      { label: 'Releases', to: '/releases' },
      { label: 'Changelog', to: '/changelog' },
    ],
  },
  {
    heading: 'Features',
    links: [
      { label: 'Voice Control', to: '/features/voice-control' },
      { label: 'Everyday Help', to: '/features/desktop-automation' },
      { label: 'Privacy & Control', to: '/features/offline-private' },
    ],
  },
  {
    heading: 'Resources',
    links: [
      { label: 'Use Cases', to: '/use-cases' },
      { label: 'Compare', to: '/compare' },
      { label: 'Copilot Alternative', to: '/compare/copilot-alternative' },
      { label: 'Cortana Replacement', to: '/compare/stonic-ai-vs-cortana' },
      { label: 'Urdu / Hindi', to: '/ai-assistant-urdu-hindi' },
    ],
  },
  {
    heading: 'Company',
    links: [
      { label: 'About', to: '/about' },
      { label: 'Blog', to: '/blog' },
      { label: 'Guide', to: '/guide' },
      { label: 'FAQ', scrollId: 'faq' },
      { label: 'Community Support', external: 'https://www.youtube.com/@TezBuilds/community' },
    ],
  },
  {
    heading: 'Legal & Admin',
    links: [
      { label: 'Terms', to: '/terms' },
      { label: 'Privacy', to: '/privacy' },
      { label: 'Account', to: '/account' },
      { label: 'Admin', to: '/admin' },
    ],
  },
];

export function Footer() {
  const location = useLocation();
  const navigate = useNavigate();

  const handleScroll = (id: string) => {
    if (location.pathname === '/') {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate(`/#${id}`);
    }
  };

  const linkClass =
    'text-gray-400 hover:text-white text-[13px] transition-colors duration-300 font-medium inline-block py-1';

  const renderLink = (item: FooterLink) => {
    if (item.external) {
      return (
        <a href={item.external} target="_blank" rel="noopener noreferrer" className={linkClass}>
          {item.label}
        </a>
      );
    }
    if (item.scrollId) {
      return (
        <button onClick={() => handleScroll(item.scrollId!)} className={`${linkClass} text-left`}>
          {item.label}
        </button>
      );
    }
    return (
      <Link to={item.to || '/'} className={linkClass}>
        {item.label}
      </Link>
    );
  };

  return (
    <footer className="relative bg-black text-white overflow-hidden z-10 border-t border-white/[0.06]">
      <div className="container mx-auto px-6 py-24 md:py-32 text-center relative z-10 border-b border-white/[0.05]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="tag-subtle mb-8">Get started free</span>
          <h2 className="headline-section text-5xl sm:text-6xl md:text-7xl lg:text-8xl mb-8 max-w-4xl mx-auto text-balance">
            Your desktop is waiting.
          </h2>
          <p className="text-body-secondary text-base md:text-lg max-w-xl mx-auto mb-12">
            Free forever for Windows 10 &amp; 11. Install in minutes and talk with Arial Gen 1.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/download" className="btn-pill btn-pill-primary">
              Get to the Future <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="https://www.youtube.com/@TezBuilds/community"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-pill btn-pill-ghost"
            >
              Ask on @TezBuilds Community
            </a>
          </div>
        </motion.div>
      </div>

      <div className="container mx-auto px-6 py-20 max-w-7xl relative z-10">
        <div className="border-b border-white/[0.06] pb-16">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
            <div className="md:col-span-4">
              <Link to="/" className="flex items-center gap-3 mb-5 group">
                <SmartImage
                  src="/arial-logo.png"
                  alt="Arial AI logo"
                  sizes="32px"
                  className="w-8 h-8 object-contain group-hover:scale-110 transition-transform duration-300"
                />
                <span className="text-white font-bold text-base tracking-tight uppercase">
                  Arial AI
                </span>
              </Link>
              <p className="text-gray-400 text-[13px] leading-relaxed max-w-xs">
                A free AI character that lives inside your Windows PC. Built by Alfaaz Khan (@TezBuilds).
              </p>
              <div className="mt-7 space-y-2.5 text-[13px] text-gray-400">
                <p>Built by Alfaaz Khan</p>
                <a
                  href="https://github.com/alfaazkhanofficial/arial"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block hover:text-white transition-colors"
                >
                  github.com/alfaazkhanofficial/arial
                </a>
              </div>
              <div className="mt-7 flex items-center gap-3">
                <a
                  href="https://www.youtube.com/@TezBuilds"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube @TezBuilds"
                  className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/[0.04] border border-white/10 text-gray-300 hover:text-[#FF0000] hover:border-white/25 transition-all text-[12px] font-semibold"
                >
                  <Youtube className="w-4 h-4 text-[#FF0000]" />
                  <span>@TezBuilds</span>
                </a>
              </div>
            </div>

            <div className="md:col-span-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8">
              {FOOTER_COLUMNS.map((col) => (
                <div key={col.heading}>
                  <h4 className="text-[11px] font-bold text-gray-500 uppercase tracking-[0.15em] mb-5">
                    {col.heading}
                  </h4>
                  <ul className="space-y-1.5">
                    {col.links.map((link) => (
                      <li key={link.label}>{renderLink(link)}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-10 flex flex-col md:flex-row justify-between items-center gap-4 text-[12px] text-gray-400">
          <p>© {new Date().getFullYear()} Arial AI · Alfaaz Khan. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span>Crafted for Windows 10 &amp; 11 · Gen 1</span>
            <span className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" /> Free &amp; Open
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
