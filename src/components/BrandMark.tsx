import { useState } from 'react';

interface BrandMarkProps {
  tone?: 'light' | 'dark';
  className?: string;
}

export function BrandMark({ tone = 'dark', className = '' }: BrandMarkProps) {
  const [imgError, setImgError] = useState(false);

  if (imgError) {
    const textColor = tone === 'dark' ? 'text-[#F4F4EF]' : 'text-[#111111]';
    return (
      <span
        className={`inline-flex items-baseline font-display font-extrabold tracking-tight select-none whitespace-nowrap shrink-0 ${textColor} ${className}`}
      >
        <span>Spoilerz</span>
        <span className="text-[#B7D400]" aria-hidden="true">
          .
        </span>
        <span>Media</span>
      </span>
    );
  }

  return (
    <span
      className={`relative inline-flex items-center overflow-hidden bg-transparent h-[28px] sm:h-[36px] aspect-[516/78] select-none shrink-0 ${className}`}
    >
      <img
        src="/assets/aistudio/image_0f5cbdd3.png"
        alt="Spoilerz.Media"
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
        className="w-[116.5%] max-w-none h-auto object-contain bg-transparent absolute left-1/2 top-1/2 -translate-x-[50.5%] -translate-y-[49.3%] pointer-events-none"
      />
    </span>
  );
}
