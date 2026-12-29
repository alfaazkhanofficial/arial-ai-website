import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Brain, Download, ExternalLink, MessageSquare, Phone, Settings, Smartphone, Sparkles } from 'lucide-react';
import { PricingSection } from '../components/PricingSection';
import { FaqSection } from '../components/FaqSection';
import { PageHeader, PageShell } from '../components/PageShell';
import { SmartImage } from '../components/SmartImage';
import { useLatestVersion } from '../lib/useLatestRelease';

export function PricingPage({ view = 'lifetime' }: { view?: 'lifetime' | 'cloud' | 'remote' }) {
  const latestVersion = useLatestVersion();
  if (view === 'cloud' || view === 'remote') {
    return (
      <PageShell
        title="Arial Remote — Control & Talk to Your PC from Your Phone"
        description="Use Arial Remote to access Memory, Character, To-Do List, Notes, and live messaging from your phone."
      >
        <PageHeader
          eyebrow={
            <>
              <Smartphone className="w-3 h-3" /> Arial Remote
            </>
          }
          title={
            <>
              Your PC character,{' '}
              <br className="hidden sm:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-white/40">
                from your phone.
              </span>
            </>
          }
          subtitle="Open Arial Remote in any mobile browser, pair with your Windows PC, and talk, message, check To-Dos, and pin Notes from anywhere."
        >
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col sm:flex-row gap-4 justify-center mt-10"
          >
            <a
              href="https://arial-remote.alfaazkhan3617.workers.dev/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-pill btn-pill-primary"
            >
              Open Arial Remote <ExternalLink className="w-4 h-4" />
            </a>
            <Link to="/download" className="btn-pill btn-pill-ghost">
              <Download className="w-4 h-4" /> Get to the Future
            </Link>
          </motion.div>
        </PageHeader>

        <section className="container mx-auto px-6 max-w-5xl mb-24 md:mb-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div className="flex justify-center">
              <div
                className="p-2 bg-[#0a0a12] border border-white/15 shadow-[0_50px_140px_-40px_rgba(91,141,239,0.3)] max-w-[300px] w-full"
                style={{ borderRadius: '2.5rem' }}
              >
                <div className="overflow-hidden bg-black" style={{ borderRadius: '2rem' }}>
                  <SmartImage
                    src="/arial-remote-real.png"
                    alt="Arial Remote mobile interface running at arial-remote.alfaazkhan3617.workers.dev"
                    className="w-full h-auto block"
                  />
                </div>
              </div>
            </div>

            <div className="space-y-5">
              {[
                {
                  icon: Phone,
                  title: 'Live Voice & Connection',
                  text: 'Connect directly from your phone to your running Arial AI Gen 1 desktop app.',
                },
                {
                  icon: MessageSquare,
                  title: 'Quiet Phone Messaging',
                  text: 'Send text messages, To-Dos, and pinned Notes straight to your character.',
                },
                {
                  icon: Brain,
                  title: 'Shared Memory & Character',
                  text: 'Access your Memory, Character persona, and Settings right from the remote screen.',
                },
                {
                  icon: Settings,
                  title: '100% Free & Self-Hosted',
                  text: 'No monthly cloud fee. Runs directly with your Arial AI Gen 1 desktop installation.',
                },
              ].map((item) => (
                <div key={item.title} className="glass-card p-6 flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-white/[0.05] border border-white/10 flex items-center justify-center shrink-0">
                    <item.icon className="w-5 h-5 text-[#58cfe0]" />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold tracking-tight mb-1">{item.title}</h3>
                    <p className="text-body-secondary text-sm leading-relaxed">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="container mx-auto px-6 max-w-5xl mb-20">
          <div className="glass-card p-8 md:p-10 text-center">
            <span className="tag-subtle mb-4">
              <Sparkles className="w-3 h-3" /> Desktop + Mobile
            </span>
            <h2 className="headline-section text-3xl md:text-4xl mb-4">
              Built for Arial AI Gen 1 (v{latestVersion})
            </h2>
            <p className="text-body-secondary text-sm md:text-base max-w-xl mx-auto mb-8">
              Install Arial AI on your Windows PC first, then open Arial Remote on your phone.
            </p>
            <Link to="/download" className="btn-pill btn-pill-primary">
              Get to the Future <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>

        <FaqSection className="mt-16 md:mt-24 pb-16" />
      </PageShell>
    );
  }

  return (
    <PageShell title="Get to the Future — Free Forever (Gen 1)">
      <PricingSection isSubpage view={view} />
      <FaqSection className="mt-16 md:mt-24 pb-16" />
    </PageShell>
  );
}
