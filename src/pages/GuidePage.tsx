import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, BookOpen, CheckCircle2, Cpu, Download, Key, Mail, MessageCircle, Mic, ShieldAlert, Sparkles, Terminal, Wrench, type LucideIcon } from 'lucide-react';
import { PageHeader, PageShell } from '../components/PageShell';

const FADE_UP = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as const },
};

const GUIDE_SECTIONS = [
  { id: 'quick-start', label: 'Quick Start' },
  { id: 'requirements', label: 'System Requirements' },
  { id: 'installation', label: 'Installation' },
  { id: 'activation', label: 'Account & Activation' },
  { id: 'first-commands', label: 'Your First Commands' },
  { id: 'troubleshooting', label: 'Troubleshooting' },
  { id: 'support', label: 'Get Help' },
];

const QUICK_STEPS = [
  {
    icon: Download,
    step: 'Step 1',
    title: 'Download the installer',
    text: 'Grab the latest Arial AI setup for Windows from the official download page. The file is free to download.',
    link: { to: '/download', label: 'Go to Downloads' },
  },
  {
    icon: Terminal,
    step: 'Step 2',
    title: 'Run the setup',
    text: 'Double-click the installer and follow the on-screen steps. Installation takes about two minutes on a typical PC.',
  },
  {
    icon: Key,
    step: 'Step 3',
    title: 'Sign in & activate',
    text: 'Launch Arial and sign in with your Google account. After purchase, access is activated on that same email — the full experience unlocks instantly.',
    link: { to: '/#pricing', label: 'View pricing' },
  },
  {
    icon: Mic,
    step: 'Step 4',
    title: 'Say your first command',
    text: 'Allow microphone access, then just talk. Ask it to open apps, search the web, or organize files — and watch the system move.',
  },
];

const REQUIREMENTS = [
  { label: 'Operating system', value: 'Windows 10 or Windows 11 (64-bit)' },
  { label: 'Memory', value: '8 GB RAM recommended' },
  { label: 'Storage', value: '2 GB free disk space' },
  { label: 'Audio', value: 'Any microphone for voice control (optional — text works too)' },
  { label: 'Network', value: 'Internet connection for sign-in, activation & AI features' },
  { label: 'macOS', value: 'Coming soon — the Mac build is paused while we fix known issues. Windows only for now.' },
];

const SAMPLE_COMMANDS = [
  '“Hey Arial, how are you today?”',
  '“Open Chrome and search for SpaceX launches.”',
  '“Remember that my sister’s birthday is on Friday.”',
  '“Send a WhatsApp message to Ali.”',
  '“Close every window and play some music.”',
  '“Check my system health.”',
];

const TROUBLESHOOT_ITEMS = [
  {
    q: 'Windows SmartScreen shows a warning when I run the installer.',
    a: 'This is standard for newly published Windows apps and does not mean the file is unsafe. Click “More info”, then “Run anyway”. Always make sure you downloaded the installer from arialai.com — never from a third-party site.',
  },
  {
    q: 'My antivirus flags the app during installation.',
    a: 'Because Arial can act on your PC when you ask (moving the mouse, opening windows), some antivirus tools are cautious at first. Add Arial to your antivirus allow-list and re-run the installer. If you’re unsure, message support and we’ll walk you through it live.',
  },
  {
    q: 'Arial can’t hear me / the microphone isn’t working.',
    a: 'Open Windows Settings → Privacy & security → Microphone, and make sure microphone access is enabled for desktop apps. Then check that the correct input device is selected in your sound settings and restart Arial.',
  },
  {
    q: 'I purchased a plan but my account isn’t activated yet.',
    a: 'Activations are processed quickly after payment confirmation. If your access hasn’t unlocked, contact us on WhatsApp with your payment receipt and the email you signed in with — we’ll activate you right away.',
  },
  {
    q: 'The interface feels slow on my machine.',
    a: 'Close heavy background apps and make sure your GPU drivers are up to date — the cinematic UI uses hardware acceleration. On older machines, reducing other startup programs makes a noticeable difference.',
  },
  {
    q: 'How do I update to the latest version?',
    a: 'Download the newest installer from the download page and run it — your settings and activation carry over automatically. See the changelog for what’s new in each release.',
  },
];

