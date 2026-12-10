interface BrandMarkProps {
  tone?: 'light' | 'dark';
  className?: string;
}

export function BrandMark({ tone = 'light', className = '' }: BrandMarkProps) {
  const textColor = tone === 'dark' ? 'text-[#F4F4EF]' : 'text-[#111111]';

  return (
    <span
      className={`inline-flex items-baseline font-display font-extrabold tracking-tight select-none whitespace-nowrap shrink-0 ${textColor} ${className}`}
    >
      <span>thespoilerz</span>
      <span className="text-[#B7D400]" aria-hidden="true">
        .
      </span>
      <span>Media</span>
    </span>
  );
}
