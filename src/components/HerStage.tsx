import { useEffect, useRef, useState } from 'react';

export const HER_LOOKS = [
  {
    id: 'waves',
    label: 'Wavy hair',
    poster: '/assets/her-waves-ylpSr2Zz.webp',
    video: { lg: '/assets/her-waves-960-CFQY8AUe.mp4', sm: '/assets/her-waves-640-CbRL8J5q.mp4' },
  },
  {
    id: 'silk',
    label: 'Straight hair',
    poster: '/assets/her-silk-By6Lg5o_.webp',
    video: { lg: '/assets/her-silk-960-SghgD0tn.mp4', sm: '/assets/her-silk-640-eBGXmJdl.mp4' },
  },
  {
    id: 'bob',
    label: 'Short bob',
    poster: '/assets/her-bob-Cj73I4Mv.webp',
    video: { lg: '/assets/her-bob-960-DHW2DkIe.mp4', sm: '/assets/her-bob-640-B9H7riQe.mp4' },
  },
];

const getLook = (id: string) => HER_LOOKS.find((l) => l.id === id) || HER_LOOKS[0];
const SWAP_MS = 1800;
const REDUCED_SWAP_MS = 700;
const PLAYBACK_RATE = 0.8;
const VIDEO_WAIT_MS = 1400;

const isReducedMotion = () =>
  typeof window !== 'undefined' &&
  !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

const isLowBandwidth = () => {
  try {
    const conn = (navigator as unknown as { connection?: { saveData?: boolean; effectiveType?: string } })?.connection;
    return !!(conn && (conn.saveData || /(^|-)2g$/.test(conn.effectiveType || '')));
  } catch {
    return false;
  }
};

function HerLayer({
  lookId,
  priority,
  videoSize,
  playing,
  waitForVideo,
  onReady,
  onFailed,
}: {
  lookId: string;
  priority: boolean;
  videoSize: 'sm' | 'lg' | null;
  playing: boolean;
  waitForVideo: boolean;
  onReady: () => void;
  onFailed: () => void;
}) {
  const look = getLook(lookId);
  const imgRef = useRef<HTMLImageElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [imgLoaded, setImgLoaded] = useState(false);
  const [videoPlaying, setVideoPlaying] = useState(false);
  const notifiedRef = useRef(false);
  const callbacksRef = useRef({ onReady, onFailed });
  callbacksRef.current = { onReady, onFailed };

  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      setImgLoaded(true);
    }
  }, []);

  useEffect(() => {
    if (!imgLoaded || notifiedRef.current) return;
    const notify = () => {
      if (!notifiedRef.current) {
        notifiedRef.current = true;
        callbacksRef.current.onReady?.();
      }
    };
    if (!waitForVideo || !videoSize || videoPlaying) {
      notify();
      return;
    }
    const timer = setTimeout(notify, VIDEO_WAIT_MS);
    return () => clearTimeout(timer);
  }, [imgLoaded, videoPlaying, waitForVideo, videoSize]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (playing) {
      video.playbackRate = PLAYBACK_RATE;
      const p = video.play();
      if (p && typeof p.catch === 'function') p.catch(() => {});
    } else {
      video.pause();
    }
  }, [playing, videoSize]);

  return (
    <>
      <img
        ref={imgRef}
        src={look.poster}
        alt=""
        width={1280}
        height={720}
        decoding="async"
        fetchPriority={priority ? 'high' : 'auto'}
        draggable={false}
        className="her-media"
        onLoad={() => setImgLoaded(true)}
        onError={() => callbacksRef.current.onFailed?.()}
      />
      {videoSize && (
        <video
          ref={videoRef}
          className={`her-media her-video${videoPlaying ? ' is-on' : ''}`}
          src={look.video[videoSize]}
          poster={look.poster}
          muted
          loop
          playsInline
          autoPlay={playing}
          preload="auto"
          disablePictureInPicture
          aria-hidden="true"
          tabIndex={-1}
          onLoadedMetadata={(e) => {
            e.currentTarget.defaultPlaybackRate = PLAYBACK_RATE;
            e.currentTarget.playbackRate = PLAYBACK_RATE;
          }}
          onPlaying={() => setVideoPlaying(true)}
          onError={() => setVideoPlaying(false)}
        />
      )}
    </>
  );
}

interface LayerEntry {
  key: number;
  look: string;
  state: 'loading' | 'entering' | 'leaving' | 'live';
}

export function HerStage({ look, playing }: { look: string; playing: boolean }) {
  const [reduced, setReduced] = useState(false);
  const [videoSize, setVideoSize] = useState<'sm' | 'lg' | null>(null);
  const keyRef = useRef(0);
  const [layers, setLayers] = useState<LayerEntry[]>(() => [{ key: 0, look, state: 'live' }]);
  const layersRef = useRef(layers);
  layersRef.current = layers;
  const [scanKey, setScanKey] = useState(0);
  const swapMs = reduced ? REDUCED_SWAP_MS : SWAP_MS;

  useEffect(() => {
    const r = isReducedMotion();
    setReduced(r);
    if (!r && !isLowBandwidth()) {
      setVideoSize(window.innerWidth < 768 ? 'sm' : 'lg');
    }
  }, []);

  useEffect(() => {
    setLayers((prev) => {
      const loading = prev.find((l) => l.state === 'loading');
      if (loading?.look === look) return prev;
      const nonLoading = prev.filter((l) => l.state !== 'loading');
      const current = nonLoading.find((l) => l.state === 'entering') ?? nonLoading.find((l) => l.state === 'live');
      if (current?.look === look) {
        return nonLoading.length === prev.length ? prev : nonLoading;
      }
      keyRef.current += 1;
      return [...nonLoading, { key: keyRef.current, look, state: 'loading' }];
    });
  }, [look]);

  const handleReady = (key: number) => {
    const target = layersRef.current.find((l) => l.key === key);
    if (target?.state !== 'loading') return;
    setLayers((prev) =>
      prev.map((l) => (l.key === key ? { ...l, state: 'entering' } : { ...l, state: 'leaving' }))
    );
    setScanKey(key);
    window.setTimeout(() => {
      setLayers((prev) => {
        const entry = prev.find((l) => l.key === key);
        if (entry?.state !== 'entering') return prev;
        return prev
          .filter((l) => l.state !== 'leaving')
          .map((l) => (l.key === key ? { ...l, state: 'live' } : l));
      });
      setScanKey((k) => (k === key ? 0 : k));
    }, swapMs + 80);
  };

  const handleFailed = (key: number) => {
    const target = layersRef.current.find((l) => l.key === key);
    if (target?.state === 'loading') {
      setLayers((prev) => prev.filter((l) => l.key !== key));
    }
  };

  return (
    <>
      <div className="her-veil" aria-hidden="true" />
      <div
        className={`her-stage hero-appear${reduced ? ' is-reduced' : ''}`}
        style={{ '--her-swap-ms': `${swapMs}ms` } as React.CSSProperties}
        aria-hidden="true"
      >
        <div className="her-frame">
          {layers.map((layer) => (
            <div key={layer.key} className={`her-layer is-${layer.state}`}>
              <HerLayer
                lookId={layer.look}
                priority={layer.key === 0}
                videoSize={videoSize}
                playing={playing}
                waitForVideo={layer.state === 'loading'}
                onReady={() => handleReady(layer.key)}
                onFailed={() => handleFailed(layer.key)}
              />
            </div>
          ))}
        </div>
        {scanKey > 0 && !reduced && (
          <div key={scanKey} className="her-scan-track">
            <i className="her-scan" />
          </div>
        )}
      </div>
    </>
  );
}
