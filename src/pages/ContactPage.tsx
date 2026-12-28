import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, BookOpen, ChevronRight, Download, HelpCircle, MessageSquarePlus, Sparkles, Youtube } from 'lucide-react';
import { PageHeader, PageShell } from '../components/PageShell';
import { useLatestVersion } from '../lib/useLatestRelease';

const FADE_UP = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as const },
};

const SELF_HELP = [
  {
    icon: BookOpen,
    title: 'Setup Guide',
    desc: 'Step-by-step installation, API key setup, and voice tips.',
    to: '/guide',
  },
  {
    icon: Download,
    title: 'Download & Releases',
    desc: 'Get the latest v3.1.27 Windows installer from GitHub.',
    to: '/download',
  },
  {
    icon: HelpCircle,
    title: 'Frequently Asked Questions',
    desc: 'Instant answers about Gen 1, Arial Remote, and compatibility.',
    to: '/#faq',
  },
];

export function ContactPage() {
  const latestVersion = useLatestVersion();
  const selfHelp = SELF_HELP.map((item) =>
    item.to === '/download'
      ? { ...item, desc: `Get the latest v${latestVersion} Windows installer from GitHub.` }
      : item
  );
  return (
    <PageShell
      title="Support & Community — Arial AI (@TezBuilds)"
      description="Get support, ask questions, and post feedback directly on the @TezBuilds YouTube Community."
    >
      <PageHeader
        eyebrow={
          <>
            <Sparkles className="w-3 h-3" /> Community Support
          </>
        }
        title={
          <>
            Support lives on
            <br className="hidden sm:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-white/40">
              @TezBuilds Community.
            </span>
          </>
        }
        subtitle="Every question, bug report, and feature request goes directly to the @TezBuilds YouTube Community tab so everyone benefits from the answers."
      />

      <section className="container mx-auto px-6 max-w-5xl mb-16 md:mb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <motion.div {...FADE_UP} className="glass-panel p-8 flex flex-col">
            <div className="w-12 h-12 rounded-2xl border bg-[#FF0000]/10 border-[#FF0000]/25 flex items-center justify-center mb-7">
              <Youtube className="w-6 h-6 text-[#FF0000]" />
            </div>
            <h2 className="text-white font-semibold text-xl tracking-tight mb-3">
              Post on @TezBuilds Community
            </h2>
            <p className="text-body-secondary text-sm flex-1 mb-7 leading-relaxed">
              Need setup help, want to share feedback, or have a question for Alfaaz Khan? Post directly on the YouTube Community tab.
            </p>
            <a
              href="https://www.youtube.com/@TezBuilds/community"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-pill btn-pill-primary w-full justify-center"
            >
              <MessageSquarePlus className="w-4 h-4" /> Create a Community Post
            </a>
          </motion.div>

          <motion.div
            {...FADE_UP}
            transition={{ ...FADE_UP.transition, delay: 0.08 }}
            className="glass-panel p-8 flex flex-col"
          >
            <div className="w-12 h-12 rounded-2xl border bg-white/[0.05] border-white/15 flex items-center justify-center mb-7">
              <Youtube className="w-6 h-6 text-[#FF0000]" />
            </div>
            <h2 className="text-white font-semibold text-xl tracking-tight mb-3">
              Watch @TezBuilds on YouTube
            </h2>
            <p className="text-body-secondary text-sm flex-1 mb-7 leading-relaxed">
              Follow Arial AI Gen 1 builds, setup walkthroughs, and updates directly on the official YouTube channel.
            </p>
            <a
              href="https://www.youtube.com/@TezBuilds"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-pill btn-pill-ghost w-full justify-center"
            >
              Visit @TezBuilds <ChevronRight className="w-4 h-4" />
            </a>
          </motion.div>
        </div>
      </section>

      <section className="container mx-auto px-6 max-w-4xl mb-20 md:mb-28">
        <motion.div {...FADE_UP} className="glass-card p-8 md:p-10">
          <h2 className="text-white font-semibold text-lg tracking-tight mb-2">
            Answers without waiting
          </h2>
          <p className="text-body-secondary text-sm mb-8">
            Most setup questions are already answered in detail.
          </p>
          <div className="space-y-3">
            {selfHelp.map((item) => (
              <Link
                key={item.title}
                to={item.to}
                className="group flex items-center gap-4 p-4 rounded-2xl bg-white/[0.02] border border-white/[0.06] hover:bg-white/[0.05] hover:border-white/[0.12] transition-all duration-300"
              >
                <div className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center shrink-0">
                  <item.icon className="w-5 h-5 text-[#d4a853]" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-white text-sm font-semibold">{item.title}</div>
                  <div className="text-white/40 text-xs mt-0.5">{item.desc}</div>
                </div>
                <ArrowRight className="w-4 h-4 text-white/30 group-hover:text-white group-hover:translate-x-0.5 transition-all" />
              </Link>
            ))}
          </div>
        </motion.div>
      </section>
    </PageShell>
  );
}
