import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Activity,
  Download,
  Eye,
  Layers,
  Loader2,
  LogOut,
  Monitor,
  Plus,
  RefreshCw,
  ShieldCheck,
  Trash2,
  Users,
} from 'lucide-react';
import { PageShell } from '../components/PageShell';
import { apiFetch, getAuthToken, setAuthToken } from '../lib/api';
import { notifyLatestReleaseChanged } from '../lib/useLatestRelease';

interface AdminStats {
  totalDownloads: number;
  downloadsToday: number;
  totalVisits: number;
  totalUsers: number;
  totalDevices: number;
  totalReleases: number;
}

interface ReleaseRow {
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

interface OverviewResponse {
  success: boolean;
  stats: AdminStats;
  downloadsByVersion: Array<{ version: string; count: number }>;
  recentDownloads: Array<{ id: number; version: string; platform: string; referrer: string; created_at: string }>;
  visitsByPath: Array<{ path: string; count: number }>;
  users: Array<{ id: number; name: string; email: string; role: string; created_at: string }>;
  devices: Array<{ id: number; device_name: string; platform: string; registered_at: string; user_email: string }>;
  releases: ReleaseRow[];
}

export function AdminPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [loggingIn, setLoggingIn] = useState(false);

  const [loading, setLoading] = useState(Boolean(getAuthToken()));
  const [overview, setOverview] = useState<OverviewResponse | null>(null);

  const [version, setVersion] = useState('');
  const [releaseDate, setReleaseDate] = useState('');
  const [title, setTitle] = useState('');
  const [summary, setSummary] = useState('');
  const [downloadUrl, setDownloadUrl] = useState('');
  const [size, setSize] = useState('429MB');
  const [platform, setPlatform] = useState('Windows 10/11 x64');
  const [isLatest, setIsLatest] = useState(true);
  const [creatingRelease, setCreatingRelease] = useState(false);
  const [releaseMsg, setReleaseMsg] = useState('');

  const loadOverview = async () => {
    const token = getAuthToken();
    if (!token) {
      setOverview(null);
      setLoading(false);
      return;
    }
    setLoading(true);
    try {
      const data = await apiFetch<OverviewResponse>('/api/admin/overview');
      setOverview(data);
      setAuthError('');
    } catch {
      setOverview(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOverview();
  }, []);

  const handleAdminLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoggingIn(true);
    setAuthError('');
    try {
      const res = await apiFetch<{ success: boolean; token: string }>('/api/admin/login', {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      });
      setAuthToken(res.token);
      await loadOverview();
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Invalid administrator credentials.');
    } finally {
      setLoggingIn(false);
    }
  };

  const handleCreateRelease = async (e: React.FormEvent) => {
    e.preventDefault();
    setCreatingRelease(true);
    setReleaseMsg('');
    try {
      await apiFetch('/api/admin/releases', {
        method: 'POST',
        body: JSON.stringify({
          version,
          releaseDate,
          title,
          summary,
          downloadUrl,
          size,
          platform,
          isLatest,
        }),
      });
      setVersion('');
      setTitle('');
      setSummary('');
      setReleaseMsg('Release published successfully.');
      notifyLatestReleaseChanged();
      await loadOverview();
    } catch (err) {
      setReleaseMsg(err instanceof Error ? err.message : 'Failed to create release.');
    } finally {
      setCreatingRelease(false);
    }
  };

  const handleDeleteRelease = async (id: number) => {
    try {
      await apiFetch(`/api/admin/releases/${id}`, { method: 'DELETE' });
      notifyLatestReleaseChanged();
      await loadOverview();
    } catch {
      // ignore
    }
  };

  const handleLogout = () => {
    setAuthToken(null);
    setOverview(null);
  };

  if (loading) {
    return (
      <PageShell title="Admin — Arial AI" noIndex>
        <div className="container mx-auto px-6 max-w-3xl flex justify-center py-24">
          <Loader2 className="w-7 h-7 text-white/40 animate-spin" />
        </div>
      </PageShell>
    );
  }

