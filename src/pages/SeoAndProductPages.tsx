import { Link, Navigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  AppWindow,
  ArrowRight,
  BookOpen,
  Check,
  Clapperboard,
  Cloud,
  Code2,
  Compass,
  Cpu,
  CreditCard,
  Crown,
  Download,
  Eye,
  EyeOff,
  FileLock2,
  FolderCog,
  Gamepad2,
  Gauge,
  Globe2,
  Heart,
  Home,
  KeyRound,
  MessageSquare,
  Mic,
  MonitorPlay,
  Network,
  Palette,
  Radio,
  Scale,
  ScrollText,
  Shield,
  ShieldCheck,
  Sparkles,
  Terminal,
  Tv,
  Users,
  WifiOff,
  X,
  Zap,
  type LucideIcon,
} from 'lucide-react';
import { PageHeader, PageShell } from '../components/PageShell';
import { SmartImage } from '../components/SmartImage';
import {
  Breadcrumbs,
  CompareTable,
  DefinitionCallout,
  FADE_SECTION,
  FeatureGrid,
  SectionTitle,
  SubpageCta,
  SubpageCtaButtons,
  SubpageFaq,
} from '../components/SubpageHelpers';
import featuresData from '../data/featuresData.json';
import useCasesData from '../data/useCasesData.json';
import compareData from '../data/compareData.json';

const ICON_MAP: Record<string, LucideIcon> = {
  Mic,
  AppWindow,
  FolderCog,
  Globe2,
  Gauge,
  MessageSquare,
  Zap,
  Eye,
  ShieldCheck,
  Shield,
  WifiOff,
  FileLock2,
  EyeOff,
  KeyRound,
  ScrollText,
  Gamepad2,
  Clapperboard,
  Code2,
  Radio,
  MonitorPlay,
  Crown,
  Sparkles,
  Users,
  Terminal,
  Cpu,
  Network,
};

function getIcon(name: string): LucideIcon {
  return ICON_MAP[name] || Sparkles;
}

const ANATOMY_ITEMS = [
  {
    icon: Mic,
    title: 'It talks',
    text: 'Real voice conversations, not typed prompts. Speak naturally and it answers in its own voice, with its own personality.',
  },
  {
    icon: Cpu,
    title: 'It remembers',
    text: 'Your name, your plans, the things that matter to you. It feels like it knows you — because it does.',
  },
  {
    icon: Sparkles,
    title: "It's yours",
    text: 'Choose who it is — an assistant, a mentor, a best friend, or one you create — and give it a name.',
  },
  {
    icon: Eye,
    title: 'It notices',
    text: 'It stays aware of the moment and sometimes speaks first — like someone who is actually there.',
  },
  {
    icon: MonitorPlay,
    title: 'It performs',
    text: 'A cinematic, full-desktop interface that visualizes every thought. This is the part no productivity chatbot will ever give you.',
  },
  {
    icon: Zap,
    title: 'It helps',
    text: 'Open an app, play a song, look something up, find a file — everyday things, done by voice when you ask.',
  },
];

const FIRST_CONVERSATIONS = [
  {
    icon: MessageSquare,
    command: `"Hey Arial, I'm back."`,
    result: 'It greets you by name, in its own voice — like someone who was waiting for you.',
  },
  {
    icon: Globe2,
    command: '"Open YouTube and play synthwave radio"',
    result: 'Browser opens, music plays. You never touched the mouse.',
  },
  {
    icon: Gauge,
    command: `"What's slowing my PC down right now?"`,
    result: "A quick look at what's using your PC, with a spoken answer.",
  },
];

const AI_CHARACTER_FAQS = [
  {
    q: 'Is there a real sci-fi AI I can download for my PC?',
    a: 'Yes. Arial AI is a sci-fi AI character for Windows you can download today: its own voice and personality, a memory of you, a cinematic sci-fi interface — and everyday help on your PC when you ask. It is the closest thing to the sci-fi dream that actually exists — without claiming movie-level general intelligence.',
  },
  {
    q: 'How is this different from Siri, Alexa, or Copilot?',
    a: 'Those are assistants built to be useful and invisible. Arial is built to be felt: a character that lives on your desktop, talks with you in its own voice, remembers you, and turns your PC into a sci-fi interface. It handles everyday things too — but if you mainly want a work or business tool, a productivity assistant is the better fit. Different category, different goal.',
  },
  {
    q: 'Does Arial AI run locally?',
    a: "Partly. Opening apps, finding files and other actions happen on your PC, and your files and Arial's memory of you stay there. But the AI that understands you and answers runs in the cloud, so an internet connection is required — what you say goes to the AI to be answered. See our Privacy page for exactly what is sent and what you can switch off.",
  },
  {
    q: 'What does it cost?',
    a: 'Lifetime is one payment of Free for up to 3 Windows PCs, and it includes your first month of Arial Remote. After that, the AI runs on your own API keys, or you can add a Arial Remote plan (Free or Free/month) so it runs on our servers with no API key to set up. See the pricing page for details.',
  },
  {
    q: 'What are the system requirements?',
    a: 'Windows 10 or 11 (64-bit). A normal mid-range PC or laptop with 8GB+ RAM is plenty — no gaming rig required. It runs on Windows only for now.',
  },
];

