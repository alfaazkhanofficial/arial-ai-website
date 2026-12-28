import React from 'react';

interface ImageEntry {
  width: number;
  height: number;
  widths: number[];
  fullWidth: number;
  version?: string;
}

export const IMAGE_MANIFEST: Record<string, ImageEntry> = {
  '/arial-logo.png': { width: 512, height: 512, widths: [], fullWidth: 512 },
  '/tezbuilds-logo.jpg': { width: 900, height: 900, widths: [], fullWidth: 900 },
  '/arial-interface-real.jpg': { width: 1920, height: 1004, widths: [], fullWidth: 1920 },
  '/arial-remote-real.png': { width: 390, height: 844, widths: [], fullWidth: 390 },
  '/arial-core-2026-11.png': { width: 887, height: 509, widths: [320, 480, 640, 768, 887], fullWidth: 887, version: '80ee7dbb4e6f' },
  '/arial-voice-core.png': { width: 1760, height: 850, widths: [320, 480, 640, 768, 960, 1200, 1536, 1760], fullWidth: 1760, version: '69b46ba94cb3' },
  '/arial-world-globe.png': { width: 1980, height: 1560, widths: [320, 480, 640, 768, 960, 1200, 1536, 1920, 1980], fullWidth: 1980, version: 'e21fd3c849cc' },
};

export function getResponsiveImage(src: string) {
  const entry = IMAGE_MANIFEST[src];
  if (!entry || !entry.widths?.length) return null;
  const base = src.replace(/\.(png|jpe?g)$/i, '');
  const ver = entry.version ? `?v=${entry.version}` : '';
  return {
    srcSet: entry.widths
      .map((w) => `${w === entry.fullWidth ? base : `${base}-${w}`}.webp${ver} ${w}w`)
      .join(', '),
    width: entry.width,
    height: entry.height,
  };
}

interface SmartImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt?: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
}

export function SmartImage({
  src,
  alt = '',
  className = '',
  priority = false,
  sizes = '100vw',
  ...rest
}: SmartImageProps) {
  const entry = IMAGE_MANIFEST[src];
  const imgProps: React.ImgHTMLAttributes<HTMLImageElement> & { fetchPriority?: string } = {
    src,
    alt,
    className,
    loading: priority ? 'eager' : 'lazy',
    decoding: priority ? 'sync' : 'async',
    ...(priority ? { fetchPriority: 'high' } : {}),
    ...(entry ? { width: entry.width, height: entry.height } : {}),
    ...rest,
  };

  if (!entry || !entry.widths?.length) {
    return <img {...imgProps} />;
  }

  const responsive = getResponsiveImage(src);
  return (
    <picture className="contents">
      <source type="image/webp" srcSet={responsive?.srcSet} sizes={sizes} />
      <img {...imgProps} />
    </picture>
  );
}
