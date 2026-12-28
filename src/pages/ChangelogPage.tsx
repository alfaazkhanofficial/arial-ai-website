import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Download, History, Loader2 } from 'lucide-react';
import { PageHeader, PageShell } from '../components/PageShell';
import { apiFetch } from '../lib/api';

interface ReleaseBuild {
  id: number;
  version: string;
  release_date: string;
  title: string;
  summary: string;
  download_url: string;
  is_latest: number;
}

export function ChangelogPage() {
  const [releases, setReleases] = useState<ReleaseBuild[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiFetch<{ success: boolean; releases: ReleaseBuild[] }>('/api/releases')
      .then((res) => setReleases(res.releases || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <PageShell
      title="Arial AI Changelog — Gen 1 Release Notes"
      description="Release notes for Arial AI Gen 1 builds."
    >
      <PageHeader
        eyebrow={
          <>
            <History className="w-3 h-3" /> Changelog
          </>
        }
        title={
          <>
            Always moving.
            <br className="hidden sm:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-white/40">
              Here’s the proof.
            </span>
          </>
        }
        subtitle="Real updates published directly from the Arial AI Admin panel."
      >
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-wrap gap-4 justify-center mt-10"
        >
          <Link to="/download" className="btn-pill btn-pill-primary">
            <Download className="w-4 h-4" /> Get to the Future
          </Link>
          <Link to="/releases" className="btn-pill btn-pill-ghost">
            All Releases <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </PageHeader>

      <section className="container mx-auto px-6 max-w-4xl">
        {loading ? (
          <div className="flex justify-center py-16">
            <Loader2 className="w-6 h-6 text-white/30 animate-spin" />
          </div>
        ) : (
          <div className="relative pl-6 md:pl-10 border-l border-white/10 space-y-16">
            {releases.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.7, delay: idx * 0.05 }}
                className="relative"
              >
                <span
                  aria-hidden="true"
                  className={`absolute -left-[31px] md:-left-[47px] top-1.5 w-3 h-3 rounded-full border-2 ${
                    item.is_latest === 1
                      ? 'bg-emerald-400 border-emerald-400 shadow-[0_0_20px_rgba(52,211,153,0.8)]'
                      : 'bg-black border-white/30'
                  }`}
                />
                <div className="flex flex-wrap items-center gap-3 mb-4">
                  <span className="font-mono text-sm font-bold text-white px-3 py-1 rounded-full bg-white/[0.06] border border-white/10">
                    v{item.version}
                  </span>
                  <span className="text-xs font-semibold uppercase tracking-widest text-white/40">
                    {item.release_date}
                  </span>
                  {item.is_latest === 1 && (
                    <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-emerald-400 bg-emerald-500/10 border border-emerald-500/25 px-2.5 py-0.5 rounded-full">
                      Latest
                    </span>
                  )}
                </div>
                <div className="glass-panel p-7 md:p-9">
                  <h2 className="text-xl md:text-2xl font-bold text-white tracking-tight mb-3">
                    {item.title}
                  </h2>
                  <p className="text-body-secondary text-sm md:text-base leading-relaxed">
                    {item.summary}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </section>
    </PageShell>
  );
}
