import React from 'react';

interface WaffleLogoProps {
  compact?: boolean;
  size?: 'md' | 'lg';
  inverted?: boolean;
}

export const WaffleLogo: React.FC<WaffleLogoProps> = ({
  compact = false,
  size = 'md',
  inverted = false,
}) => {
  const isLg = size === 'lg';

  return (
    <div className="inline-flex items-center gap-3 sm:gap-3.5 select-none">
      <img
        src="/logo-mark.png"
        alt="Waffle Island logo"
        className={`${
          isLg ? 'h-14 sm:h-16' : 'h-13 sm:h-15'
        } w-auto shrink-0 object-contain drop-shadow-[0_3px_8px_rgba(11,27,59,0.14)]`}
        draggable={false}
      />

      {!compact && (
        <div className="leading-none">
          <div
            className={`flex items-baseline gap-1.5 font-[Fredoka] font-bold tracking-tight ${
              isLg ? 'text-[1.65rem] sm:text-[1.85rem]' : 'text-[1.5rem] sm:text-[1.75rem]'
            }`}
          >
            <span className={inverted ? 'text-[#FFC700]' : 'text-[#4A220A]'}>Waffle</span>
            <span className={inverted ? 'text-[#60A5FA]' : 'text-[#1A66FF]'}>Island</span>
          </div>
          <p
            className={`mt-1 text-[10px] sm:text-[11px] font-extrabold tracking-[0.22em] uppercase ${
              inverted ? 'text-slate-300' : 'text-[#D97706]'
            }`}
          >
            Puducherry
          </p>
        </div>
      )}
    </div>
  );
};
