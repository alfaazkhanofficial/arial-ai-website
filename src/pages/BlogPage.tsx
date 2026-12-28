import React, { useEffect, useMemo, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { motion } from 'framer-motion';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Check,
  ChevronDown,
  Coins,
  Instagram,
  X,
  Youtube,
} from 'lucide-react';
import blogPostsData from '../data/blogPosts.json';
import { PageHeader, PageShell } from '../components/PageShell';
import { SmartImage } from '../components/SmartImage';
import { Breadcrumbs, FADE_SECTION, SubpageCta, SubpageFaq } from '../components/SubpageHelpers';

export interface BlogPost {
  slug: string;
  title: string;
  metaTitle?: string;
  description: string;
  date: string;
  dateISO: string;
  updatedISO?: string;
  author?: string;
  category: string;
  readTime: string;
  image?: string;
  featured?: boolean;
  lang?: string;
  related?: string[];
  faq?: Array<{ q: string; a: string }>;
  content: string;
}

const ALL_POSTS = blogPostsData as BlogPost[];

const CATEGORIES = [
  { key: 'all', label: 'All' },
  { key: 'guides', label: 'Guides' },
  { key: 'comparisons', label: 'Comparisons' },
  { key: 'stories', label: 'Stories' },
];

const getFilterGroup = (post: BlogPost) =>
  post.category === 'Comparison' ? 'comparisons' : post.category === 'Story' ? 'stories' : 'guides';

function PostMeta({ post, className = '' }: { post: BlogPost; className?: string }) {
  return (
    <p
      className={`flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-gray-500 ${className}`}
    >
      <span className="text-[#d4a853]">{post.category}</span>
      <span aria-hidden="true" className="w-1 h-1 rounded-full bg-gray-600" />
      <span>{post.readTime}</span>
    </p>
  );
}

function BlogCard({ post, index }: { post: BlogPost; index: number }) {
  return (
    <motion.article
      {...FADE_SECTION}
      transition={{ ...FADE_SECTION.transition, delay: Math.min(index, 5) * 0.04 }}
      className="h-full"
    >
      <Link
        to={`/blog/${post.slug}`}
        className="group flex h-full flex-col rounded-[1.75rem] border border-white/[0.08] bg-white/[0.025] p-7 md:p-8 transition-colors duration-300 hover:border-white/20 hover:bg-white/[0.045]"
      >
        <PostMeta post={post} className="mb-4" />
        <h3 className="text-white font-semibold tracking-tight text-[19px] md:text-xl leading-snug text-balance mb-3">
          {post.title}
        </h3>
        <p className="text-body-secondary text-[14px] md:text-[15px] line-clamp-2 mb-7">
          {post.description}
        </p>
        <div className="mt-auto flex items-center justify-between text-[12px] font-medium text-gray-500">
          <time dateTime={post.dateISO}>{post.date}</time>
          <ArrowUpRight className="w-4 h-4 text-white/30 transition-all duration-300 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </div>
      </Link>
    </motion.article>
  );
}

