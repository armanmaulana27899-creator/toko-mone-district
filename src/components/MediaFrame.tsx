import { useState } from 'react';
import { ShieldCheck } from 'lucide-react';

interface MediaFrameProps {
  src: string;
  alt: string;
  aspectClass?: string;
  className?: string;
  fallbackTitle?: string;
  loading?: 'eager' | 'lazy';
}

export function MediaFrame({
  src,
  alt,
  aspectClass = 'aspect-[4/3]',
  className = '',
  fallbackTitle = 'Varsity Club — Midnight Varsity',
  loading = 'eager',
}: MediaFrameProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div
      className={`relative overflow-hidden bg-[#15171E] border border-white/10 ${aspectClass} ${className}`}
    >
      {!hasError ? (
        <img
          src={src}
          alt={alt}
          loading={loading}
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#161820] to-[#0D0E12] p-6 text-center">
          <ShieldCheck className="h-8 w-8 text-[#F5B700]" aria-hidden="true" />
          <p className="font-display text-lg font-bold tracking-wide text-[#F4F4F0]">
            {fallbackTitle}
          </p>
          <p className="max-w-xs text-xs text-zinc-400">
            Fleece Cotton 330gsm &amp; Lengan Faux Leather
          </p>
        </div>
      )}
    </div>
  );
}