function GuideSection({
  id,
  eyebrow,
  icon: Icon,
  title,
  subtitle,
  children,
}: {
  id: string;
  eyebrow: string;
  icon?: LucideIcon;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-36 mb-20 md:mb-28">
      <motion.div {...FADE_UP}>
        <span className="tag-subtle mb-5 inline-flex">
          {Icon && <Icon className="w-3 h-3" />} {eyebrow}
        </span>
        <h2 className="headline-section text-2xl md:text-4xl mb-3 text-balance">{title}</h2>
        {subtitle && (
          <p className="text-body-secondary text-sm md:text-base max-w-2xl mb-10">{subtitle}</p>
        )}
      </motion.div>
      {children}
    </section>
  );
}

export function GuidePage() {
  const [activeId, setActiveId] = useState(GUIDE_SECTIONS[0].id);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActiveId(e.target.id);
        });
      },
      { rootMargin: '-30% 0px -60% 0px' }
    );
    GUIDE_SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <PageShell>
      <PageHeader
        eyebrow={
          <>
            <BookOpen className="w-3 h-3" /> User Guide
          </>
        }
        title={
          <>
            Up and running
            <br className="hidden sm:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-white/40">
              {' '}
              in five minutes.
            </span>
          </>
        }
        subtitle="From download to your first voice command — everything you need to bring your desktop to life, explained step by step."
      />

      <div className="container mx-auto px-6 max-w-6xl">
        <div className="flex gap-14">
          <aside className="hidden lg:block w-56 shrink-0">
            <nav className="sticky top-36 space-y-1" aria-label="Guide sections">
              <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-white/30 mb-4 px-3">
                On this page
              </p>
              {GUIDE_SECTIONS.map((s) => (
                <a
                  key={s.id}
                  href={`#${s.id}`}
                  className={`block px-3 py-2 rounded-lg text-[13px] font-medium transition-all duration-300 ${
                    activeId === s.id
                      ? 'bg-white/[0.06] text-white'
                      : 'text-white/40 hover:text-white/80 hover:bg-white/[0.03]'
                  }`}
                >
                  {s.label}
                </a>
              ))}
            </nav>
          </aside>

          <div className="flex-1 min-w-0">
            <GuideSection
              id="quick-start"
              eyebrow="Quick Start"
              icon={Sparkles}
              title="Four steps to 2070."
              subtitle="No technical knowledge required. If you can install a game, you can install Arial."
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {QUICK_STEPS.map((step, idx) => (
                  <motion.div
                    key={step.title}
                    {...FADE_UP}
                    transition={{ ...FADE_UP.transition, delay: idx * 0.08 }}
                    className="glass-panel p-7 md:p-8 flex flex-col"
                  >
                    <div className="flex items-center justify-between mb-6">
                      <div className="w-11 h-11 rounded-2xl bg-white/[0.04] border border-white/10 flex items-center justify-center">
                        <step.icon className="w-5 h-5 text-[#d4a853]" />
                      </div>
                      <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-white/30">
                        {step.step}
                      </span>
                    </div>
                    <h3 className="text-white font-semibold tracking-tight mb-2.5">{step.title}</h3>
                    <p className="text-body-secondary text-sm flex-1">{step.text}</p>
                    {step.link && (
                      <Link
                        to={step.link.to}
                        className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#d4a853] hover:text-[#e8c56d] transition-colors mt-5"
                      >
                        {step.link.label} <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    )}
                  </motion.div>
                ))}
              </div>
            </GuideSection>

            <GuideSection
              id="requirements"
              eyebrow="Requirements"
              icon={Cpu}
              title="What you need."
              subtitle="Arial is engineered to run smoothly on any modern Windows PC."
            >
              <motion.div {...FADE_UP} className="glass-card overflow-hidden">
                {REQUIREMENTS.map((req, idx) => (
                  <div
                    key={req.label}
                    className={`flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-8 px-6 md:px-8 py-5 ${
                      idx !== REQUIREMENTS.length - 1 ? 'border-b border-white/[0.05]' : ''
                    }`}
                  >
                    <span className="w-44 shrink-0 text-[11px] font-bold tracking-[0.15em] uppercase text-white/35">
                      {req.label}
                    </span>
                    <span className="text-sm text-white/85">{req.value}</span>
                  </div>
                ))}
              </motion.div>
            </GuideSection>

            <GuideSection id="installation" eyebrow="Installation" icon={Download} title="Install with confidence.">
              <motion.div {...FADE_UP} className="space-y-5">
                <div className="glass-card p-7 md:p-8">
                  <ol className="space-y-5">
                    {[
                      <>
                        Download the latest installer from the{' '}
                        <Link
                          to="/download"
                          className="text-[#d4a853] hover:text-[#e8c56d] font-medium transition-colors"
                        >
                          official download page
                        </Link>
                        . Only ever download Arial from arialai.com.
                      </>,
                      <>
                        Double-click the <span className="text-white font-medium">Arial AI Setup</span> file once the download completes.
                      </>,
                      <>
                        If Windows SmartScreen appears, choose{' '}
                        <span className="text-white font-medium">More info → Run anyway</span>. This prompt is normal for new publishers.
                      </>,
                      'Follow the installer steps and launch Arial from your desktop when it finishes.',
                    ].map((node, idx) => (
                      <li key={idx} className="flex gap-4">
                        <span className="w-6 h-6 rounded-full bg-white/[0.06] border border-white/10 flex items-center justify-center text-[11px] font-bold text-white/70 shrink-0 mt-0.5">
                          {idx + 1}
                        </span>
                        <span className="text-body-secondary text-sm md:text-[15px]">{node}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="flex items-start gap-3.5 p-5 rounded-2xl bg-[#d4a853]/[0.05] border border-[#d4a853]/15">
                  <ShieldAlert className="w-5 h-5 text-[#d4a853] shrink-0 mt-0.5" />
                  <p className="text-sm text-white/70 leading-relaxed">
                    <span className="text-white font-semibold">Security note:</span> Arial only ships through arialai.com. If you found the installer anywhere else, don’t run it — download a fresh copy from the official page.
                  </p>
                </div>
              </motion.div>
            </GuideSection>

            <GuideSection
              id="activation"
              eyebrow="Activation"
              icon={Key}
              title="Unlock the full experience."
              subtitle="The download is free. Get Lifetime and it unlocks on your account: your first month of Arial Remote (no API keys) is included, then keep Arial Remote monthly or use your own API keys."
            >
              <motion.div {...FADE_UP} className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {[
                  {
                    n: '1',
                    title: 'Sign in',
                    text: 'Open Arial and sign in with your Google account. This links your activation to you, not your hardware.',
                  },
                  {
                    n: '2',
                    title: 'Get Lifetime',
                    text: 'One payment of Free for up to 3 PCs. Your first month of Arial Remote is included, so there is no API key to set up.',
                  },
                  {
                    n: '3',
                    title: 'Go live',
                    text: 'Once payment is confirmed, your account unlocks instantly. Reinstall any time — your access stays on your account.',
                  },
                ].map((card) => (
                  <div key={card.n} className="glass-card p-7 relative overflow-hidden">
                    <span className="absolute -top-3 -right-1 text-[80px] font-bold text-white/[0.04] leading-none select-none">
                      {card.n}
                    </span>
                    <h3 className="text-white font-semibold tracking-tight mb-2.5 relative">
                      {card.title}
                    </h3>
                    <p className="text-body-secondary text-sm relative">{card.text}</p>
                  </div>
                ))}
              </motion.div>
              <motion.div {...FADE_UP} className="mt-6">
                <Link
                  to="/#pricing"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#d4a853] hover:text-[#e8c56d] transition-colors"
                >
                  View pricing <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.div>
            </GuideSection>

            <GuideSection
              id="first-commands"
              eyebrow="First Commands"
              icon={Mic}
              title="Just say it."
              subtitle="Talk to Arial like you would to a person — no rigid syntax to memorize. Try these to feel it come alive for the first time."
            >
              <motion.div {...FADE_UP} className="flex flex-wrap gap-3">
                {SAMPLE_COMMANDS.map((cmd) => (
                  <span
                    key={cmd}
                    className="px-5 py-3 rounded-full bg-white/[0.03] border border-white/10 text-sm text-white/80 font-medium hover:bg-white/[0.06] hover:border-white/20 transition-all duration-300"
                  >
                    {cmd}
                  </span>
                ))}
              </motion.div>
              <motion.div
                {...FADE_UP}
                className="mt-8 flex items-start gap-3.5 p-5 rounded-2xl bg-white/[0.02] border border-white/[0.06]"
              >
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <p className="text-sm text-white/70 leading-relaxed">
                  <span className="text-white font-semibold">Prefer typing?</span> Everything voice can do, text can do too. Type your message and Arial answers the same way.
                </p>
              </motion.div>
            </GuideSection>

            <GuideSection
              id="troubleshooting"
              eyebrow="Troubleshooting"
              icon={Wrench}
              title="Quick fixes."
              subtitle="The six questions we hear most, answered. Still stuck? Support is one tap away."
            >
              <div className="space-y-2.5">
                {TROUBLESHOOT_ITEMS.map((item, idx) => (
                  <motion.details
                    key={idx}
                    {...FADE_UP}
                    transition={{ ...FADE_UP.transition, delay: idx * 0.04 }}
                    className="group p-5 md:p-6 rounded-2xl bg-white/[0.015] border border-white/[0.05] hover:border-white/[0.1] transition-all duration-300"
                  >
                    <summary className="text-white/90 font-semibold text-sm md:text-[15px] cursor-pointer list-none flex items-center justify-between gap-3">
                      <span>{item.q}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-gray-400 group-open:rotate-90 transition-transform duration-300 shrink-0" />
                    </summary>
                    <p className="text-body-secondary text-sm mt-3 pt-3 border-t border-white/[0.04]">
                      {item.a}
                    </p>
                  </motion.details>
                ))}
              </div>
            </GuideSection>

            <section id="support" className="scroll-mt-36">
              <motion.div {...FADE_UP} className="glass-card p-8 md:p-12 text-center relative overflow-hidden">
                <div className="absolute -bottom-20 left-1/2 -translate-x-1/2 w-96 h-64 bg-[#25D366]/[0.05] blur-[80px] rounded-full pointer-events-none" />
                <h2 className="headline-section text-2xl md:text-3xl mb-4">
                  A real human, within minutes.
                </h2>
                <p className="text-body-secondary text-sm md:text-base max-w-md mx-auto mb-9">
                  No ticket queues. No bots. Message us on WhatsApp and a member of the team will personally walk you through anything.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 relative">
                  <a
                    href={`https://github.com/alfaazkhanofficial/arial/issues?text=${encodeURIComponent(
                      'Hi! I’m following the Arial AI setup guide and need a hand.'
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-pill btn-pill-primary w-full sm:w-auto"
                  >
                    <MessageCircle className="w-4 h-4" /> Chat on WhatsApp
                  </a>
                  <a href="https://www.youtube.com/@TezBuilds/community" className="btn-pill btn-pill-ghost w-full sm:w-auto">
                    <Mail className="w-4 h-4" /> Email Support
                  </a>
                </div>
              </motion.div>
            </section>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
