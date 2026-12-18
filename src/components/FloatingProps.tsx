import React from 'react';

interface FigmaCursorProps {
  name: 'design_team' | 'client_review' | 'marketing_lead';
  color: string;
  className?: string;
  flip?: boolean;
}

export const FigmaCursor: React.FC<FigmaCursorProps> = ({
  name,
  color,
  className = '',
  flip = false,
}) => {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none z-30 flex items-start gap-1 ${className}`}
    >
      <svg
        viewBox="0 0 24 24"
        className={`h-5 w-5 drop-shadow-[0_3px_6px_rgba(11,27,59,0.28)] ${flip ? '-scale-x-100' : ''}`}
      >
        <path
          d="M4 3L20 10.5L13 13L10.5 20L4 3Z"
          fill={color}
          stroke="#FFFFFF"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </svg>
      <span
        style={{ backgroundColor: color }}
        className="mt-3 rounded-md px-2.5 py-0.5 font-mono text-[11px] font-semibold text-white shadow-lg ring-2 ring-white/80 whitespace-nowrap"
      >
        {name}
      </span>
    </div>
  );
};

export const StarburstSticker: React.FC<{
  color?: string;
  size?: number;
  label?: string;
  className?: string;
}> = ({ color = '#FFC700', size = 46, label, className = '' }) => (
  <div
    aria-hidden="true"
    style={{ width: size, height: size }}
    className={`pointer-events-none select-none relative flex items-center justify-center ${className}`}
  >
    <svg viewBox="0 0 100 100" className="h-full w-full drop-shadow-[0_4px_0_rgba(11,27,59,0.25)]">
      <polygon
        points="50,3 61,24 84,14 76,37 97,48 77,61 88,83 64,77 53,98 40,78 17,86 24,63 3,52 23,39 13,17 37,23"
        fill={color}
        stroke="#0B1B3B"
        strokeWidth="4"
        strokeLinejoin="round"
      />
    </svg>
    {label && (
      <span className="absolute font-[Fredoka] text-[10px] font-bold leading-tight text-[#0B1B3B] text-center">
        {label}
      </span>
    )}
  </div>
);

export const Strawberry3D: React.FC<{ className?: string; size?: number }> = ({
  className = '',
  size = 54,
}) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 80 90"
    style={{ width: size, height: size * 1.1 }}
    className={`pointer-events-none select-none drop-shadow-[0_10px_14px_rgba(225,29,72,0.28)] ${className}`}
  >
    <defs>
      <radialGradient id="berryGrad" cx="35%" cy="30%" r="70%">
        <stop offset="0%" stopColor="#FF758F" />
        <stop offset="50%" stopColor="#E11D48" />
        <stop offset="100%" stopColor="#881337" />
      </radialGradient>
    </defs>
    {/* Leaves */}
    <path d="M40 16 C28 6, 18 14, 24 22 C16 22, 16 30, 26 28 L40 24 L54 28 C64 30, 64 22, 56 22 C62 14, 52 6, 40 16Z" fill="#22C55E" stroke="#14532D" strokeWidth="2" />
    <path d="M40 4 L42 18" stroke="#15803D" strokeWidth="4" strokeLinecap="round" />
    {/* Berry body */}
    <path
      d="M17 30 C16 18, 64 18, 63 30 C62 56, 48 80, 40 82 C32 80, 18 56, 17 30Z"
      fill="url(#berryGrad)"
      stroke="#881337"
      strokeWidth="1.5"
    />
    {/* Glossy highlight */}
    <ellipse cx="30" cy="36" rx="5" ry="11" transform="rotate(-18 30 36)" fill="rgba(255,255,255,0.42)" />
    {/* Seeds */}
    <g fill="#FDE047">
      <circle cx="28" cy="34" r="1.5" />
      <circle cx="40" cy="33" r="1.5" />
      <circle cx="51" cy="35" r="1.5" />
      <circle cx="26" cy="47" r="1.5" />
      <circle cx="37" cy="45" r="1.5" />
      <circle cx="49" cy="47" r="1.5" />
      <circle cx="33" cy="59" r="1.5" />
      <circle cx="45" cy="59" r="1.5" />
      <circle cx="39" cy="70" r="1.5" />
    </g>
  </svg>
);

export const ChocoSplash3D: React.FC<{ className?: string; size?: number }> = ({
  className = '',
  size = 86,
}) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 120 110"
    style={{ width: size, height: size * 0.92 }}
    className={`pointer-events-none select-none drop-shadow-[0_12px_16px_rgba(67,32,16,0.28)] ${className}`}
  >
    <defs>
      <linearGradient id="chocoGloss" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#8C4A27" />
        <stop offset="45%" stopColor="#592C18" />
        <stop offset="100%" stopColor="#321509" />
      </linearGradient>
    </defs>
    <path
      d="M22 60 C8 48, 12 28, 28 36 C36 40, 38 22, 48 16 C56 11, 56 26, 62 32 C74 44, 86 20, 96 28 C105 35, 86 52, 92 64 C99 78, 114 82, 102 94 C90 105, 76 80, 62 82 C46 84, 42 104, 28 96 C14 88, 32 69, 22 60Z"
      fill="url(#chocoGloss)"
    />
    {/* Specular chocolate gloss */}
    <path
      d="M36 42 C42 36, 48 24, 52 24 C54 32, 45 48, 38 52 C32 54, 32 46, 36 42Z"
      fill="rgba(255,255,255,0.28)"
    />
    <circle cx="96" cy="18" r="5" fill="#592C18" />
    <circle cx="14" cy="24" r="4" fill="#6E3B23" />
    <circle cx="108" cy="64" r="3.5" fill="#432010" />
  </svg>
);

export const SelectionBox: React.FC<{
  children: React.ReactNode;
  label?: string;
  className?: string;
}> = ({ children, label, className = '' }) => (
  <div className={`relative inline-block p-2 border border-[#1A66FF]/75 bg-[#1A66FF]/[0.03] ${className}`}>
    {/* 4 Figma selection corner handles */}
    <span className="absolute -top-1 -left-1 h-2 w-2 border border-[#1A66FF] bg-white" />
    <span className="absolute -top-1 -right-1 h-2 w-2 border border-[#1A66FF] bg-white" />
    <span className="absolute -bottom-1 -left-1 h-2 w-2 border border-[#1A66FF] bg-white" />
    <span className="absolute -bottom-1 -right-1 h-2 w-2 border border-[#1A66FF] bg-white" />
    {label && (
      <span className="absolute -top-5 left-0 rounded bg-[#1A66FF] px-1.5 py-0.5 font-mono text-[9px] font-semibold text-white whitespace-nowrap">
        {label}
      </span>
    )}
    {children}
  </div>
);
