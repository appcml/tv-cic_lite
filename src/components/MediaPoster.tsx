import React, { useEffect, useState } from 'react';
import { Clapperboard, Film } from 'lucide-react';

interface MediaPosterProps {
  src?: string;
  title: string;
  kind?: 'series' | 'movie';
}

export function MediaPoster({ src, title, kind = 'series' }: MediaPosterProps) {
  const [failed, setFailed] = useState(false);
  const [isPortrait, setIsPortrait] = useState(false);

  useEffect(() => {
    setFailed(false);
    setIsPortrait(false);
  }, [src]);

  if (!src || failed) {
    const Icon = kind === 'movie' ? Clapperboard : Film;
    return (
      <div className="w-full h-full bg-gradient-to-br from-slate-800 via-[#121927] to-amber-950/40 flex flex-col items-center justify-center p-3 text-center">
        <Icon className="w-7 h-7 text-amber-400/80 mb-1.5" />
        <span className="font-display text-xs font-semibold text-slate-200 line-clamp-2">
          {title}
        </span>
      </div>
    );
  }

  return (
    <div className={`w-full h-full relative overflow-hidden ${isPortrait ? 'bg-[#090d16]' : 'bg-slate-900'}`}>
      <img
        src={src}
        alt={title}
        loading="lazy"
        decoding="async"
        referrerPolicy="no-referrer"
        onLoad={(e) => {
          const img = e.currentTarget;
          if (img.naturalWidth > 0 && img.naturalHeight > img.naturalWidth * 1.1) {
            setIsPortrait(true);
          }
        }}
        onError={() => setFailed(true)}
        className={`w-full h-full ${isPortrait ? 'object-contain' : 'object-cover'}`}
      />
    </div>
  );
}
