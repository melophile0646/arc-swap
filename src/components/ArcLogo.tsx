import React from 'react';

interface ArcLogoProps {
  size?: number;
  className?: string;
  withText?: boolean;
  textColor?: string;
  glow?: boolean;
}

export const ArcLogo: React.FC<ArcLogoProps> = ({
  size = 32,
  className = '',
  withText = false,
  textColor = 'text-white',
  glow = true,
}) => {
  return (
    <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <div
        className={`relative flex items-center justify-center rounded-xl transition-all duration-300 ${
          glow ? 'shadow-[0_0_24px_rgba(0,102,255,0.45)]' : ''
        }`}
        style={{ width: size, height: size }}
      >
        <svg
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full drop-shadow-md"
        >
          <defs>
            {/* Circle Arc Blue-Cyan Gradient */}
            <linearGradient id="arcGradMain" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0066FF" />
              <stop offset="50%" stopColor="#00A3FF" />
              <stop offset="100%" stopColor="#00F0FF" />
            </linearGradient>

            {/* Dark inner glow gradient */}
            <linearGradient id="arcGradSub" x1="100%" y1="100%" x2="0%" y2="0%">
              <stop offset="0%" stopColor="#0040C1" />
              <stop offset="70%" stopColor="#0080FF" />
              <stop offset="100%" stopColor="#38BDF8" />
            </linearGradient>

            {/* Inner Ring Glow */}
            <radialGradient id="arcInnerGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#00D2FF" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#0066FF" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Background disc */}
          <rect width="100" height="100" rx="28" fill="#0B132B" />

          {/* Outer primary Arc ring */}
          <path
            d="M 50 14 
               A 36 36 0 1 1 14 50 
               A 8 8 0 0 1 22 42
               A 8 8 0 0 1 30 50
               A 20 20 0 1 0 50 30
               A 8 8 0 0 1 58 22
               A 8 8 0 0 1 50 14 Z"
            fill="url(#arcGradMain)"
          />

          {/* Complementary Counter-Arc */}
          <path
            d="M 50 86
               A 36 36 0 0 1 86 50
               A 8 8 0 0 1 78 58
               A 8 8 0 0 1 70 50
               A 20 20 0 0 0 50 70
               A 8 8 0 0 1 42 78
               A 8 8 0 0 1 50 86 Z"
            fill="url(#arcGradSub)"
          />

          {/* Central Stablecoin Core / USDC Sparkle Node */}
          <circle cx="50" cy="50" r="7.5" fill="#FFFFFF" />
          <circle cx="50" cy="50" r="11" fill="url(#arcInnerGlow)" />
        </svg>
      </div>

      {withText && (
        <div className="flex flex-col">
          <div className="flex items-center gap-1.5 leading-none">
            <span className={`text-xl font-extrabold tracking-tight ${textColor}`}>
              ARC
            </span>
            <span className="text-xs font-semibold px-1.5 py-0.5 rounded bg-blue-500/20 text-blue-400 border border-blue-500/30">
              SWAP
            </span>
          </div>
          <span className="text-[10px] font-medium tracking-wide text-slate-400 mt-0.5 flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
            Circle Layer-1 • Native USDC
          </span>
        </div>
      )}
    </div>
  );
};

export const CircleBadge: React.FC<{ className?: string }> = ({ className = '' }) => {
  return (
    <div className={`inline-flex items-center gap-1.5 px-2 py-1 rounded-full bg-slate-900/80 border border-slate-700/60 text-[11px] text-slate-300 ${className}`}>
      <div className="w-3.5 h-3.5 rounded-full bg-[#0066FF] flex items-center justify-center text-[8px] font-bold text-white">
        C
      </div>
      <span>Powered by Circle</span>
    </div>
  );
};
