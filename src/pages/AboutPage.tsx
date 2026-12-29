import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Code2, Cpu, Globe, Heart, Sparkles, User, Youtube, Zap } from 'lucide-react';
import { PageHeader, PageShell } from '../components/PageShell';
import { SmartImage } from '../components/SmartImage';
import { useLatestVersion } from '../lib/useLatestRelease';

const FADE_UP = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as const },
};

const CONVICTIONS = [
  { icon: Zap, text: 'Software should feel like magic, not a spreadsheet.' },
  { icon: Cpu, text: 'Your desktop is your identity — make it legendary.' },
  { icon: Heart, text: 'The sci-fi dream isn’t fiction anymore. It’s Arial.' },
];

const FOUNDER_BADGES = [
  { icon: Code2, label: 'Built by Alfaaz Khan' },
  { icon: User, label: '100% Free Gen 1' },
  { icon: Globe, label: 'Open on GitHub' },
];

export function AboutPage() {
  const latestVersion = useLatestVersion();
  return (
    <PageShell
      title="About Arial AI — Built by Alfaaz Khan (@TezBuilds)"
      description="Arial AI Gen 1 is a free AI character that lives inside your Windows PC, built by Alfaaz Khan."
    >
      <PageHeader
        eyebrow={
          <>
            <Sparkles className="w-3 h-3" /> About Arial
          </>
        }
        title={
          <>
            We don’t build assistants.{' '}
            <br className="hidden sm:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-white/40">
              We build experiences.
            </span>
          </>
        }
        subtitle="Arial AI Gen 1 is what happens when someone refuses to accept that personal computers have to feel cold, silent, and mechanical."
      />

      <section className="container mx-auto px-6 max-w-5xl mb-20 md:mb-28">
        <motion.div {...FADE_UP} className="text-center mb-12">
          <span className="tag-subtle mb-5">What we believe</span>
          <h2 className="headline-section text-3xl md:text-5xl mt-4">
            Three convictions behind every pixel.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {CONVICTIONS.map((item, idx) => (
            <motion.div
              key={item.text}
              {...FADE_UP}
              transition={{ ...FADE_UP.transition, delay: idx * 0.08 }}
              className="glass-panel p-8 flex flex-col justify-between"
            >
              <div className="w-11 h-11 rounded-2xl bg-white/[0.04] border border-white/10 flex items-center justify-center mb-8">
                <item.icon className="w-5 h-5 text-[#d4a853]" />
              </div>
              <p className="text-white text-lg md:text-xl font-semibold tracking-tight leading-snug">
                “{item.text}”
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="container mx-auto px-6 max-w-4xl mb-20 md:mb-28">
        <motion.div {...FADE_UP} className="glass-card p-8 md:p-14 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#d4a853]/[0.06] rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none" />
          <div className="flex flex-col md:flex-row items-center md:items-start gap-8 md:gap-10 relative">
            <SmartImage
              src="/tezbuilds-logo.jpg"
              alt="TezBuilds — Alfaaz Khan"
              sizes="112px"
              className="w-24 h-24 md:w-28 md:h-28 rounded-full object-cover border border-white/15 shrink-0"
            />
            <div className="text-center md:text-left">
              <span className="text-[#d4a853] text-[11px] font-bold tracking-[0.2em] uppercase">
                Creator
              </span>
              <h3 className="text-2xl md:text-3xl font-bold text-white tracking-tight mt-2 mb-1">
                Alfaaz Khan
              </h3>
              <p className="text-white/40 text-xs font-semibold tracking-wider uppercase mb-5">
                Creator of Arial AI · @TezBuilds
              </p>
              <p className="text-body-secondary text-sm md:text-base leading-relaxed mb-7">
                Arial AI Gen 1 was created by Alfaaz Khan and shared free for Windows 10 &amp; 11 users worldwide, with installer releases hosted at{' '}
                <a
                  href="https://github.com/alfaazkhanofficial/arial"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white underline underline-offset-4 decoration-white/30 hover:decoration-white"
                >
                  github.com/alfaazkhanofficial/arial
                </a>
                .
              </p>
              <div className="flex flex-wrap justify-center md:justify-start gap-3">
                {FOUNDER_BADGES.map((b) => (
                  <span key={b.label} className="tag-subtle">
                    <b.icon className="w-3 h-3 text-[#d4a853]" /> {b.label}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      <section className="container mx-auto px-6 max-w-3xl text-center">
        <motion.div {...FADE_UP} className="glass-panel p-10 md:p-14">
          <h2 className="headline-section text-2xl md:text-4xl mb-4 text-balance">
            This isn’t just an app. It’s the upgrade your imagination has been waiting for.
          </h2>
          <p className="text-body-secondary text-sm md:text-base mb-8">
            Free for Windows 10 &amp; 11. Gen 1 (v{latestVersion}).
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
              <Youtube className="w-4 h-4 text-[#FF0000]" /> @TezBuilds Community
            </a>
          </div>
        </motion.div>
      </section>
    </PageShell>
  );
}