export function AiCharacterPage() {
  return (
    <PageShell
      title="AI Companion for PC: It Talks and Remembers You | Arial AI"
      description="Arial AI is an AI companion for Windows 10/11: a character with its own voice that remembers you and lives on your desktop. Windows only, free to download."
    >
      <PageHeader
        eyebrow={
          <>
            <Sparkles className="w-3 h-3" /> The Arial Experience
          </>
        }
        title={
          <>
            You&apos;ve waited your whole life
            <br className="hidden sm:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-white/40">
              for this desktop.
            </span>
          </>
        }
        subtitle="Every sci-fi fan has had the same thought: I want an AI of my own that actually talks back. Arial AI is the closest thing that exists — an AI that lives inside your Windows PC, talks back in its own voice and remembers you, inside a cinematic sci-fi interface."
      >
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row gap-4 justify-center mt-10"
        >
          <Link
            to="/download"
            className="btn-pill text-white font-bold"
            style={{ backgroundColor: '#ff6600', boxShadow: '0 10px 40px -10px rgba(255,102,0,0.5)' }}
          >
            Get to the Future <ArrowRight className="w-4 h-4" />
          </Link>
          <Link to="/download" className="btn-pill btn-pill-ghost">
            <Download className="w-4 h-4" /> Download for Windows
          </Link>
        </motion.div>
      </PageHeader>

      <Breadcrumbs crumbs={[{ name: 'Home', path: '/' }, { name: 'AI Character for PC' }]} />

      <section className="container mx-auto px-6 max-w-3xl mb-24 md:mb-32">
        <DefinitionCallout>
          Arial AI is an AI companion for your PC: a character that lives inside Windows, talks with you in a natural voice, remembers you, and fills your desktop with a cinematic sci-fi interface. It can also help with everyday things, like opening apps or playing music. No coding, no setup — install it and start talking.
        </DefinitionCallout>
      </section>

      <section className="container mx-auto px-6 max-w-5xl mb-24 md:mb-32">
        <motion.div {...FADE_SECTION}>
          <SmartImage
            src="/arial-interface-real.jpg"
            alt="Arial AI sci-fi interface running on a Windows desktop"
            className="w-full rounded-3xl border border-white/10 shadow-[0_60px_160px_-60px_rgba(91,141,239,0.25)]"
            sizes="(min-width: 1024px) 1024px, 100vw"
          />
        </motion.div>
        <motion.p
          {...FADE_SECTION}
          className="text-center text-[12px] uppercase tracking-[0.2em] font-semibold text-white/30 mt-6"
        >
          Actual interface — not a concept render
        </motion.p>
      </section>

      <section className="container mx-auto px-6 max-w-6xl mb-24 md:mb-32">
        <SectionTitle
          eyebrow="Anatomy of a living AI"
          title="Six things a real AI character must do."
          subtitle="Chatbots do one of these. Voice assistants do two. Arial AI was built to do all six."
        />
        <FeatureGrid items={ANATOMY_ITEMS} />
      </section>

      <section className="container mx-auto px-6 max-w-5xl mb-24 md:mb-32">
        <SectionTitle eyebrow="Say it. Watch it happen." title="Your first three conversations." />
        <div className="space-y-4">
          {FIRST_CONVERSATIONS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.command}
                {...FADE_SECTION}
                transition={{ ...FADE_SECTION.transition, delay: idx * 0.07 }}
                className="glass-card flex flex-col md:flex-row md:items-center gap-5 px-7 py-6 md:px-9"
              >
                <div className="w-10 h-10 rounded-xl bg-white/[0.05] border border-white/10 flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5 text-[#d4a853]" />
                </div>
                <div className="md:flex-1">
                  <p className="text-white font-semibold text-base md:text-lg tracking-tight font-mono">
                    {item.command}
                  </p>
                </div>
                <div className="md:flex-1 md:border-l md:border-white/[0.08] md:pl-7">
                  <p className="text-body-secondary text-[14px]">{item.result}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      <section className="container mx-auto px-6 max-w-4xl mb-24 md:mb-32">
        <SectionTitle
          eyebrow="Honest expectations"
          title="Sci-fi movies vs. what you get today."
          subtitle="We'd rather under-promise. Here's exactly where 2026 technology stands."
        />
        <CompareTable
          usLabel="Arial AI (today)"
          competitor="Sci-fi movie AI"
          rows={[
            { feature: 'Natural voice conversations', us: true, them: true },
            { feature: 'Has its own personality', us: true, them: true },
            { feature: 'Remembers you', us: true, them: true },
            { feature: 'Cinematic sci-fi interface', us: true, them: true },
            { feature: 'Helps with everyday things on your PC', us: true, them: true },
            { feature: 'Flies your starship', us: false, them: true },
          ]}
        />
        <motion.p {...FADE_SECTION} className="text-body-secondary text-[14px] text-center mt-6">
          Five out of six. The starship is on you.
        </motion.p>
      </section>

      <section className="container mx-auto px-6 max-w-5xl mb-24 md:mb-32">
        <SectionTitle eyebrow="Go deeper" title="Explore the system." />
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {[
            {
              to: '/features/voice-control',
              icon: Mic,
              label: 'Voice Control',
              text: 'Command your PC by speaking naturally.',
            },
            {
              to: '/features/desktop-automation',
              icon: Cpu,
              label: 'Everyday Help',
              text: 'Small things on your PC, done by voice.',
            },
            {
              to: '/features/offline-private',
              icon: Shield,
              label: 'Privacy & Control',
              text: 'What stays on your PC, and what goes to the AI.',
            },
          ].map((card, idx) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.to}
                {...FADE_SECTION}
                transition={{ ...FADE_SECTION.transition, delay: idx * 0.06 }}
              >
                <Link
                  to={card.to}
                  className="glass-card block p-7 h-full group hover:border-white/20 transition-colors"
                >
                  <Icon className="w-5 h-5 text-[#d4a853] mb-4" />
                  <h3 className="text-white font-semibold tracking-tight mb-2 group-hover:text-[#d4a853] transition-colors">
                    {card.label}
                  </h3>
                  <p className="text-body-secondary text-[14px] mb-4">{card.text}</p>
                  <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-white/60 group-hover:text-white transition-colors">
                    Learn more <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </section>

      <div className="mb-24 md:mb-32">
        <SubpageFaq items={AI_CHARACTER_FAQS} title="Your questions, answered" />
      </div>

      <SubpageCta
        title="The future didn't wait. Why are you?"
        subtitle="Five-minute setup. A character that answers back."
        primaryLabel="Get to the Future"
      />
    </PageShell>
  );
}

interface FeatureItem {
  slug: string;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  h1Top: string;
  h1Highlight: string;
  subtitle: string;
  definition: string;
  screenshot: string;
  screenshotAlt: string;
  capabilities: Array<{ icon: string; title: string; text: string }>;
  steps: Array<{ title: string; text: string }>;
  faq: Array<{ q: string; a: string }>;
  related: Array<{ to: string; label: string }>;
}

export function FeaturePage() {
  const { slug } = useParams();
  const feature = (featuresData as FeatureItem[]).find((f) => f.slug === slug);
  if (!feature) return <Navigate to="/" replace />;

  return (
    <PageShell title={feature.metaTitle} description={feature.metaDescription}>
      <PageHeader
        eyebrow={
          <>
            <Sparkles className="w-3 h-3" /> {feature.eyebrow}
          </>
        }
        title={
          <>
            {feature.h1Top}
            <br className="hidden sm:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-white/40">
              {' '}
              {feature.h1Highlight}
            </span>
          </>
        }
        subtitle={feature.subtitle}
      >
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row gap-4 justify-center mt-10"
        >
          <Link
            to="/download"
            className="btn-pill text-white font-bold"
            style={{ backgroundColor: '#ff6600', boxShadow: '0 10px 40px -10px rgba(255,102,0,0.5)' }}
          >
            Get to the Future <ArrowRight className="w-4 h-4" />
          </Link>
          <Link to="/download" className="btn-pill btn-pill-ghost">
            <Download className="w-4 h-4" /> Download for Windows
          </Link>
        </motion.div>
      </PageHeader>

      <Breadcrumbs
        crumbs={[
          { name: 'Home', path: '/' },
          { name: 'Features', path: '/features/voice-control' },
          { name: feature.eyebrow },
        ]}
      />

      <section className="container mx-auto px-6 max-w-3xl mb-24 md:mb-32">
        <DefinitionCallout>{feature.definition}</DefinitionCallout>
      </section>

      <section className="container mx-auto px-6 max-w-5xl mb-24 md:mb-32">
        <motion.div {...FADE_SECTION}>
          <SmartImage
            src={feature.screenshot}
            alt={feature.screenshotAlt}
            className="w-full rounded-3xl border border-white/10 shadow-[0_60px_160px_-60px_rgba(91,141,239,0.25)]"
            sizes="(min-width: 1024px) 1024px, 100vw"
          />
        </motion.div>
      </section>

      <section className="container mx-auto px-6 max-w-6xl mb-24 md:mb-32">
        <SectionTitle eyebrow="Capabilities" title="What it does." />
        <FeatureGrid
          items={feature.capabilities.map((c) => ({
            ...c,
            icon: getIcon(c.icon),
          }))}
        />
      </section>

      <section className="container mx-auto px-6 max-w-4xl mb-24 md:mb-32">
        <SectionTitle eyebrow="Getting started" title="Up and running in minutes." />
        <div className="space-y-4">
          {feature.steps.map((step, idx) => (
            <motion.div
              key={step.title}
              {...FADE_SECTION}
              transition={{ ...FADE_SECTION.transition, delay: idx * 0.07 }}
              className="glass-card flex items-start gap-6 px-7 py-6 md:px-9"
            >
              <span className="w-9 h-9 rounded-full border border-[#d4a853]/40 text-[#d4a853] flex items-center justify-center font-bold text-sm shrink-0">
                {idx + 1}
              </span>
              <div>
                <h3 className="text-white font-semibold tracking-tight mb-1.5">{step.title}</h3>
                <p className="text-body-secondary text-[14px] leading-relaxed">{step.text}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <div className="mb-24 md:mb-32">
        <SubpageFaq items={feature.faq} />
      </div>

      <section className="container mx-auto px-6 max-w-4xl mb-24 md:mb-32" aria-label="Related pages">
        <motion.div {...FADE_SECTION} className="flex flex-wrap items-center justify-center gap-3">
          {feature.related.map((r) => (
            <Link
              key={r.to}
              to={r.to}
              className="px-5 py-2.5 rounded-full border border-white/10 bg-white/[0.03] text-[13px] font-semibold text-gray-300 hover:text-white hover:border-white/25 transition-all"
            >
              {r.label} →
            </Link>
          ))}
        </motion.div>
      </section>

      <SubpageCta />
    </PageShell>
  );
}

interface UseCaseItem {
  slug: string;
  persona: string;
  icon: string;
  metaTitle: string;
  metaDescription: string;
  h1Top: string;
  h1Highlight: string;
  subtitle: string;
  definition: string;
  hero: string;
  pains: string[];
  plays: Array<{ command: string; result: string }>;
  benefits: Array<{ icon: string; title: string; text: string }>;
  faq: Array<{ q: string; a: string }>;
  related: Array<{ to: string; label: string }>;
}

export function UseCasesPage() {
  const cases = useCasesData as UseCaseItem[];
  return (
    <PageShell
      title="Arial AI for Gamers, Streamers, Creators and Developers"
      description="See how gamers, streamers, creators and developers use Arial AI: a sci-fi AI character that talks, remembers you and lives on your Windows desktop."
    >
      <PageHeader
        eyebrow={
          <>
            <Users className="w-3 h-3" /> Use Cases
          </>
        }
        title={
          <>
            One AI.
            <br className="hidden sm:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-white/40">
              Four kinds of legend.
            </span>
          </>
        }
        subtitle="Arial AI makes itself at home on any desk — a battlestation, a studio, a dev setup, or a broadcast set. Same character, same sci-fi world, your way."
      />

      <Breadcrumbs crumbs={[{ name: 'Home', path: '/' }, { name: 'Use Cases' }]} />

      <section className="container mx-auto px-6 max-w-5xl mb-24 md:mb-32">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {cases.map((item, idx) => {
            const Icon = getIcon(item.icon);
            return (
              <motion.div
                key={item.slug}
                {...FADE_SECTION}
                transition={{ ...FADE_SECTION.transition, delay: idx * 0.06 }}
              >
                <Link
                  to={`/use-cases/${item.slug}`}
                  className="glass-card block p-8 md:p-10 h-full group hover:border-white/20 transition-colors"
                >
                  <div className="w-11 h-11 rounded-xl bg-white/[0.05] border border-white/10 flex items-center justify-center mb-6">
                    <Icon className="w-5 h-5 text-[#d4a853]" />
                  </div>
                  <h2 className="text-white font-semibold tracking-tight text-xl md:text-2xl mb-3 group-hover:text-[#d4a853] transition-colors">
                    For {item.persona}
                  </h2>
                  <p className="text-body-secondary text-[14px] leading-relaxed mb-6">
                    {item.metaDescription}
                  </p>
                  <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-white/60 group-hover:text-white transition-colors">
                    See how it fits{' '}
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </section>

      <SubpageCta
        title="Whatever you do, do it from 2070."
        subtitle="Every use case runs on the same plan — nothing is locked to a higher tier."
      />
    </PageShell>
  );
}

export function UseCaseDetailPage() {
  const { slug } = useParams();
  const uc = (useCasesData as UseCaseItem[]).find((u) => u.slug === slug);
  if (!uc) return <Navigate to="/use-cases" replace />;

  const Icon = getIcon(uc.icon);

  return (
    <PageShell title={uc.metaTitle} description={uc.metaDescription}>
      <PageHeader
        eyebrow={
          <>
            <Icon className="w-3 h-3" /> Arial for {uc.persona}
          </>
        }
        title={
          <>
            {uc.h1Top}
            <br className="hidden sm:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-white/40">
              {' '}
              {uc.h1Highlight}
            </span>
          </>
        }
        subtitle={uc.subtitle}
      >
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row gap-4 justify-center mt-10"
        >
          <Link
            to="/download"
            className="btn-pill text-white font-bold"
            style={{ backgroundColor: '#ff6600', boxShadow: '0 10px 40px -10px rgba(255,102,0,0.5)' }}
          >
            Get to the Future <ArrowRight className="w-4 h-4" />
          </Link>
          <Link to="/download" className="btn-pill btn-pill-ghost">
            <Download className="w-4 h-4" /> Download for Windows
          </Link>
        </motion.div>
      </PageHeader>

      <Breadcrumbs
        crumbs={[
          { name: 'Home', path: '/' },
          { name: 'Use Cases', path: '/use-cases' },
          { name: uc.persona },
        ]}
      />

      <section className="container mx-auto px-6 max-w-3xl mb-20 md:mb-28">
        <DefinitionCallout>{uc.definition}</DefinitionCallout>
      </section>

      <section className="container mx-auto px-6 max-w-3xl mb-20 md:mb-28">
        <SectionTitle eyebrow="Sound familiar?" title="The problem." center={false} />
        <div className="space-y-3">
          {uc.pains.map((pain, idx) => (
            <motion.div
              key={pain}
              {...FADE_SECTION}
              transition={{ ...FADE_SECTION.transition, delay: idx * 0.06 }}
              className="flex items-start gap-4 glass-card px-6 py-5"
            >
              <X className="w-4 h-4 text-red-400/70 mt-1 shrink-0" />
              <p className="text-gray-300/90 text-[15px] leading-relaxed">{pain}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="container mx-auto px-6 max-w-5xl mb-20 md:mb-28">
        <motion.div {...FADE_SECTION}>
          <SmartImage
            src={uc.hero}
            alt={`Arial AI interface — AI desktop assistant for ${uc.persona.toLowerCase()}`}
            className="w-full rounded-3xl border border-white/10 shadow-[0_60px_160px_-60px_rgba(91,141,239,0.25)]"
            sizes="(min-width: 1024px) 1024px, 100vw"
          />
        </motion.div>
      </section>

      <section className="container mx-auto px-6 max-w-5xl mb-20 md:mb-28">
        <SectionTitle eyebrow="Just say it" title={`A few things ${uc.persona.toLowerCase()} ask it.`} />
        <div className="space-y-4">
          {uc.plays.map((play, idx) => (
            <motion.div
              key={play.command}
              {...FADE_SECTION}
              transition={{ ...FADE_SECTION.transition, delay: idx * 0.06 }}
              className="glass-card flex flex-col md:flex-row md:items-center gap-4 px-7 py-6 md:px-9"
            >
              <div className="md:flex-1">
                <p className="text-white font-semibold text-[15px] md:text-base tracking-tight font-mono">
                  {play.command}
                </p>
              </div>
              <div className="md:flex-1 md:border-l md:border-white/[0.08] md:pl-7">
                <p className="text-body-secondary text-[14px]">{play.result}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="container mx-auto px-6 max-w-6xl mb-20 md:mb-28">
        <SectionTitle eyebrow="Why it fits" title={`Why ${uc.persona.toLowerCase()} keep it on screen.`} />
        <FeatureGrid
          cols={4}
          items={uc.benefits.map((b) => ({
            ...b,
            icon: getIcon(b.icon),
          }))}
        />
      </section>

      <div className="mb-20 md:mb-28">
        <SubpageFaq items={uc.faq} />
      </div>

      <section className="container mx-auto px-6 max-w-4xl mb-20 md:mb-28" aria-label="Related pages">
        <motion.div {...FADE_SECTION} className="flex flex-wrap items-center justify-center gap-3">
          {uc.related.map((r) => (
            <Link
              key={r.to}
              to={r.to}
              className="px-5 py-2.5 rounded-full border border-white/10 bg-white/[0.03] text-[13px] font-semibold text-gray-300 hover:text-white hover:border-white/25 transition-all"
            >
              {r.label} →
            </Link>
          ))}
        </motion.div>
      </section>

      <SubpageCta
        title={`The ${uc.persona.toLowerCase()} upgrade your setup is missing.`}
        subtitle="Five-minute setup. A desktop that talks back."
      />
    </PageShell>
  );
}

interface CompareItem {
  slug: string;
  updatedISO?: string;
  competitor: string;
  hubLabel?: string;
  hubEyebrow?: string;
  crumbLabel?: string;
  metaTitle: string;
  metaDescription: string;
  h1Top: string;
  h1Highlight: string;
  subtitle: string;
  definition: string;
  intro: string[];
  sections?: Array<{ heading: string; paragraphs?: string[]; list?: string[] }>;
  tableTitle?: string;
  rows: Array<{ feature: string; us: boolean | string; them: boolean | string }>;
  chooseUs: string[];
  chooseThem: string[];
  alternatives?: Array<{ name: string; text: string }>;
  verdict: string;
  faq: Array<{ q: string; a: string }>;
  related: Array<{ to: string; label: string }>;
}

const COMPARE_BLOG_LINKS = [
  {
    to: '/blog/best-ai-companion-for-pc',
    title: 'Best AI Companion for PC',
    text: 'Most companion apps are made for phones. What actually runs on a Windows PC, and who each one is for.',
  },
  {
    to: '/blog/ai-voice-assistant-for-windows-11',
    title: 'AI Voice Assistants for Windows 11',
    text: 'Copilot Voice, Voice access, ChatGPT and Arial AI: what each one is really good at.',
  },
  {
    to: '/blog/arial-ai-vs-chatgpt-difference',
    title: 'Arial AI vs ChatGPT',
    text: 'A character that lives on your PC vs a chat assistant for work — and why they are different products.',
  },
  {
    to: '/blog/arial-ai-vs-openclaw-which-ai-agent-is-right-for-you',
    title: 'Arial AI vs OpenClaw',
    text: 'A cinematic character experience vs an open-source tool for technical users — which fits you.',
  },
  {
    to: '/blog/best-ai-desktop-assistants-2026',
    title: 'Best AI Desktop Assistants in 2026',
    text: 'The full field: Arial, Copilot, ChatGPT, Claude, Open Interpreter, and more — and what each one is for.',
  },
];

export function ComparePage() {
  const items = compareData as CompareItem[];
  return (
    <PageShell
      title="Compare Arial AI: Copilot, Cortana, Replika, Tolan & More"
      description="Honest comparisons of Arial AI with Copilot, Cortana, ChatGPT, Replika, Tolan and Character.AI: what each does well, and which one fits your PC."
    >
      <PageHeader
        eyebrow={
          <>
            <Scale className="w-3 h-3" /> Comparisons
          </>
        }
        title={
          <>
            They make tools.
            <br className="hidden sm:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-white/40">
              We make an experience.
            </span>
          </>
        }
        subtitle="Fair, factual breakdowns of Arial AI against the assistants you already know — including where they are the better choice."
      />

      <Breadcrumbs crumbs={[{ name: 'Home', path: '/' }, { name: 'Compare' }]} />

      <section className="container mx-auto px-6 max-w-5xl mb-16 md:mb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {items.map((item, idx) => (
            <motion.div
              key={item.slug}
              {...FADE_SECTION}
              transition={{ ...FADE_SECTION.transition, delay: idx * 0.06 }}
            >
              <Link
                to={`/compare/${item.slug}`}
                className="glass-card block p-8 md:p-10 h-full group hover:border-white/20 transition-colors"
              >
                <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-[#d4a853] mb-4">
                  {item.hubEyebrow || 'Head to head'}
                </p>
                <h2 className="text-white font-semibold tracking-tight text-xl md:text-2xl mb-3 group-hover:text-[#d4a853] transition-colors">
                  {item.hubLabel || `Arial AI vs ${item.competitor}`}
                </h2>
                <p className="text-body-secondary text-[14px] leading-relaxed mb-6">{item.subtitle}</p>
                <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-white/60 group-hover:text-white transition-colors">
                  Read the comparison{' '}
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="container mx-auto px-6 max-w-5xl mb-24 md:mb-32" aria-label="More comparisons on the blog">
        <motion.h2
          {...FADE_SECTION}
          className="headline-section text-2xl md:text-3xl mb-8 flex items-center gap-3"
        >
          <BookOpen className="w-5 h-5 text-[#d4a853]" /> More on the blog
        </motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {COMPARE_BLOG_LINKS.map((post, idx) => (
            <motion.div
              key={post.to}
              {...FADE_SECTION}
              transition={{ ...FADE_SECTION.transition, delay: idx * 0.06 }}
            >
              <Link
                to={post.to}
                className="glass-card block p-7 h-full group hover:border-white/20 transition-colors"
              >
                <h3 className="text-white font-semibold tracking-tight text-base mb-2.5 group-hover:text-[#d4a853] transition-colors">
                  {post.title}
                </h3>
                <p className="text-body-secondary text-[13px] leading-relaxed mb-4">{post.text}</p>
                <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-white/60 group-hover:text-white transition-colors">
                  Read <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      <SubpageCta
        title="Done comparing? Start living in it."
        subtitle="Five-minute setup. You'll feel the difference the first time it says your name."
      />
    </PageShell>
  );
}

export function CompareDetailPage() {
  const { slug } = useParams();
  const c = (compareData as CompareItem[]).find((x) => x.slug === slug);
  if (!c) return <Navigate to="/compare" replace />;

  const updatedText = c.updatedISO
    ? new Date(`${c.updatedISO}T00:00:00Z`).toLocaleDateString('en-US', {
        month: 'long',
        year: 'numeric',
        timeZone: 'UTC',
      })
    : '';

  return (
    <PageShell title={c.metaTitle} description={c.metaDescription}>
      <PageHeader
        eyebrow={
          <>
            <Scale className="w-3 h-3" /> Comparison
          </>
        }
        title={
          <>
            {c.h1Top}
            <br className="hidden sm:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-white/40">
              {' '}
              {c.h1Highlight}
            </span>
          </>
        }
        subtitle={c.subtitle}
      />

      <Breadcrumbs
        crumbs={[
          { name: 'Home', path: '/' },
          { name: 'Compare', path: '/compare' },
          { name: c.crumbLabel || `vs ${c.competitor}` },
        ]}
      />

      <section className="container mx-auto px-6 max-w-3xl mb-16 md:mb-20">
        <DefinitionCallout>{c.definition}</DefinitionCallout>
      </section>

      <section className="container mx-auto px-6 max-w-3xl mb-20 md:mb-28">
        {c.intro.map((p) => (
          <motion.p
            key={p.slice(0, 24)}
            {...FADE_SECTION}
            className="text-gray-300/90 text-[15px] md:text-base leading-[1.85] mb-5"
          >
            {p}
          </motion.p>
        ))}
      </section>

      {c.sections?.map((sec) => (
        <section key={sec.heading} className="container mx-auto px-6 max-w-3xl mb-16 md:mb-20">
          <motion.h2 {...FADE_SECTION} className="headline-section text-2xl md:text-3xl text-balance mb-6">
            {sec.heading}
          </motion.h2>
          {sec.paragraphs?.map((p) => (
            <motion.p
              key={p}
              {...FADE_SECTION}
              className="text-gray-300/90 text-[15px] md:text-base leading-[1.85] mb-5"
            >
              {p}
            </motion.p>
          ))}
          {sec.list && sec.list.length > 0 && (
            <motion.ul
              {...FADE_SECTION}
              className="list-disc pl-5 space-y-2.5 text-gray-300/90 text-[15px] md:text-base leading-relaxed marker:text-[#d4a853]/60"
            >
              {sec.list.map((li) => (
                <li key={li} className="pl-1">
                  {li}
                </li>
              ))}
            </motion.ul>
          )}
        </section>
      ))}

      <section className="container mx-auto px-6 max-w-4xl mb-20 md:mb-28">
        <SectionTitle
          eyebrow="Side by side"
          title={c.tableTitle || `Arial AI vs ${c.competitor}, feature by feature.`}
        />
        <CompareTable competitor={c.competitor} rows={c.rows} />
      </section>

      <section className="container mx-auto px-6 max-w-5xl mb-20 md:mb-28">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <motion.div {...FADE_SECTION} className="glass-card p-8">
            <h3 className="text-white font-semibold tracking-tight text-lg mb-5">Choose Arial AI if…</h3>
            <ul className="space-y-3.5">
              {c.chooseUs.map((item) => (
                <li key={item} className="flex items-start gap-3 text-[14px] text-gray-300/90 leading-relaxed">
                  <Check className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" /> {item}
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            {...FADE_SECTION}
            transition={{ ...FADE_SECTION.transition, delay: 0.08 }}
            className="glass-card p-8"
          >
            <h3 className="text-white font-semibold tracking-tight text-lg mb-5">
              Stick with {c.competitor} if…
            </h3>
            <ul className="space-y-3.5">
              {c.chooseThem.map((item) => (
                <li key={item} className="flex items-start gap-3 text-[14px] text-gray-300/90 leading-relaxed">
                  <X className="w-4 h-4 text-gray-500 mt-0.5 shrink-0" /> {item}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </section>

      {c.alternatives && c.alternatives.length > 0 && (
        <section className="container mx-auto px-6 max-w-3xl mb-20 md:mb-28">
          <SectionTitle eyebrow="The full field" title="Other alternatives worth knowing." center={false} />
          <div className="space-y-3">
            {c.alternatives.map((alt, idx) => (
              <motion.div
                key={alt.name}
                {...FADE_SECTION}
                transition={{ ...FADE_SECTION.transition, delay: idx * 0.05 }}
                className="glass-card px-6 py-5 md:px-8"
              >
                <h3 className="text-white font-semibold tracking-tight text-[15px] mb-1.5">{alt.name}</h3>
                <p className="text-body-secondary text-[14px] leading-relaxed">{alt.text}</p>
              </motion.div>
            ))}
          </div>
        </section>
      )}

      <section className="container mx-auto px-6 max-w-3xl mb-20 md:mb-28">
        <SectionTitle eyebrow="Verdict" title="The honest bottom line." center={false} />
        <motion.p {...FADE_SECTION} className="text-white/90 text-base md:text-lg leading-[1.85] font-medium">
          {c.verdict}
        </motion.p>
        <motion.div {...FADE_SECTION} className="mt-10">
          <SubpageCtaButtons downloadFirst />
        </motion.div>
      </section>

      <div className="mb-20 md:mb-28">
        <SubpageFaq items={c.faq} />
      </div>

      <section className="container mx-auto px-6 max-w-4xl mb-20 md:mb-28" aria-label="Related pages">
        <motion.div {...FADE_SECTION} className="flex flex-wrap items-center justify-center gap-3">
          {c.related.map((r) => (
            <Link
              key={r.to}
              to={r.to}
              className="px-5 py-2.5 rounded-full border border-white/10 bg-white/[0.03] text-[13px] font-semibold text-gray-300 hover:text-white hover:border-white/25 transition-all"
            >
              {r.label} →
            </Link>
          ))}
        </motion.div>
      </section>

      <section className="container mx-auto px-6 max-w-3xl mb-16 md:mb-20">
        <p className="text-gray-500 text-[12px] leading-relaxed text-center">
          {c.competitor} and other product names on this page belong to their owners. Arial AI is an independent product, not affiliated with or endorsed by them.
          {updatedText ? ` Details were checked in ${updatedText}. Products change, so confirm on the official site.` : ''}
        </p>
      </section>

      <SubpageCta
        title="Tools work for you. Arial lives with you."
        subtitle="Feel the difference yourself. Five-minute setup."
        downloadFirst
      />
    </PageShell>
  );
}

const ANIME_FEATURES = [
  {
    icon: Tv,
    title: 'A presence, not a program',
    text: 'Arial lives on your desktop — it greets you, reacts, and waits in a beautiful idle state. The screen finally feels inhabited.',
  },
  {
    icon: Mic,
    title: 'It talks back',
    text: 'Real voice conversations, not canned animations. It remembers you, has its own personality, and answers in its own voice. Your companion has an actual brain.',
  },
  {
    icon: Zap,
    title: 'It helps out, too',
    text: 'Unlike desktop pets that just sit there, Arial can open an app, play your music or look something up when you ask — small things, by voice.',
  },
  {
    icon: MonitorPlay,
    title: 'Built to be on camera',
    text: 'VTubers and streamers keep Arial on the visible monitor — a living AI on screen is instant clip material.',
  },
  {
    icon: Palette,
    title: 'Fits the aesthetic',
    text: 'Cinematic, glowing, animated. Next to an anime battle-station with RGB and figures, Arial looks like it was always meant to be there.',
  },
  {
    icon: Heart,
    title: 'Yours, your way',
    text: 'Your character, your name for it, your memories together — saved on your PC. You decide whether it can look through your camera or notice your screen.',
  },
];

const ANIME_FAQS = [
  {
    q: 'Is there an anime AI desktop assistant that actually works?',
    a: 'Most "anime desktop assistant" results are wallpapers or desktop pets with no real AI. Arial AI takes the opposite approach: a companion with a real brain — voice conversations, a memory of you, a personality you choose, and everyday help on your PC — wrapped in a cinematic animated interface that fits anime and sci-fi setups beautifully.',
  },
  {
    q: 'Is Arial AI a waifu / anime character app?',
    a: "No — and that's deliberate. Arial's identity is a cinematic sci-fi intelligence (think sci-fi AI, not a chibi mascot). If you want a desktop companion with an actual brain that lives on an anime-styled battle-station, it fits perfectly; if you only want an animated character overlay, a desktop pet app is the better pick.",
  },
  {
    q: 'Can VTubers use Arial AI on stream?',
    a: "Yes — it's one of the most popular setups. Arial runs as a visible, talking AI on screen that you can chat with live, and it can switch your music or open a game by voice — giving streams a second character without extra software gymnastics.",
  },
  {
    q: "What's the difference between an AI desktop pet and Arial AI?",
    a: "Desktop pets are decoration — they animate, but they can't talk or remember anything. Arial AI is a companion with a real presence: it talks, listens, remembers you, and can help with everyday things on your PC when you ask.",
  },
];

export function AnimeAiPage() {
  return (
    <PageShell
      title="AI Desktop Companion for Anime Fans on PC (Talks, Remembers)"
      description="Looking for an anime AI desktop companion for your PC? Arial AI is a talking AI character for Windows that remembers you. Not a wallpaper, not a desktop pet."
    >
      <PageHeader
        eyebrow={
          <>
            <Sparkles className="w-3 h-3" /> AI Desktop Companion
          </>
        }
        title={
          <>
            Your setup is anime.
            <br className="hidden sm:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-white/40">
              Your desktop is still boring.
            </span>
          </>
        }
        subtitle="RGB, figures, posters, a four-monitor battle-station — and Windows just sits there, dead. Arial AI puts a living, talking companion on your screen — one that knows your name."
      >
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row gap-4 justify-center mt-10"
        >
          <Link
            to="/download"
            className="btn-pill text-white font-bold"
            style={{ backgroundColor: '#ff6600', boxShadow: '0 10px 40px -10px rgba(255,102,0,0.5)' }}
          >
            Get to the Future <ArrowRight className="w-4 h-4" />
          </Link>
          <Link to="/download" className="btn-pill btn-pill-ghost">
            <Download className="w-4 h-4" /> Download for Windows
          </Link>
        </motion.div>
      </PageHeader>

      <Breadcrumbs crumbs={[{ name: 'Home', path: '/' }, { name: 'Anime AI Desktop Assistant' }]} />

      <section className="container mx-auto px-6 max-w-3xl mb-20 md:mb-28">
        <DefinitionCallout>
          Arial AI is the AI desktop companion anime fans actually keep: a cinematic, voice-driven AI character that lives on your Windows PC. It talks, reacts, remembers you, and can help with everyday things on your PC. Not a wallpaper, not a desktop pet: a companion with a working brain.
        </DefinitionCallout>
      </section>

      <section className="container mx-auto px-6 max-w-3xl mb-20 md:mb-28">
        <SectionTitle eyebrow="Real talk" title="Most 'anime AI assistants' are stickers." center={false} />
        <motion.div
          {...FADE_SECTION}
          className="space-y-5 text-gray-300/90 text-[15px] md:text-base leading-[1.85]"
        >
          <p>
            Search this category and you&apos;ll find two things: animated desktop pets that loop the same idle animation forever, and &quot;AI&quot; wallpapers with zero intelligence behind the art. Cute for a day. Forgotten by the weekend.
          </p>
          <p>
            Arial comes from the other direction. The intelligence is real — voice conversations, a memory of you, a personality you choose — and the presentation is cinematic sci-fi rather than a chibi mascot. If your dream companion is closer to a ship AI from your favorite series than a bouncing sticker, this is the one that exists today.
          </p>
        </motion.div>
      </section>

      <section className="container mx-auto px-6 max-w-5xl mb-20 md:mb-28">
        <motion.div {...FADE_SECTION}>
          <SmartImage
            src="/arial-interface-real.jpg"
            alt="Arial AI desktop companion interface with its AI character, on a Windows PC"
            className="w-full rounded-3xl border border-white/10 shadow-[0_60px_160px_-60px_rgba(91,141,239,0.25)]"
            sizes="(min-width: 1024px) 1024px, 100vw"
          />
        </motion.div>
      </section>

      <section className="container mx-auto px-6 max-w-6xl mb-20 md:mb-28">
        <SectionTitle eyebrow="Companion energy" title="What a real desktop companion does." />
        <FeatureGrid items={ANIME_FEATURES} />
      </section>

      <section className="container mx-auto px-6 max-w-4xl mb-20 md:mb-28">
        <SectionTitle eyebrow="Decoration vs presence" title="AI desktop pet vs Arial AI." />
        <CompareTable
          usLabel="Arial AI"
          competitor="Desktop pets"
          rows={[
            { feature: 'Animated presence on screen', us: true, them: true },
            { feature: 'Real conversations (voice)', us: true, them: false },
            { feature: 'Remembers you', us: true, them: false },
            { feature: 'Helps with everyday things on your PC', us: true, them: false },
            { feature: 'Useful on stream / on camera', us: true, them: 'Decorative' },
            { feature: 'Actual AI brain', us: true, them: false },
          ]}
        />
      </section>

      <div className="mb-20 md:mb-28">
        <SubpageFaq items={ANIME_FAQS} />
      </div>

      <section className="container mx-auto px-6 max-w-4xl mb-20 md:mb-28" aria-label="Related pages">
        <motion.div {...FADE_SECTION} className="flex flex-wrap items-center justify-center gap-3">
          {[
            { to: '/use-cases/streamers', label: 'For Streamers & VTubers' },
            { to: '/ai-character-for-pc', label: 'The Arial Experience' },
            { to: '/blog/sci-fi-desktop-customization', label: 'Sci-Fi Desktop Customization' },
          ].map((r) => (
            <Link
              key={r.to}
              to={r.to}
              className="px-5 py-2.5 rounded-full border border-white/10 bg-white/[0.03] text-[13px] font-semibold text-gray-300 hover:text-white hover:border-white/25 transition-all"
            >
              {r.label} →
            </Link>
          ))}
        </motion.div>
      </section>

      <SubpageCta
        title="Stop decorating. Start inhabiting."
        subtitle="A companion that talks, remembers, and makes your setup the main character."
        primaryLabel="Get to the Future"
      />
    </PageShell>
  );
}

const URDU_COMMANDS = [
  {
    icon: FolderCog,
    command: '"Arial, main aa gaya."',
    result: 'Aapka naam le kar apni awaaz mein jawab deta hai — jaise koi aapka intezar kar raha tha.',
  },
  {
    icon: Globe2,
    command: '"YouTube kholo aur lofi music chalao"',
    result: 'Browser khulta hai, search hoti hai, music chal jata hai. Haath keyboard pe nahi.',
  },
  {
    icon: Gauge,
    command: '"Mera PC slow kyun hai?"',
    result: 'AI system check karke bolta hai kaunsa app RAM kha raha hai.',
  },
  {
    icon: MessageSquare,
    command: '"WhatsApp pe Ali ko bolo main aa raha hoon"',
    result: 'Message hands-free send. Aap apna kaam karte raho.',
  },
];

const URDU_STEPS = [
  {
    title: 'Download karo',
    text: 'Windows 10 ya 11 (64-bit) ke liye installer download karo. Download free hai. Size taqreeban 430MB hai, aam laptop par aaram se chalta hai.',
  },
  {
    title: 'Install karo (2 minute)',
    text: 'Setup file chalao, install hone do. Koi Python, koi coding, koi technical setup nahi — sab ready-made hai.',
  },
  {
    title: 'Lifetime lo',
    text: 'Arial AI Lifetime ek dafa ki payment hai: Free (Pakistan mein Free). Is ke saath Arial Remote ka pehla mahina muft milta hai, yani AI hamare server par chalta hai aur koi API key nahi lagani parti. Us ke baad apni API keys lagao, ya Arial Remote mahana rakho (Basic Free · Power Free). Access aapki email par activate hota hai. Pakistan ke liye JazzCash aur bank transfer bhi available hai.',
  },
  {
    title: 'Baat shuru karo',
    text: 'Mic on karo aur bas bolo — "Hello Arial". Wo apni awaaz mein jawab dega. Bas — aapka PC ab sunta bhi hai, bolta bhi hai.',
  },
];

const URDU_FAQS = [
  {
    q: 'Arial AI kya hai?',
    a: 'Arial AI ek AI character hai jo aapke Windows PC ke andar rehta hai. Wo aapse apni awaaz mein baat karta hai, aapko yaad rakhta hai, aur aapka desktop film jaisa sci-fi interface bana deta hai. Chhote rozmarra kaam bhi bol ke ho jate hain, jaise app kholna ya gaana lagana. Ye ek experience hai, office ya business automation ka tool nahi.',
  },
  {
    q: 'Kya Arial AI free hai?',
    a: 'Download free hai. Use karne ke liye Lifetime lena hota hai: Free ek dafa (Pakistan mein Free), aur is ke saath Arial Remote ka pehla mahina muft milta hai. "Crack" ya "mod" wali files hamari nahi hain, un se door raho. Asli download sirf arialai.com/download par hai.',
  },
  {
    q: 'Kya Arial AI mobile ya Android par chalta hai?',
    a: 'Nahi. Arial AI Windows 10 aur 11 ke PC ya laptop ki app hai. Android app, APK ya iPhone app nahi hai, aur koi website "Arial AI APK" de rahi ho to wo hamari nahi hai. PC par Arial AI chalne ke baad aap Arial Remote se apne phone se usay call kar sakte ho.',
  },
  {
    q: 'AI assistant kaise download kare PC ke liye?',
    a: 'Arial AI ki download page se Windows installer free download karo (Windows 10/11, 64-bit, taqreeban 430MB). Install karo, apne Google account se sign in karo aur Lifetime lo: access usi email par activate ho jata hai. Pehle mahine koi API key nahi lagani parti. Poora process 5 minute ka hai aur kisi coding ki zaroorat nahi.',
  },
  {
    q: 'PC ko awaz se control karne wala AI kaunsa hai?',
    a: 'Arial AI. Yeh aapse baat karta hai aur chhote kaam bol ke kar deta hai — app kholna, gaana ya YouTube lagana, kuch dhoondna, WhatsApp message bhejna. Lekin asal maza ye hai ke yeh ek character hai jo aapko yaad rakhta hai aur aapke PC mein zinda lagta hai. Bulk ya business automation ke liye ye nahi bana. Yeh Roman Urdu/Hindi mix English samajhta hai.',
  },
  {
    q: 'Computer ke liye best AI kaunsa hai 2026 mein?',
    a: 'Kaam ke liye — likhna, research, office ka kaam — ChatGPT ya Claude behtar hain. Lekin agar aap chahte ho ke aapke PC mein ek character ho jo aapse baat kare, aapko yaad rakhe, aur sci-fi film jaisa cinematic interface ho, to Arial AI isi ke liye bana hai. Lifetime Free ek dafa hai, aur pehle mahine AI hamare server par chalta hai, apni API key ka jhanjhat nahi.',
  },
  {
    q: 'Kya yeh locally chalta hai? Data safe hai?',
    a: 'Nahi, AI cloud par chalta hai, is liye internet zaroori hai. Aapki files PC par hi rehti hain — upload nahi hoti, jab tak aap khud koi file parhne ko na kaho. Jo aap bolte ya likhte ho wo AI tak jata hai taake jawab mil sake (mahana plan par hamare server se, Lifetime par seedha aapke apne AI provider ko). Awareness aur camera default ON hain — jab wo dekhte hain to screen ki tasveer ya camera ki photo AI ko jati hai; dono Settings se band ho sakte hain. Hum awaaz record nahi karte, aur na aapka data bechte hain.',
  },
  {
    q: 'Kya Pakistan/India se payment ho sakti hai?',
    a: 'Lifetime ke liye haan: international cards ke ilawa Pakistan ke liye JazzCash aur bank transfer available hai, aur crypto (Binance) bhi. Arial Remote ka mahana plan sirf card se hai; card na ho to youtube.com/@TezBuilds/community par email karo. Support Urdu mein bhi milti hai.',
  },
  {
    q: 'Kya Urdu ya Hindi voice support hai?',
    a: 'Haan — aap English mein baat karo ya Roman Urdu/Hindi mix mein, Arial dono samajhta hai aur usi andaaz mein jawab de sakta hai.',
  },
];

export function UrduHindiPage() {
  return (
    <PageShell
      title="Arial AI Kya Hai? Download, Qeemat aur Setup (Urdu/Hindi)"
      description="Arial AI aapke Windows PC ka AI character hai: baat karta hai, aapko yaad rakhta hai. Download free, Lifetime Free ek dafa. Sirf PC par, Android app nahi."
    >
      <PageHeader
        eyebrow={
          <>
            <Sparkles className="w-3 h-3" /> Urdu / Hindi
          </>
        }
        title={
          <>
            Apne PC se
            <br className="hidden sm:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-white/40">
              baat karo.
            </span>
          </>
        }
        subtitle="Arial AI — ek AI character jo aapke PC ke andar rehta hai. Aapse baat karta hai, aapko yaad rakhta hai, aur cinematic sci-fi interface mein zinda lagta hai. Chhote kaam bhi bol ke karwa lo. Pakistan mein bana, duniya bhar mein use hota hai."
      >
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row gap-4 justify-center mt-10"
        >
          <Link
            to="/download"
            className="btn-pill text-white font-bold"
            style={{ backgroundColor: '#ff6600', boxShadow: '0 10px 40px -10px rgba(255,102,0,0.5)' }}
          >
            <Download className="w-4 h-4" /> Free Download Karo
          </Link>
          <Link to="/download" className="btn-pill btn-pill-ghost">
            Pricing Dekho <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </PageHeader>

      <Breadcrumbs crumbs={[{ name: 'Home', path: '/' }, { name: 'Urdu / Hindi' }]} />

      <section className="container mx-auto px-6 max-w-3xl mb-20 md:mb-28">
        <SectionTitle eyebrow="Seedha jawab" title="Arial AI kya hai?" />
        <DefinitionCallout>
          Arial AI ek AI character hai jo aapke Windows PC ke andar rehta hai — aapse apni awaaz mein baat karta hai, aapko yaad rakhta hai, aur aapka desktop film jaisa sci-fi interface bana deta hai. Chhote rozmarra kaam bhi bol ke ho jate hain — app kholna, gaana lagana, kuch dhoondna. Yeh ek experience hai, business automation ka tool nahi.
        </DefinitionCallout>
      </section>

      <section className="container mx-auto px-6 max-w-5xl mb-20 md:mb-28">
        <SectionTitle eyebrow="Bol ke dekho" title="Aise commands, aise results." />
        <div className="space-y-4">
          {URDU_COMMANDS.map((cmd, idx) => {
            const Icon = cmd.icon;
            return (
              <motion.div
                key={cmd.command}
                {...FADE_SECTION}
                transition={{ ...FADE_SECTION.transition, delay: idx * 0.06 }}
                className="glass-card flex flex-col md:flex-row md:items-center gap-4 px-7 py-6 md:px-9"
              >
                <div className="w-10 h-10 rounded-xl bg-white/[0.05] border border-white/10 flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5 text-[#d4a853]" />
                </div>
                <div className="md:flex-1">
                  <p className="text-white font-semibold text-[15px] md:text-base tracking-tight font-mono">
                    {cmd.command}
                  </p>
                </div>
                <div className="md:flex-1 md:border-l md:border-white/[0.08] md:pl-7">
                  <p className="text-body-secondary text-[14px]">{cmd.result}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      <section className="container mx-auto px-6 max-w-5xl mb-20 md:mb-28">
        <motion.div {...FADE_SECTION}>
          <SmartImage
            src="/arial-interface-real.jpg"
            alt="Arial AI — PC awaz se control karne wala AI ka sci-fi interface"
            className="w-full rounded-3xl border border-white/10 shadow-[0_60px_160px_-60px_rgba(91,141,239,0.25)]"
            sizes="(min-width: 1024px) 1024px, 100vw"
          />
        </motion.div>
      </section>

      <section className="container mx-auto px-6 max-w-4xl mb-20 md:mb-28">
        <SectionTitle
          eyebrow="Step by step"
          title="AI assistant kaise download kare."
          subtitle="Poora process 5 minute ka hai — koi coding nahi, koi mushkil setup nahi."
        />
        <div className="space-y-4">
          {URDU_STEPS.map((step, idx) => (
            <motion.div
              key={step.title}
              {...FADE_SECTION}
              transition={{ ...FADE_SECTION.transition, delay: idx * 0.06 }}
              className="glass-card flex items-start gap-6 px-7 py-6 md:px-9"
            >
              <span className="w-9 h-9 rounded-full border border-[#d4a853]/40 text-[#d4a853] flex items-center justify-center font-bold text-sm shrink-0">
                {idx + 1}
              </span>
              <div>
                <h3 className="text-white font-semibold tracking-tight mb-1.5">{step.title}</h3>
                <p className="text-body-secondary text-[14px] leading-relaxed">{step.text}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="container mx-auto px-6 max-w-5xl mb-20 md:mb-28">
        <motion.div
          {...FADE_SECTION}
          className="glass-card grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-white/[0.06] overflow-hidden"
        >
          <div className="px-6 py-8 text-center">
            <Shield className="w-5 h-5 text-[#d4a853] mx-auto mb-3" />
            <div className="text-white font-semibold text-[14px] mb-1">Files aapke PC pe</div>
            <div className="text-body-secondary text-[12px]">
              Files upload nahi hoti — camera aur Awareness aap ke haath mein.
            </div>
          </div>
          <div className="px-6 py-8 text-center">
            <CreditCard className="w-5 h-5 text-[#d4a853] mx-auto mb-3" />
            <div className="text-white font-semibold text-[14px] mb-1">Ek dafa ki payment</div>
            <div className="text-body-secondary text-[12px]">
              Lifetime Free (Free). Card, JazzCash ya bank transfer.
            </div>
          </div>
          <div className="px-6 py-8 text-center">
            <Mic className="w-5 h-5 text-[#d4a853] mx-auto mb-3" />
            <div className="text-white font-semibold text-[14px] mb-1">Urdu support (WhatsApp)</div>
            <div className="text-body-secondary text-[12px]">
              Founder Pakistani hai — support Urdu mein bhi milti hai.
            </div>
          </div>
        </motion.div>
      </section>

      <div className="mb-20 md:mb-28">
        <SubpageFaq items={URDU_FAQS} title="Aksar pouchay janay walay sawal" eyebrow="Sawal-Jawab" />
      </div>

      <section className="container mx-auto px-6 max-w-4xl mb-20 md:mb-28" aria-label="Related pages">
        <motion.div {...FADE_SECTION} className="flex flex-wrap items-center justify-center gap-3">
          {[
            { to: '/blog/ai-se-baat-kaise-kare', label: 'AI se baat kaise kare' },
            { to: '/blog/ai-se-baat-kaise-kare-hindi', label: 'AI से बात कैसे करें (हिंदी)' },
            { to: '/ai-character-for-pc', label: 'AI Character for PC' },
            { to: '/features/voice-control', label: 'Voice Control' },
            { to: '/download', label: 'Download' },
          ].map((r) => (
            <Link
              key={r.to}
              to={r.to}
              className="px-5 py-2.5 rounded-full border border-white/10 bg-white/[0.03] text-[13px] font-semibold text-gray-300 hover:text-white hover:border-white/25 transition-all"
            >
              {r.label} →
            </Link>
          ))}
        </motion.div>
      </section>

      <SubpageCta
        title="2070 mein jeena shuru karo."
        subtitle="5 minute setup — aur aapka PC bolne lagta hai."
        primaryLabel="Arial AI Lo"
      />
    </PageShell>
  );
}

export function NotFoundPage() {
  return (
    <PageShell
      title="Page Not Found — Arial AI"
      description="That page doesn't exist. Head back to the Arial AI homepage, blog, or download page."
    >
      <div className="container mx-auto px-6 max-w-2xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="tag-subtle inline-flex">
            <Compass className="w-3 h-3" /> Error 404
          </span>
          <h1 className="headline-hero text-5xl md:text-7xl mt-8 mb-6">
            Lost in
            <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-white/40">
              {' '}
              deep space.
            </span>
          </h1>
          <p className="text-body-secondary text-base md:text-lg max-w-md mx-auto mb-12">
            This sector of the site doesn&apos;t exist — the page may have moved or never launched.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/" className="btn-pill btn-pill-primary">
              <Home className="w-4 h-4" /> Back to base
            </Link>
            <Link to="/blog" className="btn-pill btn-pill-ghost">
              <BookOpen className="w-4 h-4" /> Read the blog
            </Link>
            <Link to="/download" className="btn-pill btn-pill-ghost">
              <Download className="w-4 h-4" /> Download
            </Link>
          </div>
        </motion.div>
      </div>
    </PageShell>
  );
}

const CLOUD_FLOW_TRANSITION = (delay = 0) => ({
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.5, delay, ease: [0.16, 1, 0.3, 1] as const },
});

function CloudOptionRow({ children, accent = false }: { children: React.ReactNode; accent?: boolean }) {
  return (
    <li className="flex items-start gap-2.5">
      <Check className={`mt-[3px] w-4 h-4 shrink-0 stroke-[3px] ${accent ? 'text-blue-400' : 'text-gray-500'}`} />
      <span className={`text-[14px] font-medium leading-snug ${accent ? 'text-blue-300' : 'text-gray-300'}`}>
        {children}
      </span>
    </li>
  );
}

function EngineOptionCard({
  icon: Icon,
  title,
  lead,
  children,
  rows,
  delay = 0,
}: {
  icon: LucideIcon;
  title: string;
  lead: string;
  children?: React.ReactNode;
  rows: React.ReactNode;
  delay?: number;
}) {
  return (
    <motion.div
      {...CLOUD_FLOW_TRANSITION(delay)}
      className="rounded-3xl border border-white/[0.14] bg-[#151518] p-5 sm:p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
    >
      <div className="flex items-center gap-3.5">
        <div className="w-11 h-11 rounded-2xl bg-white/[0.06] border border-white/10 flex items-center justify-center shrink-0">
          <Icon className="w-5 h-5 text-white" />
        </div>
        <div className="min-w-0">
          <h3 className="text-[17px] font-bold text-white tracking-tight leading-tight">{title}</h3>
          <p className="mt-0.5 text-[14px] font-medium text-gray-400 leading-snug">{lead}</p>
        </div>
      </div>
      {children && <p className="mt-4 text-[14px] text-gray-400 leading-relaxed">{children}</p>}
      <ul className="mt-4 pt-4 border-t border-white/[0.08] space-y-2">{rows}</ul>
    </motion.div>
  );
}

export function CloudHowItWorksSection() {
  const steps = [
    { n: 1, title: 'Get Lifetime', text: 'Pay 100% Free. The app is yours.' },
    { n: 2, title: 'First month on Arial Remote', text: 'Free. Nothing to set up.' },
    {
      n: 3,
      title: 'Then you choose',
      text: 'Keep Arial Remote monthly, or switch to your own key. Change anytime in Settings.',
    },
  ];

  return (
    <section aria-labelledby="how-it-works" className="mx-auto w-full max-w-[1180px] px-4 sm:px-6 pt-8 md:pt-12">
      <motion.div {...CLOUD_FLOW_TRANSITION()} className="text-center max-w-2xl mx-auto">
        <p className="text-[12px] font-bold uppercase tracking-[0.25em] text-gray-400">How it works</p>
        <h2
          id="how-it-works"
          className="mt-3 text-3xl sm:text-4xl md:text-5xl font-black tracking-tighter text-white [text-wrap:balance]"
        >
          One app. Two ways to power it.
        </h2>
        <p className="mt-4 text-[15px] sm:text-base text-gray-400 font-medium leading-relaxed [text-wrap:balance]">
          The app is what you own. The AI engine is what lets your character think and talk. You choose who runs it.
        </p>
      </motion.div>

      <div className="mt-10 md:mt-14 grid grid-cols-1 lg:grid-cols-[minmax(0,1.15fr)_150px_minmax(0,1fr)] items-center gap-6 lg:gap-0">
        <motion.div {...CLOUD_FLOW_TRANSITION(0.05)} className="flex flex-col items-center">
          <div className="w-full max-w-[560px] lg:[transform:perspective(1600px)_rotateY(7deg)] lg:origin-left">
            <div className="rounded-[18px] border border-white/[0.14] bg-[#0d0d10] p-2 sm:p-2.5 shadow-[0_40px_80px_-40px_rgba(0,0,0,0.95)]">
              <SmartImage
                src="/arial-interface-real.jpg"
                alt="The Arial AI app on a Windows PC"
                sizes="(min-width: 1024px) 560px, 92vw"
                className="block w-full h-auto rounded-[11px]"
              />
            </div>
            <div className="mx-auto h-5 w-20 bg-gradient-to-b from-[#1a1a1e] to-[#121215] [clip-path:polygon(18%_0,82%_0,100%_100%,0_100%)]" />
            <div className="mx-auto h-1.5 w-40 rounded-full bg-[#1a1a1e]" />
          </div>
          <div className="mt-5 text-center max-w-[420px]">
            <p className="text-[12px] font-bold uppercase tracking-[0.16em] text-blue-300">The app · Lifetime</p>
            <h3 className="mt-1.5 text-[20px] font-bold text-white tracking-tight">Arial AI on your PC</h3>
            <p className="mt-1 text-[14.5px] text-gray-400 font-medium leading-relaxed">
              100% Free. Your character lives on up to 3 PCs, for life.
            </p>
          </div>
        </motion.div>

        <div className="relative hidden lg:block self-stretch" aria-hidden="true">
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            {[25, 75].map((y) => (
              <g key={y}>
                <path
                  d={`M0,50 C55,50 45,${y} 100,${y}`}
                  fill="none"
                  stroke="rgba(255,255,255,0.2)"
                  strokeWidth="1.5"
                  vectorEffect="non-scaling-stroke"
                />
                <path
                  d={`M0,50 C55,50 45,${y} 100,${y}`}
                  fill="none"
                  stroke="rgb(96,165,250)"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  vectorEffect="non-scaling-stroke"
                  className="engine-flow"
                />
              </g>
            ))}
          </svg>
          <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full border border-white/15 bg-[#0b0b0d] px-3 py-1 text-[12px] font-semibold text-gray-300">
            needs an AI engine
          </span>
        </div>

        <div className="lg:hidden flex flex-col items-center gap-2 text-gray-400" aria-hidden="true">
          <span className="rounded-full border border-white/15 bg-[#0b0b0d] px-3 py-1 text-[12px] font-semibold text-gray-300">
            needs an AI engine
          </span>
          <ArrowRight className="w-4 h-4 rotate-90" />
        </div>

        <div className="flex flex-col gap-3">
          <EngineOptionCard
            icon={Cloud}
            title="Arial Remote"
            lead="We run the AI for you."
            delay={0.1}
            rows={
              <>
                <CloudOptionRow>From Free a month, cancel anytime</CloudOptionRow>
                <CloudOptionRow>No API key, nothing to set up</CloudOptionRow>
                <CloudOptionRow accent>First month free with Lifetime</CloudOptionRow>
              </>
            }
          />
          <div className="flex items-center gap-3 px-6" aria-hidden="true">
            <span className="h-px flex-1 bg-white/[0.08]" />
            <span className="text-[12px] font-bold uppercase tracking-[0.2em] text-gray-500">or</span>
            <span className="h-px flex-1 bg-white/[0.08]" />
          </div>
          <EngineOptionCard
            icon={KeyRound}
            title="Your own API key"
            lead="You connect your own AI account."
            delay={0.15}
            rows={
              <>
                <CloudOptionRow>Your AI provider bills you for what you use</CloudOptionRow>
                <CloudOptionRow>No limits from us</CloudOptionRow>
                <CloudOptionRow>Step-by-step setup video inside the app</CloudOptionRow>
              </>
            }
          >
            An API key is a personal code you create on an AI provider&apos;s website. You paste it into Arial once.
          </EngineOptionCard>
        </div>
      </div>

      <motion.ol
        {...CLOUD_FLOW_TRANSITION(0.1)}
        className="mt-12 md:mt-16 grid grid-cols-1 gap-3 md:grid-cols-3"
      >
        {steps.map((s) => (
          <li
            key={s.n}
            className="flex items-start gap-3.5 rounded-2xl border border-white/[0.1] bg-white/[0.02] p-4 sm:p-5"
          >
            <span className="w-8 h-8 rounded-full border border-blue-400/40 text-blue-300 text-[13px] font-bold flex items-center justify-center shrink-0">
              {s.n}
            </span>
            <div className="min-w-0">
              <p className="text-[15px] font-bold text-white leading-snug">{s.title}</p>
              <p className="mt-1 text-[14px] text-gray-400 font-medium leading-relaxed">{s.text}</p>
            </div>
          </li>
        ))}
      </motion.ol>
    </section>
  );
}
