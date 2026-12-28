import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { useLatestVersion } from '../lib/useLatestRelease';

interface FaqItem {
  q: string;
  a: React.ReactNode;
}

function buildFaqs(latestVersion: string): FaqItem[] {
  return [
  {
    q: 'What is Arial AI?',
    a: 'Arial AI is an AI character that lives inside your Windows PC. Built by Alfaaz Khan, it talks with you in a natural voice, remembers you, and helps with everyday tasks on your computer — all inside a cinematic sci-fi interface.',
  },
  {
    q: 'Is Arial AI free?',
    a: `Yes! Arial AI Gen 1 (v${latestVersion}) is 100% free to download and use from github.com/alfaazkhanofficial/arial. You connect your own AI provider API keys directly in Settings.`,
  },
  {
    q: 'Does Arial AI work on Mac or phone?',
    a: 'Arial AI runs on Windows 10 and Windows 11 (64-bit). Once it is running on your PC, you can use Arial Remote (arial-remote.alfaazkhan3617.workers.dev) from any phone browser to talk and message your character.',
  },
  {
    q: 'How is it different from Siri, Alexa, or Copilot?',
    a: 'Those are utility tools built to sit quietly in the background. Arial is built as an experience: a character with personality, memory, Visual Hub, and Agent Hub living on your desktop.',
  },
  {
    q: 'Where do I get support or ask questions?',
    a: (
      <span>
        All support and community discussions happen directly on the{' '}
        <a
          href="https://www.youtube.com/@TezBuilds/community"
          target="_blank"
          rel="noopener noreferrer"
          className="text-white underline underline-offset-4 decoration-white/30 hover:decoration-white"
        >
          @TezBuilds YouTube Community
        </a>
        . Post your question there and the community or Alfaaz Khan can help.
      </span>
    ),
  },
  {
    q: 'What are the system requirements?',
    a: 'Windows 10 or Windows 11 (64-bit), 8 GB RAM recommended, 2 GB free disk space, an internet connection, and a microphone.',
  },
  ];
}

export function FaqSection({ className = '' }: { className?: string }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const latestVersion = useLatestVersion();
  const FAQS = buildFaqs(latestVersion);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className={`relative z-10 bg-transparent ${className}`}
    >
      <div className="container mx-auto px-6 max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12 md:mb-16"
        >
          <span className="tag-subtle mb-5">FAQ</span>
          <h2 id="faq-heading" className="headline-section text-3xl md:text-5xl text-balance">
            Your questions, answered
          </h2>
        </motion.div>

        <div className="glass-card divide-y divide-white/[0.06] overflow-hidden">
          {FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.q}>
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-6 text-left px-6 md:px-8 py-5 md:py-6 group"
                >
                  <span className="text-white font-semibold text-[15px] md:text-base tracking-tight">
                    {item.q}
                  </span>
                  <Plus
                    className={`w-4 h-4 shrink-0 text-gray-500 group-hover:text-white transition-all duration-300 ${
                      isOpen ? 'rotate-45 text-white' : ''
                    }`}
                  />
                </button>
                <div
                  className={`px-6 md:px-8 overflow-hidden transition-all duration-300 ${
                    isOpen ? 'max-h-96 pb-6 opacity-100' : 'max-h-0 opacity-0'
                  }`}
                >
                  <div className="text-body-secondary text-[14px] md:text-[15px] leading-relaxed">
                    {item.a}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
