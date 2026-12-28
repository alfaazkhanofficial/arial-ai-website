import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export function AmbientBg() {
  const stars = useMemo(() => {
    const rand = (n: number, o: number) => {
      const i = Math.sin(n * 127.1 + o * 311.7) * 43758.5453;
      return i - Math.floor(i);
    };
    return Array.from({ length: 90 }, (_, idx) => ({
      top: rand(idx, 1) * 100,
      left: rand(idx, 2) * 100,
      size: rand(idx, 3) * 1.8 + 0.6,
      duration: rand(idx, 4) * 4 + 3,
      delay: rand(idx, 5) * 6,
      opacity: rand(idx, 6) * 0.5 + 0.2,
    }));
  }, []);

  return (
    <div className="ambient-bg" aria-hidden="true">
      {stars.map((s, idx) => (
        <span
          key={idx}
          className="ambient-star"
          style={
            {
              top: `${s.top}%`,
              left: `${s.left}%`,
              width: `${s.size}px`,
              height: `${s.size}px`,
              opacity: s.opacity,
              '--duration': `${s.duration}s`,
              '--delay': `${s.delay}s`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}

export function PageHeader({
  eyebrow,
  title,
  subtitle,
  children,
}: {
  eyebrow?: React.ReactNode;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <header className="container mx-auto px-6 max-w-4xl text-center mb-20 md:mb-28">
      {eyebrow && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="tag-subtle">{eyebrow}</span>
        </motion.div>
      )}
      <motion.h1
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
        className="headline-hero text-balance text-4xl sm:text-5xl md:text-6xl lg:text-7xl mt-7 mb-7"
      >
        {title}
      </motion.h1>
      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
          className="text-body-secondary text-balance text-base md:text-lg max-w-2xl mx-auto"
        >
          {subtitle}
        </motion.p>
      )}
      {children}
    </header>
  );
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function PageShell({
  title,
  description,
  noIndex = false,
  children,
}: {
  title?: string;
  description?: string;
  noIndex?: boolean;
  children: React.ReactNode;
}) {
  useEffect(() => {
    if (title) {
      document.title = title;
      upsertMeta('property', 'og:title', title);
      upsertMeta('name', 'twitter:title', title);
    }
    if (description) {
      upsertMeta('name', 'description', description);
      upsertMeta('property', 'og:description', description);
      upsertMeta('name', 'twitter:description', description);
    }
    const canonicalUrl = `https://arialai.vercel.app${window.location.pathname}`;
    let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalUrl;
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta(
      'name',
      'robots',
      noIndex
        ? 'noindex, nofollow'
        : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
    );
  }, [title, description, noIndex]);

  return (
    <div className="min-h-screen text-white selection:bg-accent-500 selection:text-black">
      <AmbientBg />
      <main className="relative z-10 pt-36 md:pt-44 pb-28 md:pb-36">{children}</main>
    </div>
  );
}

export function LegalParagraph({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={`text-[0.95rem] leading-[1.8] text-[var(--text-secondary)] ${className}`}>
      {children}
    </p>
  );
}

export function LegalSubheading({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="text-[0.95rem] font-semibold text-white/90 tracking-[-0.01em] pt-2">
      {children}
    </h3>
  );
}

export function LegalList({ children }: { children: React.ReactNode }) {
  return (
    <ul className="space-y-3 pl-5 list-disc marker:text-white/25 text-[0.95rem] leading-[1.8] text-[var(--text-secondary)]">
      {children}
    </ul>
  );
}

export function LegalStrong({ children }: { children: React.ReactNode }) {
  return <strong className="font-semibold text-white/90">{children}</strong>;
}

export function LegalSection({
  id,
  num,
  title,
  children,
}: {
  id: string;
  num: number | string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-32">
      <h2 className="flex gap-3 text-[1.0625rem] md:text-lg font-semibold text-white tracking-[-0.015em] mb-4">
        <span className="text-white/30 tabular-nums shrink-0">{num}.</span>
        <span>{title}</span>
      </h2>
      <div className="space-y-4">{children}</div>
    </section>
  );
}

const RELATED_LEGAL = [
  { to: '/terms', label: 'Terms & Conditions' },
  { to: '/privacy', label: 'Privacy Policy' },
  { to: '/refund', label: 'Refund Policy' },
  { to: '/delivery', label: 'Delivery Policy' },
];

export function LegalShell({
  title,
  effective,
  updated,
  lede,
  summary,
  sections,
  children,
}: {
  title: string;
  effective: string;
  updated?: string;
  lede?: React.ReactNode;
  summary?: React.ReactNode[];
  sections?: Array<{ id: string; title: string }>;
  children: React.ReactNode;
}) {
  const [activeId, setActiveId] = useState(sections?.[0]?.id);
  const related = useMemo(() => RELATED_LEGAL.filter((r) => r.label !== title), [title]);

  useEffect(() => {
    if (!sections?.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        });
      },
      { rootMargin: '-25% 0px -65% 0px' }
    );
    sections.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [sections]);

  return (
    <PageShell>
      <div className="container mx-auto px-6 max-w-6xl">
        <header className="mb-14 md:mb-16 pb-10 border-b border-[var(--border-subtle)]">
          <p className="tag-subtle">Legal</p>
          <h1 className="headline-hero text-3xl sm:text-4xl md:text-5xl mt-6 mb-5">{title}</h1>
          <p className="text-[13px] text-[var(--text-muted)]">
            Effective {effective}
            {updated && updated !== effective && <> · Last updated {updated}</>}
          </p>
        </header>

        <div className="flex gap-14">
          {sections && sections.length > 0 && (
            <aside className="hidden lg:block w-60 shrink-0">
              <nav className="sticky top-36" aria-label="Contents">
                <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-white/30 mb-4 px-3">
                  Contents
                </p>
                <ol className="space-y-0.5">
                  {sections.map((s, idx) => (
                    <li key={s.id}>
                      <a
                        href={`#${s.id}`}
                        className={`flex gap-2.5 px-3 py-1.5 rounded-lg text-[12.5px] leading-snug transition-colors duration-300 ${
                          activeId === s.id
                            ? 'bg-white/[0.06] text-white'
                            : 'text-white/40 hover:text-white/80 hover:bg-white/[0.03]'
                        }`}
                      >
                        <span className="tabular-nums opacity-50 shrink-0">{idx + 1}.</span>
                        <span>{s.title}</span>
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            </aside>
          )}

          <article className="flex-1 min-w-0 max-w-[68ch]">
            {lede && <div className="space-y-4 mb-12">{lede}</div>}
            {summary && summary.length > 0 && (
              <aside className="mb-12 rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-1)] px-6 py-6 md:px-7 md:py-7">
                <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-white/40 mb-5">
                  At a glance
                </p>
                <ul className="space-y-3.5">
                  {summary.map((item, idx) => (
                    <li key={idx} className="flex gap-3 text-[0.9rem] leading-[1.7] text-white/75">
                      <span
                        aria-hidden
                        className="mt-[0.65em] h-1 w-1 shrink-0 rounded-full bg-white/30"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-6 pt-5 border-t border-[var(--border-subtle)] text-[0.8rem] leading-[1.6] text-[var(--text-muted)]">
                  This summary is provided for convenience only. The numbered sections below are the binding terms.
                </p>
              </aside>
            )}

            {sections && sections.length > 0 && (
              <details className="lg:hidden mb-12 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-1)] overflow-hidden">
                <summary className="cursor-pointer list-none px-5 py-4 text-[11px] font-bold tracking-[0.2em] uppercase text-white/50 hover:text-white/80 transition-colors">
                  Contents
                </summary>
                <ol className="px-5 pb-5 space-y-2.5 border-t border-[var(--border-subtle)] pt-4">
                  {sections.map((s, idx) => (
                    <li key={s.id}>
                      <a
                        href={`#${s.id}`}
                        className="flex gap-2.5 text-[0.875rem] text-white/55 hover:text-white transition-colors"
                      >
                        <span className="tabular-nums opacity-50 shrink-0">{idx + 1}.</span>
                        <span>{s.title}</span>
                      </a>
                    </li>
                  ))}
                </ol>
              </details>
            )}

            <div className="space-y-11">{children}</div>

            <div className="mt-16 pt-8 border-t border-[var(--border-subtle)]">
              <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-white/30 mb-4">
                Related documents
              </p>
              <div className="flex flex-wrap gap-x-6 gap-y-2">
                {related.map((doc) => (
                  <Link
                    key={doc.to}
                    to={doc.to}
                    className="text-[0.9rem] text-white/60 hover:text-white underline underline-offset-4 decoration-white/20 hover:decoration-white/50 transition-colors"
                  >
                    {doc.label}
                  </Link>
                ))}
              </div>
            </div>
          </article>
        </div>
      </div>
    </PageShell>
  );
}
