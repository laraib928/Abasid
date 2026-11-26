import { useState } from 'react';

interface ImageWithFallbackProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  aspectClass?: string;
}

export function ImageWithFallback({
  src,
  alt,
  className = '',
  fallbackLabel,
  aspectClass = '',
}: ImageWithFallbackProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#141414] text-neutral-400 border border-neutral-800 p-6 text-center ${aspectClass} ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="w-10 h-px bg-neutral-600 mb-3" />
        <span className="font-serif text-lg tracking-wide text-neutral-200">
          {fallbackLabel || 'Abbasid Property'}
        </span>
        <span className="text-xs text-neutral-500 mt-1 max-w-xs">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
