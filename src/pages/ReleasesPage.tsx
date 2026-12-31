import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, Clock, Download, Eye, History, Layers, Loader2 } from 'lucide-react';
import { PageHeader, PageShell } from '../components/PageShell';
import { apiFetch } from '../lib/api';

interface ReleaseBuild {
  id: number;
  version: string;
  release_date: string;
  title: string;
  summary: string;
  download_url: string;
  size: string;
  platform: string;
  is_latest: number;
}

export function ReleasesPage() {
  const [tab, setTab] = useState<'windows' | 'macos'>('windows');
  const [builds, setBuilds] = useState<ReleaseBuild[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiFetch<{ success: boolean; releases: ReleaseBuild[] }>('/api/releases')
      .then((res) => setBuilds(res.releases || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const trackDownload = (version: string) => {
    fetch('/api/downloads/track', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        version,
        platform: 'Windows 10/11 x64',
        referrer: '/releases',
      }),
    }).catch(() => {});
  };

  return (
    <PageShell
      title="Arial AI Releases — Gen 1 Windows Builds"
      description="Actual Arial AI Gen 1 builds published by Alfaaz Khan."
    >
      <PageHeader
        eyebrow={
          <>
            <Layers className="w-3 h-3" /> Releases
          </>
        }
        title={
          <>
            Version Repository.{' '}
            <br className="hidden sm:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-white/40">
              Every build we ship.
            </span>
          </>
        }
        subtitle="Official Arial AI Gen 1 builds managed directly from the Admin dashboard and hosted on GitHub Releases."
      >
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 flex flex-wrap justify-center gap-4"
        >
          <div className="inline-flex bg-white/[0.03] border border-white/10 rounded-full p-1 backdrop-blur-md">
            <button
              type="button"
              onClick={() => setTab('windows')}
              className={`px-6 py-2.5 rounded-full text-xs font-semibold tracking-wider uppercase transition-all duration-300 ${
                tab === 'windows' ? 'bg-white text-black shadow-lg' : 'text-gray-400 hover:text-white'
              }`}
            >
              Windows Builds
            </button>
            <button
              type="button"
              onClick={() => setTab('macos')}
              className={`px-6 py-2.5 rounded-full text-xs font-semibold tracking-wider uppercase transition-all duration-300 flex items-center gap-2 ${
                tab === 'macos' ? 'bg-white text-black shadow-lg' : 'text-gray-400 hover:text-white'
              }`}
            >
              macOS Builds
              <span
                className={`px-2 py-0.5 rounded-full text-[9px] font-bold tracking-widest ${
                  tab === 'macos' ? 'bg-black/15 text-black' : 'bg-[#d4a853]/15 text-[#d4a853]'
                }`}
              >
                Soon
              </span>
            </button>
          </div>

          <Link to="/changelog" className="btn-pill btn-pill-ghost">
            <History className="w-4 h-4" /> View Changelog
          </Link>
        </motion.div>
      </PageHeader>

      <section className="container mx-auto px-6 max-w-4xl">
        <AnimatePresence mode="wait">
          {tab === 'windows' ? (
            <motion.div
              key="windows"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              {loading ? (
                <div className="flex justify-center py-16">
                  <Loader2 className="w-6 h-6 text-white/30 animate-spin" />
                </div>
              ) : builds.length === 0 ? (
                <div className="glass-panel p-12 text-center text-white/50 text-sm">
                  No releases published yet. Publish a release from the Admin page.
                </div>
              ) : (
                builds.map((b, idx) => (
                  <motion.div
                    key={b.id}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-40px' }}
                    transition={{ duration: 0.6, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                    className={`glass-panel p-8 md:p-10 relative overflow-hidden ${
                      b.is_latest === 1 ? 'border-white/20 shadow-[0_30px_90px_-30px_rgba(255,255,255,0.12)]' : ''
                    }`}
                  >
                    <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
                      <div className="flex-1">
                        <div className="flex flex-wrap items-center gap-3 mb-4">
                          <span className="font-mono text-2xl md:text-3xl font-bold text-white tracking-tight">
                            v{b.version}
                          </span>
                          {(b.is_latest === 1 || idx === 0) && (
                            <span className="tag-subtle border-emerald-500/30 bg-emerald-500/10 text-emerald-400">
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" /> Latest
                            </span>
                          )}
                          <span className="text-xs font-semibold uppercase tracking-widest text-white/35">
                            {b.release_date}
                          </span>
                        </div>
                        <h3 className="text-lg md:text-xl font-semibold text-white tracking-tight mb-3">
                          {b.title}
                        </h3>
                        <p className="text-body-secondary text-sm leading-relaxed mb-6">{b.summary}</p>
                        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-mono text-white/40">
                          <span>Platform: {b.platform}</span>
                          <span>File Size: {b.size}</span>
                        </div>
                      </div>

                      <div className="shrink-0 flex flex-col gap-3 md:items-end">
                        <a
                          href={`/api/download/${encodeURIComponent(b.version)}`}
                          download={`Arial-AI-Setup-${b.version}.exe`}
                          onClick={() => trackDownload(b.version)}
                          className={`btn-pill text-xs ${
                            b.is_latest === 1 || idx === 0 ? 'btn-pill-primary' : 'btn-pill-ghost'
                          }`}
                        >
                          <Download className="w-3.5 h-3.5" /> Get to the Future
                        </a>
                      </div>
                    </div>
                  </motion.div>
                ))
              )}

              <div className="flex items-start gap-3 px-6 py-4 rounded-2xl bg-white/[0.02] border border-white/[0.06]">
                <Eye className="w-4 h-4 text-white/35 shrink-0 mt-0.5" />
                <p className="text-xs text-white/45 leading-relaxed">
                  Releases are published directly by Alfaaz Khan via the Admin console and hosted on{' '}
                  <a
                    href="https://github.com/alfaazkhanofficial/arial/releases"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white/75 underline"
                  >
                    github.com/alfaazkhanofficial/arial/releases
                  </a>
                  .
                </p>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="macos"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
              className="glass-panel p-12 md:p-16 text-center"
            >
              <div className="w-16 h-16 rounded-full bg-[#d4a853]/10 border border-[#d4a853]/25 flex items-center justify-center mx-auto mb-8">
                <Clock className="w-7 h-7 text-[#d4a853]" />
              </div>
              <span className="tag-subtle mb-4">Coming Soon</span>
              <h2 className="headline-section text-3xl md:text-4xl mt-4 mb-4">
                macOS Build — In Progress
              </h2>
              <p className="text-body-secondary text-sm md:text-base max-w-md mx-auto mb-10">
                The macOS build is in development. Windows 10/11 is supported today — follow @TezBuilds for updates.
              </p>
              <button
                type="button"
                onClick={() => setTab('windows')}
                className="btn-pill btn-pill-primary"
              >
                <ArrowLeft className="w-4 h-4" /> Back to Windows Builds
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </section>
    </PageShell>
  );
}
