import { useEffect, useState } from 'react';
import { apiFetch } from './api';

const FALLBACK_VERSION = '3.1.27';
const RELEASE_CHANGE_EVENT = 'arial-release-change';

let cachedVersion: string | null = null;
let inflight: Promise<string> | null = null;

async function fetchLatestVersion(): Promise<string> {
  if (cachedVersion) return cachedVersion;
  if (!inflight) {
    inflight = apiFetch<{ success: boolean; release?: { version?: string } }>('/api/releases/latest')
      .then((res) => {
        const ver = res.release?.version?.trim();
        if (ver) {
          cachedVersion = ver;
          return ver;
        }
        return FALLBACK_VERSION;
      })
      .catch(() => FALLBACK_VERSION)
      .finally(() => {
        inflight = null;
      });
  }
  return inflight;
}

export function notifyLatestReleaseChanged() {
  cachedVersion = null;
  inflight = null;
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(RELEASE_CHANGE_EVENT));
  }
}

export function useLatestVersion(): string {
  const [version, setVersion] = useState<string>(cachedVersion || FALLBACK_VERSION);

  useEffect(() => {
    let active = true;
    const load = () => {
      fetchLatestVersion().then((ver) => {
        if (active) setVersion(ver);
      });
    };
    load();

    const onReleaseChange = () => {
      cachedVersion = null;
      load();
    };
    window.addEventListener(RELEASE_CHANGE_EVENT, onReleaseChange);
    return () => {
      active = false;
      window.removeEventListener(RELEASE_CHANGE_EVENT, onReleaseChange);
    };
  }, []);

  return version;
}