export function BlogIndexPage() {
  const [filter, setFilter] = useState('all');
  const posts = useMemo(
    () =>
      ALL_POSTS.filter((p) => !p.lang).sort((a, b) => (a.dateISO < b.dateISO ? 1 : -1)),
    []
  );
  const featured = posts.find((p) => p.featured) || posts[0];
  const isAll = filter === 'all';
  const filtered = isAll
    ? posts.filter((p) => p.slug !== featured?.slug)
    : posts.filter((p) => getFilterGroup(p) === filter);

  const countFor = (key: string) =>
    key === 'all' ? posts.length : posts.filter((p) => getFilterGroup(p) === key).length;

  return (
    <PageShell>
      <PageHeader
        eyebrow={
          <>
            <BookOpen className="w-3 h-3" /> Blog
          </>
        }
        title={
          <>
            Field notes from{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-white/40">
              the future of desktops.
            </span>
          </>
        }
        subtitle="Honest guides and comparisons on AI companions, talking to your PC, and sci-fi desktops. Written by the founder building it."
      />

      <section className="container mx-auto px-6 max-w-5xl mb-24 md:mb-32">
        <Breadcrumbs
          crumbs={[{ name: 'Home', path: '/' }, { name: 'Blog' }]}
          className="-mt-8 md:-mt-12 mb-8"
        />

        <div
          role="group"
          aria-label="Filter articles by topic"
          className="flex flex-wrap items-center gap-2 mb-10 md:mb-12"
        >
          {CATEGORIES.map((cat) => {
            const active = filter === cat.key;
            return (
              <button
                key={cat.key}
                type="button"
                onClick={() => setFilter(cat.key)}
                aria-pressed={active}
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-[13px] font-semibold transition-colors duration-200 ${
                  active
                    ? 'border-white bg-white text-black'
                    : 'border-white/10 bg-white/[0.03] text-gray-300 hover:border-white/25 hover:text-white'
                }`}
              >
                {cat.label}
                <span
                  className={`text-[11px] font-medium tabular-nums ${
                    active ? 'text-black/50' : 'text-gray-500'
                  }`}
                >
                  {countFor(cat.key)}
                </span>
              </button>
            );
          })}
        </div>

        {isAll && featured && (
          <motion.article {...FADE_SECTION} className="mb-6 md:mb-8">
            <Link
              to={`/blog/${featured.slug}`}
              className="group grid overflow-hidden rounded-[1.75rem] border border-white/[0.08] bg-white/[0.025] transition-colors duration-300 hover:border-white/20 md:grid-cols-2"
            >
              <div className="flex flex-col justify-center p-8 md:p-12 order-2 md:order-1">
                <PostMeta post={featured} className="mb-5" />
                <h2 className="headline-section text-[28px] md:text-4xl md:leading-[1.1] text-balance mb-4">
                  {featured.title}
                </h2>
                <p className="text-body-secondary text-[15px] md:text-base mb-8">
                  {featured.description}
                </p>
                <div className="flex items-center justify-between gap-4">
                  <time dateTime={featured.dateISO} className="text-[12px] font-medium text-gray-500">
                    {featured.date}
                  </time>
                  <span className="inline-flex items-center gap-2 text-[13px] font-semibold text-white">
                    Read article
                    <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </div>
              </div>

              {featured.image && (
                <div className="relative order-1 md:order-2 aspect-[16/10] md:aspect-auto md:min-h-[340px] overflow-hidden border-b border-white/[0.06] md:border-b-0 md:border-l">
                  <SmartImage
                    src={featured.image}
                    alt=""
                    priority
                    sizes="(min-width: 768px) 480px, 100vw"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>
              )}
            </Link>
          </motion.article>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {filtered.map((post, idx) => (
            <BlogCard key={post.slug} post={post} index={idx} />
          ))}
        </div>
      </section>

      <SubpageCta
        title="Stop reading about the future. Install it."
        subtitle="Every article here points to the same thing: Arial AI, the AI character that lives inside your Windows PC."
        downloadFirst
      />
    </PageShell>
  );
}

// Markdown Helpers matching L9
const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^\p{L}\p{M}\p{N}]+/gu, '-')
    .replace(/^-+|-+$/g, '');

const flattenChildren = (node: React.ReactNode): string => {
  if (node == null || typeof node === 'boolean') return '';
  if (typeof node === 'string' || typeof node === 'number') return String(node);
  if (Array.isArray(node)) return node.map(flattenChildren).join('');
  if (React.isValidElement(node)) {
    return flattenChildren((node.props as { children?: React.ReactNode }).children);
  }
  return '';
};

const parseHeadings = (md: string) =>
  [...md.replace(/```[\s\S]*?```/g, '').matchAll(/^##[ \t]+(.+?)[ \t]*$/gm)]
    .map((m) => {
      const text = m[1]
        .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
        .replace(/[*_`]/g, '')
        .replace(/[✅❌⚠️]|\u{1F4B0}|\u{1F449}/gu, '')
        .trim();
      return { id: slugify(text), text };
    })
    .filter((h) => h.id);

const formatDateISO = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });

const EMOJI_MAP: Record<string, { Icon: typeof Check; cls: string; label: string }> = {
  '✅': { Icon: Check, cls: 'text-emerald-400', label: 'Yes' },
  '❌': { Icon: X, cls: 'text-red-400/80', label: 'No' },
  '⚠': { Icon: AlertTriangle, cls: 'text-amber-400/90', label: 'Note' },
  '💰': { Icon: Coins, cls: 'text-[#d4a853]', label: 'Price' },
  '👉': { Icon: ArrowRight, cls: 'text-[#d4a853]', label: '' },
};

const EMOJI_SPLIT_RE = /(✅|❌|⚠️?|\u{1F4B0}|\u{1F449})/u;
const EMOJI_START_RE = /^\s*(✅|❌|⚠️?|\u{1F4B0}|\u{1F449})\s*/u;

function EmojiBadge({ emoji, className = '' }: { emoji: string; className?: string }) {
  const entry = EMOJI_MAP[emoji.replace('\uFE0F', '')];
  if (!entry) return <>{emoji}</>;
  const { Icon, cls, label } = entry;
  return (
    <Icon
      aria-label={label || undefined}
      aria-hidden={label ? undefined : true}
      className={`${cls} ${className}`}
    />
  );
}

function renderWithEmoji(children: React.ReactNode): React.ReactNode {
  return React.Children.map(children, (child) => {
    if (typeof child !== 'string' || !EMOJI_SPLIT_RE.test(child)) return child;
    return child
      .split(EMOJI_SPLIT_RE)
      .filter(Boolean)
      .map((part, i) =>
        EMOJI_MAP[part.replace('\uFE0F', '')] ? (
          <EmojiBadge
            key={i}
            emoji={part}
            className="inline-block h-[1.05em] w-[1.05em] align-[-0.16em] mr-[0.35em]"
          />
        ) : (
          part
        )
      );
  });
}

function stripLeadingEmoji(children: React.ReactNode) {
  const arr = React.Children.toArray(children);
  const idx = arr.findIndex((c) => typeof c !== 'string' || c.trim() !== '');
  if (idx < 0 || typeof arr[idx] !== 'string') return null;
  const match = (arr[idx] as string).match(EMOJI_START_RE);
  if (!match) return null;
  const rest = [...arr.slice(0, idx), (arr[idx] as string).slice(match[0].length), ...arr.slice(idx + 1)];
  return { emoji: match[1], rest };
}

function SmartMdLink({ href = '', children }: { href?: string; children?: React.ReactNode }) {
  const internal = href.startsWith('https://arialai.com')
    ? href.slice('https://arialai.com'.length) || '/'
    : href.startsWith('/')
    ? href
    : null;
  const cls =
    'text-[#d4a853] hover:text-[#e8c684] underline underline-offset-4 decoration-[#d4a853]/30 hover:decoration-[#e8c684] transition-colors';
  if (internal && !internal.startsWith('/#')) {
    return (
      <Link to={internal} className={cls}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
      {children}
    </a>
  );
}

const BODY_PROSE = 'text-gray-300 text-base md:text-[17px]';

const MD_COMPONENTS = {
  h2: ({ children, ...props }: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h2
      id={slugify(flattenChildren(children))}
      className="text-white font-semibold tracking-tight text-2xl md:text-[30px] leading-tight mt-16 mb-5 text-balance scroll-mt-28"
      {...props}
    >
      {renderWithEmoji(children)}
    </h2>
  ),
  h3: ({ children, ...props }: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h3
      className="text-white font-semibold tracking-tight text-lg md:text-xl mt-10 mb-3 text-balance"
      {...props}
    >
      {renderWithEmoji(children)}
    </h3>
  ),
  p: ({ children, ...props }: React.HTMLAttributes<HTMLParagraphElement>) => {
    const lead = stripLeadingEmoji(children);
    if (lead) {
      return (
        <p className={`flex items-start gap-3 ${BODY_PROSE} leading-[1.85] mb-6`}>
          <EmojiBadge emoji={lead.emoji} className="mt-[0.32em] h-[1.05em] w-[1.05em] shrink-0" />
          <span className="min-w-0">{lead.rest}</span>
        </p>
      );
    }
    return (
      <p className={`${BODY_PROSE} leading-[1.85] mb-6`} {...props}>
        {renderWithEmoji(children)}
      </p>
    );
  },
  a: ({ href, children }: React.AnchorHTMLAttributes<HTMLAnchorElement>) => (
    <SmartMdLink href={href}>{children}</SmartMdLink>
  ),
  ul: (props: React.HTMLAttributes<HTMLUListElement>) => (
    <ul
      className={`list-disc pl-5 space-y-3 ${BODY_PROSE} leading-relaxed mb-7 marker:text-[#d4a853]/60`}
      {...props}
    />
  ),
  ol: (props: React.HTMLAttributes<HTMLOListElement>) => (
    <ol
      className={`list-decimal pl-5 space-y-3 ${BODY_PROSE} leading-relaxed mb-7 marker:text-gray-500 marker:font-medium`}
      {...props}
    />
  ),
  li: ({ children, ...props }: React.LiHTMLAttributes<HTMLLIElement>) => {
    const lead = stripLeadingEmoji(children);
    if (lead) {
      return (
        <li className="flex items-start gap-3 list-none -ml-5">
          <EmojiBadge emoji={lead.emoji} className="mt-[0.32em] h-[1.05em] w-[1.05em] shrink-0" />
          <span className="min-w-0">{lead.rest}</span>
        </li>
      );
    }
    return (
      <li className="pl-1.5" {...props}>
        {renderWithEmoji(children)}
      </li>
    );
  },
  blockquote: (props: React.BlockquoteHTMLAttributes<HTMLQuoteElement>) => (
    <blockquote
      className="border-l-2 border-[#d4a853]/50 pl-5 py-1 my-8 text-white/85 italic [&_p]:mb-0 [&_p]:text-white/85"
      {...props}
    />
  ),
  strong: (props: React.HTMLAttributes<HTMLElement>) => (
    <strong className="text-white font-semibold" {...props} />
  ),
  hr: () => <hr className="border-white/[0.08] my-12" />,
  img: ({ src = '', alt = '' }: React.ImgHTMLAttributes<HTMLImageElement>) => (
    <SmartImage src={src} alt={alt} className="rounded-2xl border border-white/10 my-10 w-full" />
  ),
  code: (props: React.HTMLAttributes<HTMLElement>) => (
    <code
      className="bg-white/[0.08] border border-white/10 rounded-md px-1.5 py-0.5 text-[13px] font-mono text-white/90"
      {...props}
    />
  ),
  table: (props: React.TableHTMLAttributes<HTMLTableElement>) => (
    <div className="my-9 overflow-x-auto rounded-2xl border border-white/[0.08] bg-white/[0.025]">
      <table
        className="w-full min-w-[540px] text-left text-[14px] md:text-[15px] [&_td:first-child]:font-medium [&_td:first-child]:text-white"
        {...props}
      />
    </div>
  ),
  thead: (props: React.HTMLAttributes<HTMLTableSectionElement>) => (
    <thead className="border-b border-white/10 bg-white/[0.03]" {...props} />
  ),
  th: ({ children, ...props }: React.ThHTMLAttributes<HTMLTableCellElement>) => (
    <th
      className="px-5 py-4 text-[11px] font-bold uppercase tracking-[0.12em] text-gray-400 whitespace-nowrap"
      {...props}
    >
      {renderWithEmoji(children)}
    </th>
  ),
  td: ({ children, ...props }: React.TdHTMLAttributes<HTMLTableCellElement>) => (
    <td
      className="px-5 py-4 text-gray-300 border-t border-white/[0.05] align-top leading-relaxed"
      {...props}
    >
      {renderWithEmoji(children)}
    </td>
  ),
};

const LABELS: Record<
  string,
  { toc: string; faq: string; more: string; all: string; allTo: string; read: string; ctaTitle: string; ctaSubtitle: string }
> = {
  en: {
    toc: 'On this page',
    faq: 'Questions people ask',
    more: 'Keep reading',
    all: 'All articles',
    allTo: '/blog',
    read: 'Read',
    ctaTitle: 'See what this blog is about.',
    ctaSubtitle: 'Arial AI — the AI character that lives inside your PC. The experience every article here points to.',
  },
  hi: {
    toc: 'इस पेज पर',
    faq: 'लोग ये सवाल पूछते हैं',
    more: 'आगे पढ़ें',
    all: 'Arial AI क्या है?',
    allTo: '/ai-assistant-urdu-hindi',
    read: 'पढ़ें',
    ctaTitle: 'अपने PC से बात करके देखिए।',
    ctaSubtitle: 'Arial AI: एक AI कैरेक्टर जो आपके Windows PC में रहता है, आपसे बात करता है और आपको याद रखता है।',
  },
  'hi-Latn': {
    toc: 'Is page par',
    faq: 'Log ye sawal poochte hain',
    more: 'Aage padho',
    all: 'Arial AI kya hai?',
    allTo: '/ai-assistant-urdu-hindi',
    read: 'Padho',
    ctaTitle: 'Apne PC se baat karke dekho.',
    ctaSubtitle: 'Arial AI: ek AI character jo aapke Windows PC mein rehta hai, aapse baat karta hai aur aapko yaad rakhta hai.',
  },
};

export function BlogPostPage({ forcedSlug }: { forcedSlug?: string }) {
  const { slug: paramSlug } = useParams();
  const slug = forcedSlug || paramSlug;
  const post = ALL_POSTS.find((p) => p.slug === slug);
  const headings = useMemo(() => (post ? parseHeadings(post.content) : []), [post]);
  const [activeId, setActiveId] = useState(headings[0]?.id || '');

  useEffect(() => {
    if (!headings.length || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActiveId(visible[0].target.id);
      },
      { rootMargin: '-110px 0px -65% 0px' }
    );
    headings.forEach((h) => {
      const el = document.getElementById(h.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [headings]);

  if (!post) return <Navigate to="/blog" replace />;

  const baseLang = (p: BlogPost) => (p.lang || 'en').split('-')[0];
  const others = ALL_POSTS.filter((p) => p.slug !== slug);
  const sameLang = others.filter((p) => baseLang(p) === baseLang(post));
  const explicitRel = (post.related || [])
    .map((s) => others.find((p) => p.slug === s))
    .filter((p): p is BlogPost => Boolean(p));
  const sameCat = sameLang.filter((p) => p.category === post.category);
  const recent = [...sameLang].sort((a, b) => (b.dateISO || '').localeCompare(a.dateISO || ''));
  const related = [...new Set([...explicitRel, ...sameCat, ...recent])].slice(0, 3);

  const l = LABELS[post.lang || 'en'] || LABELS.en;
  const authorName = post.author || 'Alfaaz Khan';
  const showToc = headings.length >= 3;

  return (
    <PageShell>
      <article lang={post.lang}>
        <header className="container mx-auto px-6 max-w-3xl">
          <Breadcrumbs
            crumbs={[
              { name: 'Home', path: '/' },
              { name: 'Blog', path: '/blog' },
              { name: post.category },
            ]}
            className="-mt-6 md:-mt-10 mb-8 md:mb-10"
          />

          <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-gray-500 mb-5">
            <span className="text-[#d4a853]">{post.category}</span>
            <span aria-hidden="true" className="w-1 h-1 rounded-full bg-gray-600" />
            <span>{post.readTime}</span>
          </p>

          <h1 className="headline-hero text-balance text-[32px] leading-[1.1] sm:text-4xl md:text-[46px] md:leading-[1.08] mb-6">
            {post.title}
          </h1>

          <p className="text-body-secondary text-lg md:text-xl mb-8">{post.description}</p>

          <div className="flex flex-wrap items-center gap-3 pt-6 border-t border-white/[0.08] text-[13px] text-gray-400">
            <SmartImage
              src="/tezbuilds-logo.jpg"
              alt={authorName}
              sizes="36px"
              className="w-9 h-9 rounded-full object-cover ring-1 ring-white/10"
            />
            <div>
              <span className="text-white font-semibold">{authorName}</span>
              <span className="mx-2 text-gray-600">·</span>
              <time dateTime={post.dateISO}>{formatDateISO(post.dateISO)}</time>
            </div>
          </div>

          {post.image && (
            <div className="mt-10 rounded-3xl overflow-hidden border border-white/10">
              <SmartImage
                src={post.image}
                alt={post.title}
                priority
                sizes="(min-width: 768px) 768px, 100vw"
                className="w-full h-auto object-cover"
              />
            </div>
          )}
        </header>

        <div
          className={`container mx-auto px-6 mt-12 md:mt-16 ${
            showToc
              ? 'max-w-5xl lg:grid lg:grid-cols-[minmax(0,1fr)_240px] lg:gap-14'
              : 'max-w-3xl'
          }`}
        >
          {showToc && (
            <aside className="hidden lg:block lg:order-2">
              <div className="sticky top-28">
                <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-gray-500 mb-4">
                  {l.toc}
                </p>
                <ul className="border-l border-white/[0.08]">
                  {headings.map((h) => (
                    <li key={h.id}>
                      <a
                        href={`#${h.id}`}
                        className={`-ml-px block border-l py-1.5 pl-4 text-[13px] leading-snug transition-colors duration-200 ${
                          activeId === h.id
                            ? 'border-[#d4a853] text-white'
                            : 'border-transparent text-gray-500 hover:text-gray-200'
                        }`}
                      >
                        {h.text}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          )}

          <div className="min-w-0 max-w-3xl">
            {showToc && (
              <details className="group mb-10 rounded-2xl border border-white/[0.08] bg-white/[0.025] lg:hidden">
                <summary className="flex cursor-pointer list-none items-center justify-between px-5 py-4 text-[13px] font-semibold text-white">
                  {l.toc}
                  <ChevronDown className="h-4 w-4 text-gray-500 transition-transform duration-300 group-open:rotate-180" />
                </summary>
                <nav aria-label={l.toc} className="px-5 pb-5">
                  <ul className="border-l border-white/[0.08]">
                    {headings.map((h) => (
                      <li key={h.id}>
                        <a
                          href={`#${h.id}`}
                          className={`-ml-px block border-l py-1.5 pl-4 text-[13px] leading-snug transition-colors duration-200 ${
                            activeId === h.id
                              ? 'border-[#d4a853] text-white'
                              : 'border-transparent text-gray-500 hover:text-gray-200'
                          }`}
                        >
                          {h.text}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              </details>
            )}

            <div className="[&>h2:first-child]:mt-12">
              <ReactMarkdown remarkPlugins={[remarkGfm]} components={MD_COMPONENTS as any}>
                {post.content}
              </ReactMarkdown>
            </div>

            <aside
              lang="en"
              className="flex flex-col sm:flex-row items-start gap-6 rounded-[1.75rem] border border-white/[0.08] bg-white/[0.025] p-7 md:p-8 mt-16"
            >
              <SmartImage
                src="/logo-mark.webp"
                alt="Arial AI logo"
                sizes="56px"
                className="w-14 h-14 object-contain"
              />
              <div className="flex-1">
                <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-gray-500 mb-1.5">
                  Written by
                </p>
                <h3 className="text-white font-semibold text-lg tracking-tight mb-2">{authorName}</h3>
                <p className="text-body-secondary text-[14px] md:text-[15px] mb-4">
                  Creator of Arial AI Gen 1 (@TezBuilds). <Link to="/about" className="text-[#d4a853] hover:underline">
                    Read the story →
                  </Link>
                </p>
                <div className="flex items-center gap-3">
                  <a
                    href="https://github.com/alfaazkhanofficial/arial"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className="text-gray-500 hover:text-white transition-colors"
                  >
                    <Instagram className="w-4 h-4" />
                  </a>
                  <a
                    href="https://github.com/alfaazkhanofficial/arial"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="YouTube"
                    className="text-gray-500 hover:text-white transition-colors"
                  >
                    <Youtube className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </aside>
          </div>
        </div>

        {post.faq && post.faq.length > 0 && (
          <div className="mt-24 md:mt-28">
            <SubpageFaq items={post.faq} title={l.faq} />
          </div>
        )}

        <section
          className="container mx-auto px-6 max-w-5xl mt-24 md:mt-28 mb-24 md:mb-28"
          aria-label="Related articles"
        >
          <div className="flex items-center justify-between mb-8">
            <h2 className="headline-section text-2xl md:text-3xl">{l.more}</h2>
            <Link
              to={l.allTo}
              className="text-[13px] font-semibold text-gray-400 hover:text-white transition-colors flex items-center gap-1.5"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> {l.all}
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {related.map((item) => (
              <Link
                key={item.slug}
                to={`/blog/${item.slug}`}
                className="group flex h-full flex-col rounded-[1.75rem] border border-white/[0.08] bg-white/[0.025] p-7 transition-colors duration-300 hover:border-white/20 hover:bg-white/[0.045]"
              >
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#d4a853] mb-3">
                  {item.category}
                </p>
                <h3 className="text-white font-semibold tracking-tight text-base leading-snug mb-5">
                  {item.title}
                </h3>
                <span className="mt-auto inline-flex items-center gap-1.5 text-[13px] font-semibold text-white/60 group-hover:text-white transition-colors">
                  {l.read}{' '}
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
                </span>
              </Link>
            ))}
          </div>
        </section>

        <SubpageCta title={l.ctaTitle} subtitle={l.ctaSubtitle} downloadFirst />
      </article>
    </PageShell>
  );
}
