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
    <div className="inline-flex items-center gap-2.5 sm:gap-3 select-none">
      <img
        src="/logo-mark.png"
        alt="Waffle Island logo"
        className={`${
          isLg ? 'h-13 sm:h-15' : 'h-11 sm:h-13'
        } w-auto shrink-0 object-contain drop-shadow-[0_3px_8px_rgba(78,35,11,0.16)]`}
        draggable={false}
      />

      {!compact && (
        <div className="leading-none">
          <div
            className={`flex items-baseline gap-1.5 font-[Fredoka] font-bold tracking-tight ${
              isLg ? 'text-[1.55rem] sm:text-[1.75rem]' : 'text-[1.35rem] sm:text-[1.55rem]'
            }`}
          >
            <span className={inverted ? 'text-[#FDE68A]' : 'text-[#4E230B]'}>Waffle</span>
            <span className="text-[#1A66FF]">Island</span>
          </div>
          <p
            className={`mt-0.5 text-[9.5px] sm:text-[10px] font-extrabold tracking-[0.22em] uppercase ${
              inverted ? 'text-[#60A5FA]' : 'text-[#1A66FF]'
            }`}
          >
            Pondicherry
          </p>
        </div>
      )}
    </div>
  );
};
