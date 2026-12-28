import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Check, ChevronRight, Download, Plus, Sparkles, X, type LucideIcon } from 'lucide-react';

export const FADE_SECTION = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const },
};

export function Breadcrumbs({
  crumbs,
  className = 'container mx-auto px-6 max-w-6xl -mt-10 mb-10 md:-mt-16 md:mb-14',
}: {
  crumbs: Array<{ name: string; path?: string }>;
  className?: string;
}) {
  return (
    <nav aria-label="Breadcrumb" className={className}>
      <ol className="flex items-center flex-wrap gap-1.5 text-[12px] font-medium text-gray-500">
        {crumbs.map((c, idx) => {
          const isLast = idx === crumbs.length - 1;
          return (
            <li key={c.name} className="flex items-center gap-1.5">
              {idx > 0 && <ChevronRight className="w-3 h-3 text-gray-600" />}
              {isLast || !c.path ? (
                <span className="text-gray-300" aria-current="page">
                  {c.name}
                </span>
              ) : (
                <Link to={c.path} className="hover:text-white transition-colors">
                  {c.name}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

export function DefinitionCallout({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      {...FADE_SECTION}
      className="glass-card border-l-2 border-l-[#d4a853]/60 px-7 py-6 md:px-9 md:py-7"
    >
      <p className="text-white/90 text-base md:text-lg leading-relaxed font-medium">{children}</p>
    </motion.div>
  );
}

export function SectionTitle({
  eyebrow,
  title,
  subtitle,
  center = true,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  center?: boolean;
}) {
  return (
    <motion.div {...FADE_SECTION} className={`mb-12 md:mb-16 ${center ? 'text-center' : ''}`}>
      {eyebrow && (
        <span className="tag-subtle mb-5 inline-flex">
          <Sparkles className="w-3 h-3" /> {eyebrow}
        </span>
      )}
      <h2 className="headline-section text-3xl md:text-5xl text-balance">{title}</h2>
      {subtitle && (
        <p className={`text-body-secondary text-base md:text-lg mt-5 max-w-2xl ${center ? 'mx-auto' : ''}`}>
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}

export function SubpageFaq({
  items,
  title = 'Frequently asked questions',
  eyebrow = 'FAQ',
}: {
  items: Array<{ q: string; a: string }>;
  title?: string;
  eyebrow?: string;
}) {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <section className="container mx-auto px-6 max-w-3xl">
      <SectionTitle eyebrow={eyebrow} title={title} />
      <motion.div
        {...FADE_SECTION}
        className="glass-card divide-y divide-white/[0.06] overflow-hidden"
      >
        {items.map((item, idx) => {
          const isOpen = openIdx === idx;
          return (
            <div key={item.q}>
              <button
                onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                aria-expanded={isOpen}
                className="w-full flex items-center justify-between gap-6 text-left px-6 md:px-8 py-5 md:py-6 group"
              >
                <span className="text-white font-semibold text-[15px] md:text-base tracking-tight">
                  {item.q}
                </span>
                <Plus
                  className={`w-4 h-4 shrink-0 text-gray-500 group-hover:text-white transition-all duration-300 ${
                    isOpen ? 'rotate-45' : ''
                  }`}
                />
              </button>
              <div
                className={`px-6 md:px-8 overflow-hidden transition-all duration-300 ${
                  isOpen ? 'max-h-96 pb-6 opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                <p className="text-body-secondary text-[14px] md:text-[15px] leading-relaxed">
                  {item.a}
                </p>
              </div>
            </div>
          );
        })}
      </motion.div>
    </section>
  );
}

export function SubpageCtaButtons({
  downloadFirst = false,
  primaryLabel = 'Get to the Future',
  primaryTo = '/pricing',
  secondaryLabel = 'Download for Windows',
  secondaryTo = '/download',
  className = '',
}: {
  downloadFirst?: boolean;
  primaryLabel?: string;
  primaryTo?: string;
  secondaryLabel?: string;
  secondaryTo?: string;
  className?: string;
}) {
  return (
    <div className={`flex flex-col sm:flex-row gap-4 ${className}`}>
      {downloadFirst ? (
        <>
          <Link
            to="/download"
            className="btn-pill text-white font-bold"
            style={{ backgroundColor: '#ff6600', boxShadow: '0 10px 40px -10px rgba(255,102,0,0.5)' }}
          >
            <Download className="w-4 h-4" /> Download for Windows
          </Link>
          <Link to="/download" className="btn-pill btn-pill-ghost">
            See pricing <ArrowRight className="w-4 h-4" />
          </Link>
        </>
      ) : (
        <>
          <Link
            to={primaryTo}
            className="btn-pill text-white font-bold"
            style={{ backgroundColor: '#ff6600', boxShadow: '0 10px 40px -10px rgba(255,102,0,0.5)' }}
          >
            {primaryLabel} <ArrowRight className="w-4 h-4" />
          </Link>
          <Link to={secondaryTo} className="btn-pill btn-pill-ghost">
            <Download className="w-4 h-4" /> {secondaryLabel}
          </Link>
        </>
      )}
    </div>
  );
}

export function SubpageCta({
  title = 'Your desktop is waiting.',
  subtitle = 'Five-minute setup.',
  primaryLabel = 'Get to the Future',
  primaryTo = '/pricing',
  secondaryLabel = 'Download for Windows',
  secondaryTo = '/download',
  downloadFirst = false,
}: {
  title?: string;
  subtitle?: string;
  primaryLabel?: string;
  primaryTo?: string;
  secondaryLabel?: string;
  secondaryTo?: string;
  downloadFirst?: boolean;
}) {
  return (
    <section className="container mx-auto px-6 max-w-4xl">
      <motion.div
        {...FADE_SECTION}
        className="glass-card text-center px-8 py-14 md:py-16 relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(212,168,83,0.12)_0%,transparent_60%)] pointer-events-none" />
        <h2 className="headline-section text-3xl md:text-4xl text-balance mb-4 relative">{title}</h2>
        <p className="text-body-secondary text-sm md:text-base max-w-xl mx-auto mb-9 relative">
          {subtitle}
        </p>
        <SubpageCtaButtons
          downloadFirst={downloadFirst}
          primaryLabel={primaryLabel}
          primaryTo={primaryTo}
          secondaryLabel={secondaryLabel}
          secondaryTo={secondaryTo}
          className="justify-center relative"
        />
      </motion.div>
    </section>
  );
}

export function FeatureGrid({
  items,
  cols = 3,
}: {
  items: Array<{ icon: LucideIcon; title: string; text: string }>;
  cols?: 3 | 4;
}) {
  return (
    <div
      className={`grid grid-cols-1 sm:grid-cols-2 ${
        cols === 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'
      } gap-5`}
    >
      {items.map((item, idx) => (
        <motion.div
          key={item.title}
          {...FADE_SECTION}
          transition={{ ...FADE_SECTION.transition, delay: idx * 0.05 }}
          className="glass-card p-7"
        >
          <div className="w-10 h-10 rounded-xl bg-white/[0.05] border border-white/10 flex items-center justify-center mb-5">
            <item.icon className="w-5 h-5 text-[#d4a853]" />
          </div>
          <h3 className="text-white font-semibold text-base tracking-tight mb-2.5">
            {item.title}
          </h3>
          <p className="text-body-secondary text-[14px] leading-relaxed">{item.text}</p>
        </motion.div>
      ))}
    </div>
  );
}

export function CompareTable({
  competitor,
  rows,
  usLabel = 'Arial AI',
}: {
  competitor: string;
  rows: Array<{ feature: string; us: boolean | string; them: boolean | string }>;
  usLabel?: string;
}) {
  const renderCell = (val: boolean | string) => {
    if (val === true) return <Check className="w-4 h-4 text-emerald-400 mx-auto" aria-label="Yes" />;
    if (val === false) return <X className="w-4 h-4 text-red-400/70 mx-auto" aria-label="No" />;
    return <span className="text-gray-300 text-[13px]">{val}</span>;
  };

  return (
    <motion.div {...FADE_SECTION} className="glass-card overflow-hidden overflow-x-auto">
      <table className="w-full text-left min-w-[560px]">
        <thead>
          <tr className="border-b border-white/[0.08]">
            <th scope="col" className="px-6 py-5 text-[11px] font-bold uppercase tracking-[0.15em] text-gray-500">
              Feature
            </th>
            <th scope="col" className="px-6 py-5 text-center text-sm font-bold text-[#d4a853] bg-white/[0.015]">
              {usLabel}
            </th>
            <th scope="col" className="px-6 py-5 text-center text-sm font-semibold text-gray-300">
              {competitor}
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-white/[0.05]">
          {rows.map((r) => (
            <tr key={r.feature} className="hover:bg-white/[0.02] transition-colors">
              <td className="px-6 py-4 text-[14px] text-white/85">{r.feature}</td>
              <td className="px-6 py-4 text-center bg-white/[0.015]">{renderCell(r.us)}</td>
              <td className="px-6 py-4 text-center">{renderCell(r.them)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </motion.div>
  );
}