  if (!overview) {
    return (
      <PageShell title="Admin Sign In — Arial AI" description="Administrator console for Alfaaz Khan." noIndex>
        <div className="container mx-auto px-6 max-w-md">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-panel p-8 md:p-10"
          >
            <div className="text-center mb-7">
              <ShieldCheck className="w-10 h-10 text-[#d4a853] mx-auto mb-4" />
              <h1 className="headline-section text-2xl md:text-3xl mb-2">Admin Console</h1>
              <p className="text-body-secondary text-sm">
                Sign in with your administrator credentials to view analytics and publish releases.
              </p>
            </div>

            <form onSubmit={handleAdminLogin} className="space-y-4">
              <div>
                <label className="block text-[11px] uppercase tracking-[0.14em] text-white/50 font-semibold mb-1.5">
                  Admin Email
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter admin email"
                  className="w-full rounded-xl border border-white/15 bg-black/40 px-4 py-3 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-white/40"
                />
              </div>
              <div>
                <label className="block text-[11px] uppercase tracking-[0.14em] text-white/50 font-semibold mb-1.5">
                  Password
                </label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password"
                  className="w-full rounded-xl border border-white/15 bg-black/40 px-4 py-3 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-white/40"
                />
              </div>
              {authError && <p className="text-xs text-red-400">{authError}</p>}
              <button
                type="submit"
                disabled={loggingIn}
                className="btn-pill btn-pill-primary w-full mt-2"
              >
                {loggingIn && <Loader2 className="w-4 h-4 animate-spin" />}
                Sign in to Admin
              </button>
            </form>
          </motion.div>
        </div>
      </PageShell>
    );
  }

  const statCards = [
    { label: 'Total Downloads', value: overview.stats.totalDownloads, icon: Download },
    { label: 'Downloads Today', value: overview.stats.downloadsToday, icon: Activity },
    { label: 'Total Page Visits', value: overview.stats.totalVisits, icon: Eye },
    { label: 'Registered Users', value: overview.stats.totalUsers, icon: Users },
    { label: 'Registered Devices', value: overview.stats.totalDevices, icon: Monitor },
    { label: 'Published Releases', value: overview.stats.totalReleases, icon: Layers },
  ];

