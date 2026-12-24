import React from 'react';

interface BrandLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  withText?: boolean;
  theme?: 'light' | 'dark';
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  className = '',
  size = 'md',
  withText = false,
  theme = 'dark'
}) => {
  const sizeMap = {
    sm: { img: 'w-8 h-8', text: 'text-sm' },
    md: { img: 'w-10 h-10', text: 'text-sm' },
    lg: { img: 'w-14 h-14', text: 'text-base' },
    xl: { img: 'w-24 h-24', text: 'text-lg' }
  };

  const currentSize = sizeMap[size];

  return (
    <div className={`inline-flex items-center gap-2.5 ${className}`}>
      <div className="relative flex items-center justify-center transition-transform group-hover:scale-105 select-none">
        <img
          src="/skhis008-github.webp"
          alt="Alif Fahri Octavianto"
          className={`${currentSize.img} object-contain rounded-full ring-1 ring-[#38BDF8]/40`}
          loading="eager"
          decoding="async"
          fetchPriority="high"
        />
      </div>

      {withText && (
        <div className="hidden min-[390px]:flex flex-col text-left">
          <span
            className={`font-black tracking-tight leading-tight transition-colors duration-300 ${
              theme === 'light'
                ? 'text-[#E2E8F0]'
                : 'text-[#E2E8F0]'
            } ${currentSize.text}`}
          >
            Alif Fahri Octavianto
          </span>
          <span
            className={`text-[10px] sm:text-xs font-mono font-bold flex items-center gap-1 transition-colors duration-300 ${
              theme === 'light'
                ? 'text-[#38BDF8]'
                : 'text-[#94A3B8]'
            }`}
          >
            &gt;_ Fullstack Developer &amp; AI Engineer Enthusiats
          </span>
        </div>
      )}
    </div>
  );
};
