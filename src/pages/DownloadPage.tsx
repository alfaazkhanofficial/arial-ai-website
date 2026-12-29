import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Clock, Download, Monitor, ShieldCheck, Sparkles, Youtube } from 'lucide-react';
import { PageHeader, PageShell } from '../components/PageShell';
import { SmartImage } from '../components/SmartImage';
import { SectionTitle, SubpageFaq } from '../components/SubpageHelpers';
import { apiFetch } from '../lib/api';

interface ReleaseInfo {
  version: string;
  size: string;
  platform: string;
  download_url: string;
}

const DEFAULT_RELEASE: ReleaseInfo = {
  version: '3.1.27',
  size: '429MB',
  platform: 'Windows 10/11 x64',
  download_url: 'https://github.com/alfaazkhanofficial/arial/releases/latest/download/Arial-AI-Setup.exe',
};

const INSTALL_STEPS = [
  {
    title: 'Download the installer',
    text: 'Click Get to the Future above on your Windows PC. The installer downloads directly without leaving this page.',
  },
  {
    title: 'Run Arial AI Setup',
    text: 'Open the downloaded .exe file and follow the quick setup wizard — about two minutes on a typical PC.',
  },
  {
    title: 'Add your API key',
    text: 'Launch Arial AI Gen 1, open Settings, and paste your AI provider API key. No subscriptions or limits from us.',
  },
  {
    title: 'Start talking',
    text: 'Allow microphone access and say hello. Your character answers in its own voice.',
  },
];

const buildDownloadFaqs = (version: string) => [
  {
    q: 'Is Arial AI free to download and use?',
    a: `Yes! Arial AI Gen 1 (v${version}) is 100% free. Download the official installer directly here or from github.com/alfaazkhanofficial/arial.`,
  },
  {
    q: 'Is there an Android APK or iPhone app?',
    a: 'No. Arial AI is a desktop app for Windows 10/11. Once installed on your PC, open Arial Remote (arial-remote.alfaazkhan3617.workers.dev) in your phone browser to call and message your character.',
  },
  {
    q: 'Where do I get help if installation fails?',
    a: 'Post your question directly on the @TezBuilds YouTube Community tab (youtube.com/@TezBuilds/community).',
  },
  {
    q: 'What are the system requirements?',
    a: 'Windows 10 or Windows 11 (64-bit), 8 GB RAM recommended, 2 GB free disk space, an internet connection, and a microphone.',
  },
];

