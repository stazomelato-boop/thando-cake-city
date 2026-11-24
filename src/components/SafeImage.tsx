import { useState } from 'react';
import { CakeSlice } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function SafeImage({ src, alt, className = '', fallbackTitle }: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#F4F3F1] text-[#5E5A56] p-6 text-center ${className}`}
      >
        <CakeSlice className="w-7 h-7 mb-2 text-[#6B2142]/70" strokeWidth={1.5} aria-hidden="true" />
        <span className="font-display text-lg text-[#1A1817]">
          {fallbackTitle ?? "Thando's Cake City"}
        </span>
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
