import React, { useState } from 'react';
import { Tv } from 'lucide-react';

interface ChannelLogoProps {
  src?: string;
  name: string;
  size?: 'sm' | 'md';
}

export function ChannelLogo({ src, name, size = 'md' }: ChannelLogoProps) {
  const [failed, setFailed] = useState(false);

  const dims = size === 'sm' ? 'w-8 h-8' : 'w-10 h-10';
  const showImage = Boolean(src) && !failed;

  return (
    <div
      className={`${dims} rounded-lg bg-[#0B0F17] border border-slate-800/90 flex items-center justify-center overflow-hidden shrink-0`}
    >
      {showImage ? (
        <img
          src={src}
          alt={name}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="w-full h-full object-contain p-1"
        />
      ) : (
        <Tv className="w-4 h-4 text-slate-500" aria-hidden="true" />
      )}
    </div>
  );
}