export function DownloadPage() {
  const [os, setOs] = useState<'windows' | 'macos'>('windows');
  const [release, setRelease] = useState<ReleaseInfo>(DEFAULT_RELEASE);
  const [downloading, setDownloading] = useState(false);

  useEffect(() => {
    const ua = window.navigator.userAgent.toLowerCase();
    const isMobile = /android|iphone|ipad|ipod|mobile/.test(ua);
    if (!isMobile && (ua.includes('macintosh') || ua.includes('mac os x'))) {
      setOs('macos');
    }
    apiFetch<{ success: boolean; latest?: ReleaseInfo }>('/api/releases')
      .then((res) => {
        if (res.latest) setRelease(res.latest);
      })
      .catch(() => {});
  }, []);

  const handleDirectDownload = () => {
    setDownloading(true);
    fetch('/api/downloads/track', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        version: release.version,
        platform: release.platform,
        referrer: '/download',
      }),
    }).catch(() => {});

    const a = document.createElement('a');
    a.href = `/api/download/latest`;
    a.download = `Arial-AI-Setup-${release.version}.exe`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);

    setTimeout(() => setDownloading(false), 2000);
  };

  const specs = [
    { label: 'Latest version', value: `${release.version} (Gen 1)` },
    { label: 'Repository', value: 'github.com/alfaazkhanofficial/arial' },
    { label: 'Installer', value: `Arial-AI-Setup-${release.version}.exe · ${release.size}` },
    { label: 'Works on', value: 'Windows 10 and Windows 11 (64-bit)' },
    { label: 'Publisher', value: 'Alfaaz Khan (Arial AI)' },
    { label: 'Price', value: '100% Free — bring your own AI provider API key' },
    { label: 'Phone companion', value: 'arial-remote.alfaazkhan3617.workers.dev' },
  ];

  return (
    <PageShell
      title={`Download Arial AI Gen 1 (v${release.version}) for Windows`}
      description="Direct download for Arial AI Gen 1 on Windows 10/11. 100% free, built by Alfaaz Khan."
    >
      <PageHeader
        eyebrow={
          <>
            <Sparkles className="w-3 h-3" /> Gen 1 · v{release.version}
          </>
        }
        title={
          <>
            Download Arial AI{' '}
            <br className="hidden sm:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-white/40">
              for your Windows PC.
            </span>
          </>
        }
        subtitle="100% free, instant installer download. Built by Alfaaz Khan — connect your own API keys and talk to your desktop."
      />

      <section className="container mx-auto px-6 max-w-3xl -mt-8 mb-20 md:mb-28">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="glass-panel p-8 md:p-12 text-center relative overflow-hidden"
        >
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 rounded-2xl bg-white/[0.04] border border-white/10 flex items-center justify-center">
              <SmartImage
                src="/arial-logo.png"
                alt="Arial AI logo"
                priority
                sizes="48px"
                className="w-10 h-10 object-contain"
              />
            </div>
          </div>

          <div className="inline-flex max-w-full flex-wrap justify-center bg-white/[0.03] border border-white/10 rounded-full p-1 mb-8">
            <button
              type="button"
              onClick={() => setOs('windows')}
              className={`px-4 sm:px-6 py-2 rounded-full text-xs font-semibold tracking-wider uppercase transition-all ${
                os === 'windows' ? 'bg-white text-black shadow' : 'text-gray-400 hover:text-white'
              }`}
            >
              Windows 10 / 11
            </button>
            <button
              type="button"
              onClick={() => setOs('macos')}
              className={`px-4 sm:px-6 py-2 rounded-full text-xs font-semibold tracking-wider uppercase transition-all flex items-center gap-2 ${
                os === 'macos' ? 'bg-white text-black shadow' : 'text-gray-400 hover:text-white'
              }`}
            >
              macOS
              <span className="px-2 py-0.5 rounded-full text-[9px] font-bold bg-[#d4a853]/20 text-[#d4a853]">
                Soon
              </span>
            </button>
          </div>

          {os === 'windows' ? (
            <div>
              <button
                type="button"
                onClick={handleDirectDownload}
                className="btn-pill btn-pill-primary max-w-full !px-5 sm:!px-9 !py-3.5 sm:!py-4 !text-sm sm:!text-base mx-auto !whitespace-normal text-center"
              >
                <Download className="w-5 h-5" />
                {downloading ? `Downloading v${release.version}…` : `Get to the Future · Download v${release.version}`}
              </button>

              <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-white/50 font-mono">
                <span className="inline-flex items-center gap-1.5">
                  <Monitor className="w-3.5 h-3.5 text-emerald-400" /> {release.platform}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> {release.size} · Free
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> Direct Download
                </span>
              </div>
            </div>
          ) : (
            <div className="py-4">
              <div className="w-12 h-12 rounded-full bg-[#d4a853]/10 border border-[#d4a853]/25 flex items-center justify-center mx-auto mb-4">
                <Clock className="w-5 h-5 text-[#d4a853]" />
              </div>
              <h2 className="text-white font-semibold text-xl mb-2">macOS build is coming soon</h2>
              <p className="text-body-secondary text-sm max-w-md mx-auto mb-6">
                Windows 10 &amp; 11 is supported today. Follow @TezBuilds Community on YouTube for macOS launch updates.
              </p>
              <button
                type="button"
                onClick={() => setOs('windows')}
                className="btn-pill btn-pill-ghost"
              >
                Switch to Windows Download <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </motion.div>
      </section>

      <section className="container mx-auto px-6 max-w-3xl mb-20 md:mb-28">
        <SectionTitle
          eyebrow="Release details"
          title="What you are downloading."
          subtitle="Direct installer hosted via github.com/alfaazkhanofficial/arial."
        />
        <dl className="glass-card divide-y divide-white/[0.06] overflow-hidden">
          {specs.map((s) => (
            <div
              key={s.label}
              className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-6 px-6 md:px-8 py-4 md:py-5"
            >
              <dt className="sm:w-44 shrink-0 text-[12px] uppercase tracking-[0.14em] text-white/45 font-semibold">
                {s.label}
              </dt>
              <dd className="text-[14px] md:text-[15px] text-white/85 break-words">{s.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="container mx-auto px-6 max-w-3xl mb-20 md:mb-28">
        <SectionTitle eyebrow="Step by step" title="How to install Arial AI." />
        <ol className="space-y-4">
          {INSTALL_STEPS.map((st, idx) => (
            <li
              key={st.title}
              className="glass-card flex items-start gap-5 px-6 py-5 md:px-8 md:py-6"
            >
              <span
                className="w-9 h-9 rounded-full border border-[#d4a853]/40 text-[#d4a853] flex items-center justify-center font-bold text-sm shrink-0"
                aria-hidden="true"
              >
                {idx + 1}
              </span>
              <div>
                <h3 className="text-white font-semibold tracking-tight mb-1.5">{st.title}</h3>
                <p className="text-body-secondary text-[14px] leading-relaxed">{st.text}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="flex flex-wrap items-center justify-center gap-3 mt-10">
          <Link
            to="/guide"
            className="px-5 py-2.5 rounded-full border border-white/10 bg-white/[0.03] text-[13px] font-semibold text-gray-300 hover:text-white hover:border-white/25 transition-all"
          >
            Setup guide →
          </Link>
          <Link
            to="/remote"
            className="px-5 py-2.5 rounded-full border border-white/10 bg-white/[0.03] text-[13px] font-semibold text-gray-300 hover:text-white hover:border-white/25 transition-all"
          >
            Arial Remote →
          </Link>
          <Link
            to="/releases"
            className="px-5 py-2.5 rounded-full border border-white/10 bg-white/[0.03] text-[13px] font-semibold text-gray-300 hover:text-white hover:border-white/25 transition-all"
          >
            All releases →
          </Link>
          <a
            href="https://www.youtube.com/@TezBuilds/community"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full border border-white/10 bg-white/[0.03] text-[13px] font-semibold text-gray-300 hover:text-white hover:border-white/25 transition-all"
          >
            <Youtube className="w-3.5 h-3.5 text-[#FF0000]" /> @TezBuilds Community →
          </a>
        </div>
      </section>

      <div className="pb-12">
        <SubpageFaq items={buildDownloadFaqs(release.version)} title="Download questions, answered." eyebrow="FAQ" />
      </div>
    </PageShell>
  );
}
