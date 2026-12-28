import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  Download,
  Loader2,
  LogOut,
  Monitor,
  Plus,
  Shield,
  ShieldCheck,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { PageShell } from '../components/PageShell';
import { apiFetch, getAuthToken, setAuthToken } from '../lib/api';
import { useLatestVersion } from '../lib/useLatestRelease';

interface LicenseItem {
  id: number;
  plan_code: string;
  plan_name: string;
  status: string;
  max_devices: number;
  created_at: string;
}

interface DeviceItem {
  id: number;
  device_uuid: string;
  device_name: string;
  platform: string;
  registered_at: string;
}

interface AccountData {
  id: number;
  email: string;
  name: string;
  role: string;
  memberSince: string;
  activeLicense: LicenseItem | null;
  devices: DeviceItem[];
  deviceCount: number;
  maxDevices: number;
}

function formatDate(iso?: string | null) {
  if (!iso) return '—';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '—';
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
}

export function AccountPage() {
  const latestVersion = useLatestVersion();
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(Boolean(getAuthToken()));
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [account, setAccount] = useState<AccountData | null>(null);

  const [newDeviceName, setNewDeviceName] = useState('');
  const [addingDevice, setAddingDevice] = useState(false);
  const [confirmRemoveUuid, setConfirmRemoveUuid] = useState<string | null>(null);
  const [removingUuid, setRemovingUuid] = useState<string | null>(null);

  const loadAccount = async () => {
    const token = getAuthToken();
    if (!token) {
      setAccount(null);
      setLoading(false);
      return;
    }
    setLoading(true);
    setError('');
    try {
      const res = await apiFetch<{ success: boolean; account: AccountData }>('/api/account/me');
      setAccount(res.account);
    } catch (err) {
      setAuthToken(null);
      setAccount(null);
      setError(err instanceof Error ? err.message : 'Session expired. Please sign in again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAccount();
  }, []);

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      const endpoint = mode === 'login' ? '/api/auth/login' : '/api/auth/register';
      const payload = mode === 'login' ? { email, password } : { name, email, password };
      const res = await apiFetch<{ success: boolean; token: string }>(endpoint, {
        method: 'POST',
        body: JSON.stringify(payload),
      });
      setAuthToken(res.token);
      await loadAccount();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Authentication failed.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleSignOut = () => {
    setAuthToken(null);
    setAccount(null);
    setError('');
  };

  const handleAddDevice = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDeviceName.trim()) return;
    setAddingDevice(true);
    setError('');
    try {
      const res = await apiFetch<{ success: boolean; devices: DeviceItem[] }>(
        '/api/account/devices/register',
        {
          method: 'POST',
          body: JSON.stringify({ deviceName: newDeviceName.trim(), platform: 'Windows 11 x64' }),
        }
      );
      setAccount((prev) =>
        prev ? { ...prev, devices: res.devices, deviceCount: res.devices.length } : prev
      );
      setNewDeviceName('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not add device.');
    } finally {
      setAddingDevice(false);
    }
  };

  const handleRemoveDevice = async (uuid: string) => {
    if (confirmRemoveUuid !== uuid) {
      setConfirmRemoveUuid(uuid);
      return;
    }
    setRemovingUuid(uuid);
    setError('');
    try {
      const res = await apiFetch<{ success: boolean; devices: DeviceItem[] }>(
        '/api/account/devices/remove',
        {
          method: 'POST',
          body: JSON.stringify({ deviceUuid: uuid }),
        }
      );
      setAccount((prev) =>
        prev ? { ...prev, devices: res.devices, deviceCount: res.devices.length } : prev
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not remove device.');
    } finally {
      setRemovingUuid(null);
      setConfirmRemoveUuid(null);
    }
  };

  if (loading) {
    return (
      <PageShell title="Account — Arial AI" noIndex>
        <div className="container mx-auto px-6 max-w-3xl flex justify-center py-24">
          <Loader2 className="w-7 h-7 text-white/40 animate-spin" />
        </div>
      </PageShell>
    );
  }

  if (!account) {
    return (
      <PageShell title="Account — Arial AI" description="Sign in or create your free Arial AI account." noIndex>
        <div className="container mx-auto px-6 max-w-md">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="glass-panel p-8 md:p-10"
          >
            <div className="text-center mb-6">
              <Shield className="w-10 h-10 text-white/25 mx-auto mb-5" />
              <h1 className="headline-section text-2xl md:text-3xl mb-2">Your Arial account</h1>
              <p className="text-body-secondary text-sm">
                Sign in or create a free account to manage your Arial AI Gen 1 devices.
              </p>
            </div>

            <div className="flex bg-white/[0.03] border border-white/10 rounded-full p-1 mb-6">
              <button
                type="button"
                onClick={() => {
                  setMode('login');
                  setError('');
                }}
                className={`flex-1 py-2 rounded-full text-xs font-semibold transition-all ${
                  mode === 'login' ? 'bg-white text-black' : 'text-white/60 hover:text-white'
                }`}
              >
                Sign in
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode('register');
                  setError('');
                }}
                className={`flex-1 py-2 rounded-full text-xs font-semibold transition-all ${
                  mode === 'register' ? 'bg-white text-black' : 'text-white/60 hover:text-white'
                }`}
              >
                Create account
              </button>
            </div>

            <form onSubmit={handleAuthSubmit} className="space-y-4">
              {mode === 'register' && (
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.14em] text-white/50 font-semibold mb-1.5">
                    Full name
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full rounded-xl border border-white/15 bg-black/40 px-4 py-3 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-white/40"
                  />
                </div>
              )}

              <div>
                <label className="block text-[11px] uppercase tracking-[0.14em] text-white/50 font-semibold mb-1.5">
                  Email address
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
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
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-xl border border-white/15 bg-black/40 px-4 py-3 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-white/40"
                />
              </div>

              {error && <p className="text-red-400 text-xs leading-relaxed">{error}</p>}

              <button
                type="submit"
                disabled={submitting}
                className="btn-pill btn-pill-primary w-full disabled:opacity-60 mt-2"
              >
                {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
                {mode === 'login' ? 'Sign in' : 'Create free account'}
              </button>
            </form>

            <div className="mt-8 pt-6 border-t border-white/[0.08] flex flex-wrap justify-center gap-4 text-[13px] font-medium">
              <Link to="/download" className="text-white/60 hover:text-white inline-flex items-center gap-1 transition-colors">
                Get to the Future <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link to="/admin" className="text-white/60 hover:text-white inline-flex items-center gap-1 transition-colors">
                Admin <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </motion.div>
        </div>
      </PageShell>
    );
  }

  return (
    <PageShell title="Account — Arial AI" description="Manage your Arial AI Gen 1 account and devices." noIndex>
      <div className="w-full max-w-[1400px] mx-auto px-6 lg:px-12 pb-12 pt-6">
        <header className="glass-card relative overflow-hidden p-8 md:p-10 mb-8 flex flex-col md:flex-row items-center md:items-start justify-between gap-6 border border-white/[0.08]">
          <div className="flex flex-col md:flex-row items-center md:items-start gap-6 relative z-10 text-center md:text-left min-w-0">
            <div className="w-20 h-20 rounded-full bg-white/[0.06] border-4 border-white/[0.08] shadow-2xl flex items-center justify-center text-white/70 text-2xl font-semibold shrink-0">
              {(account.name || account.email || '?')[0].toUpperCase()}
            </div>
            <div className="min-w-0 flex flex-col justify-center pt-1 md:pt-2">
              <h1 className="text-3xl font-bold tracking-tight text-white mb-1 truncate">
                {account.name}
              </h1>
              <p className="text-white/40 text-base truncate">{account.email}</p>
              <div className="mt-4 flex flex-wrap items-center justify-center md:justify-start gap-3">
                <span className="tag-subtle border-emerald-500/20 text-emerald-400 bg-emerald-500/10">
                  {account.activeLicense ? account.activeLicense.plan_name : 'Arial AI Gen 1 (Free)'}
                </span>
                <span className="text-white/30 text-xs">
                  Member since {formatDate(account.memberSince)}
                </span>
              </div>
            </div>
          </div>

          <div className="relative z-10 shrink-0 flex flex-wrap items-center gap-3">
            {account.role === 'admin' && (
              <Link to="/admin" className="btn-pill btn-pill-primary !h-10 !px-4 text-sm">
                <ShieldCheck className="w-4 h-4" /> Admin Console
              </Link>
            )}
            <button
              type="button"
              onClick={handleSignOut}
              className="btn-pill btn-pill-ghost !h-10 !px-4 text-sm"
            >
              <LogOut className="w-4 h-4" />
              <span>Sign out</span>
            </button>
          </div>
        </header>

        {error && (
          <div className="mb-6 p-4 rounded-2xl bg-red-500/[0.08] border border-red-500/20 text-red-300 text-sm">
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7">
            <section className="glass-panel p-6 md:p-8 border-emerald-500/20">
              <div className="flex items-center gap-2 mb-3 text-emerald-400 text-[11px] font-bold tracking-[0.15em] uppercase">
                <CheckCircle2 className="w-4 h-4" /> Free Access Active
              </div>
              <div className="flex flex-wrap items-center gap-3 mb-2">
                <h2 className="headline-section text-2xl md:text-3xl">
                  Arial AI Gen 1 (Free)
                </h2>
                <span className="tag-subtle">
                  <Sparkles className="w-3 h-3 text-[#d4a853]" /> v{latestVersion}
                </span>
              </div>
              <p className="text-body-secondary text-sm mb-7 max-w-2xl">
                Arial AI is free for everyone. Download the Windows installer, connect your API key, and manage your devices here.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link to="/download" className="btn-pill btn-pill-primary">
                  <Download className="w-4 h-4" /> Get to the Future
                </Link>
                <Link to="/guide" className="btn-pill btn-pill-ghost">
                  Setup guide
                </Link>
              </div>
            </section>
          </div>

          <div className="lg:col-span-5">
            <section className="glass-panel p-6 md:p-8">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2.5">
                  <Monitor className="w-4 h-4 text-[#d4a853]" />
                  <h3 className="text-white font-semibold tracking-tight">Registered Devices</h3>
                </div>
                <span className="text-white/40 text-xs font-semibold uppercase tracking-wider tabular-nums bg-white/[0.04] px-2 py-1 rounded-md">
                  {account.deviceCount} / {account.maxDevices}
                </span>
              </div>

              {account.devices.length === 0 ? (
                <p className="text-white/35 text-sm mb-5">
                  No devices registered yet. Add your Windows PC below.
                </p>
              ) : (
                <ul className="divide-y divide-white/[0.06] -my-2 mb-5">
                  {account.devices.map((dev) => (
                    <li key={dev.device_uuid} className="flex items-center justify-between gap-4 py-4">
                      <div className="min-w-0">
                        <p className="text-white text-sm font-medium truncate">{dev.device_name}</p>
                        <p className="text-white/30 text-xs mt-0.5">
                          {dev.platform} · Added {formatDate(dev.registered_at)}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleRemoveDevice(dev.device_uuid)}
                        onBlur={() => setConfirmRemoveUuid(null)}
                        disabled={removingUuid === dev.device_uuid}
                        className={`flex items-center justify-center h-8 rounded-full border transition-colors shrink-0 disabled:opacity-50 ${
                          confirmRemoveUuid === dev.device_uuid
                            ? 'text-red-400 border-red-500/40 bg-red-500/10 px-3 gap-1.5'
                            : 'w-8 text-white/40 border-white/10 hover:text-white hover:border-white/25'
                        }`}
                        title="Remove device"
                      >
                        {removingUuid === dev.device_uuid ? (
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        ) : (
                          <Trash2 className="w-3.5 h-3.5" />
                        )}
                        {confirmRemoveUuid === dev.device_uuid && (
                          <span className="text-xs font-semibold">Confirm?</span>
                        )}
                      </button>
                    </li>
                  ))}
                </ul>
              )}

              {account.deviceCount < account.maxDevices && (
                <form onSubmit={handleAddDevice} className="flex gap-2 pt-3 border-t border-white/[0.06]">
                  <input
                    type="text"
                    value={newDeviceName}
                    onChange={(e) => setNewDeviceName(e.target.value)}
                    placeholder="PC name (e.g. MY-WINDOWS-PC)"
                    className="min-w-0 flex-1 rounded-xl border border-white/15 bg-black/40 px-3 py-2 text-xs text-white placeholder:text-white/30 focus:outline-none focus:border-white/35"
                  />
                  <button
                    type="submit"
                    disabled={addingDevice || !newDeviceName.trim()}
                    className="btn-pill btn-pill-ghost !h-9 !px-3 text-xs shrink-0"
                  >
                    {addingDevice ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Plus className="w-3.5 h-3.5" />}
                    Add
                  </button>
                </form>
              )}
            </section>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