  return (
    <PageShell title="Admin Dashboard — Arial AI" noIndex>
      <div className="w-full max-w-[1400px] mx-auto px-6 lg:px-12 pb-16">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div>
            <span className="tag-subtle mb-3">
              <ShieldCheck className="w-3 h-3 text-[#d4a853]" /> Alfaaz Khan · Admin
            </span>
            <h1 className="headline-section text-3xl md:text-4xl mt-3">Arial AI Control Center</h1>
          </div>
          <div className="flex items-center gap-3">
            <button type="button" onClick={loadOverview} className="btn-pill btn-pill-ghost !h-10 !px-4 text-sm">
              <RefreshCw className="w-4 h-4" /> Refresh
            </button>
            <button type="button" onClick={handleLogout} className="btn-pill btn-pill-ghost !h-10 !px-4 text-sm">
              <LogOut className="w-4 h-4" /> Sign out
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-10">
          {statCards.map((c) => (
            <div key={c.label} className="glass-panel p-5">
              <c.icon className="w-4 h-4 text-[#d4a853] mb-3" />
              <div className="text-3xl font-bold text-white tabular-nums">{c.value}</div>
              <div className="text-xs text-white/45 mt-1">{c.label}</div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-10">
          <div className="lg:col-span-5 glass-panel p-6 md:p-8">
            <h2 className="text-white font-semibold text-lg mb-1">Publish New Release</h2>
            <p className="text-xs text-white/45 mb-6">
              Releases created here appear immediately on /releases and /changelog.
            </p>
            <form onSubmit={handleCreateRelease} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  required
                  value={version}
                  onChange={(e) => setVersion(e.target.value)}
                  placeholder="Version (e.g. 3.1.28)"
                  className="rounded-xl border border-white/15 bg-black/40 px-3.5 py-2.5 text-sm text-white placeholder:text-white/30"
                />
                <input
                  type="text"
                  value={releaseDate}
                  onChange={(e) => setReleaseDate(e.target.value)}
                  placeholder="Date (e.g. Dec 29, 2026)"
                  className="rounded-xl border border-white/15 bg-black/40 px-3.5 py-2.5 text-sm text-white placeholder:text-white/30"
                />
              </div>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Release title"
                className="w-full rounded-xl border border-white/15 bg-black/40 px-3.5 py-2.5 text-sm text-white placeholder:text-white/30"
              />
              <textarea
                required
                rows={3}
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
                placeholder="What changed in this release..."
                className="w-full rounded-xl border border-white/15 bg-black/40 px-3.5 py-2.5 text-sm text-white placeholder:text-white/30"
              />
              <input
                type="url"
                value={downloadUrl}
                onChange={(e) => setDownloadUrl(e.target.value)}
                placeholder="Installer URL (e.g. https://github.com/alfaazkhanofficial/Arial/releases/latest/download/ARIAL-Setup-3.1.28.exe)"
                className="w-full rounded-xl border border-white/15 bg-black/40 px-3.5 py-2.5 text-xs font-mono text-white placeholder:text-white/30"
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  value={size}
                  onChange={(e) => setSize(e.target.value)}
                  placeholder="Size (429MB)"
                  className="rounded-xl border border-white/15 bg-black/40 px-3.5 py-2.5 text-sm text-white"
                />
                <input
                  type="text"
                  value={platform}
                  onChange={(e) => setPlatform(e.target.value)}
                  placeholder="Platform"
                  className="rounded-xl border border-white/15 bg-black/40 px-3.5 py-2.5 text-sm text-white"
                />
              </div>
              <label className="flex items-center gap-2 text-xs text-white/75 cursor-pointer">
                <input
                  type="checkbox"
                  checked={isLatest}
                  onChange={(e) => setIsLatest(e.target.checked)}
                />
                Mark as latest release
              </label>
              {releaseMsg && <p className="text-xs text-emerald-400">{releaseMsg}</p>}
              <button type="submit" disabled={creatingRelease} className="btn-pill btn-pill-primary w-full">
                {creatingRelease ? <Loader2 className="w-4 h-4 animate-spin" /> : <Plus className="w-4 h-4" />}
                Publish Release
              </button>
            </form>
          </div>

          <div className="lg:col-span-7 glass-panel p-6 md:p-8">
            <h2 className="text-white font-semibold text-lg mb-5">Published Releases</h2>
            <div className="space-y-3">
              {overview.releases.map((r) => (
                <div
                  key={r.id}
                  className="flex items-start justify-between gap-4 p-4 rounded-2xl border border-white/[0.08] bg-white/[0.02]"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2.5 mb-1">
                      <span className="font-mono font-bold text-white">v{r.version}</span>
                      {r.is_latest === 1 && (
                        <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400">
                          Latest
                        </span>
                      )}
                      <span className="text-xs text-white/40">{r.release_date}</span>
                    </div>
                    <p className="text-sm font-medium text-white/90">{r.title}</p>
                    <p className="text-xs text-white/50 mt-1 line-clamp-2">{r.summary}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDeleteRelease(r.id)}
                    className="p-2 rounded-lg text-white/40 hover:text-red-400 hover:bg-red-500/10 transition-colors shrink-0"
                    title="Delete release"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="glass-panel p-6 md:p-8">
            <h2 className="text-white font-semibold text-lg mb-4">Recent Downloads</h2>
            {overview.recentDownloads.length === 0 ? (
              <p className="text-sm text-white/40">No downloads recorded yet.</p>
            ) : (
              <ul className="divide-y divide-white/[0.06] text-xs">
                {overview.recentDownloads.map((d) => (
                  <li key={d.id} className="py-3 flex justify-between gap-4">
                    <span className="font-mono text-white">
                      v{d.version} · {d.platform}
                    </span>
                    <span className="text-white/40">
                      {new Date(d.created_at).toLocaleString()}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="glass-panel p-6 md:p-8">
            <h2 className="text-white font-semibold text-lg mb-4">Top Pages &amp; Users</h2>
            <div className="space-y-6">
              <div>
                <p className="text-xs uppercase tracking-wider text-white/40 font-semibold mb-2">Page Visits</p>
                <ul className="divide-y divide-white/[0.06] text-xs">
                  {overview.visitsByPath.map((v) => (
                    <li key={v.path} className="py-2 flex justify-between">
                      <span className="font-mono text-white/80">{v.path}</span>
                      <span className="text-white font-semibold tabular-nums">{v.count}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-white/40 font-semibold mb-2">
                  Users ({overview.users.length})
                </p>
                <ul className="divide-y divide-white/[0.06] text-xs">
                  {overview.users.map((u) => (
                    <li key={u.id} className="py-2 flex justify-between">
                      <span className="text-white/85">
                        {u.name} ({u.email})
                      </span>
                      <span className="uppercase text-[10px] text-white/40">{u.role}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
