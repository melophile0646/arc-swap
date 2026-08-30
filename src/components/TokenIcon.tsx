import React from 'react';
import type { Token } from '../types';

interface TokenIconProps {
  token: Token;
  size?: number;
  className?: string;
}

export const TokenIcon: React.FC<TokenIconProps> = ({ token, size = 28, className = '' }) => {
  const symbol = token.symbol.toUpperCase();

  const renderIcon = () => {
    switch (symbol) {
      case 'USDC':
        return (
          <svg viewBox="0 0 100 100" fill="none" className="w-full h-full">
            <circle cx="50" cy="50" r="50" fill="#2775CA" />
            <path
              d="M62 55.5C62 49.5 57.5 47.5 50.5 46.5C45 45.5 43 44 43 41C43 38 45.5 36.5 49 36.5C52.5 36.5 55 38 56 40.5L62.5 37.5C60.5 33.5 56 31 50 31C43 31 37 35 37 41.5C37 47.5 41 50 48.5 51.5C54.5 52.5 56.5 54 56.5 57.5C56.5 61 53 63 49.5 63C45 63 42 60.5 40.5 57L34 60.5C36 65.5 41.5 68.5 48.5 68.5C56.5 68.5 62 64.5 62 55.5Z"
              fill="white"
            />
            <path d="M49 24V31M49 68.5V75.5" stroke="white" strokeWidth="4.5" strokeLinecap="round" />
          </svg>
        );

      case 'EURC':
        return (
          <svg viewBox="0 0 100 100" fill="none" className="w-full h-full">
            <circle cx="50" cy="50" r="50" fill="#003399" />
            <circle cx="50" cy="50" r="43" fill="#0E4BB5" />
            <text
              x="50"
              y="61"
              fontSize="40"
              fontWeight="bold"
              fill="#FFCC00"
              textAnchor="middle"
              fontFamily="sans-serif"
            >
              €
            </text>
          </svg>
        );

      case 'ARC':
        return (
          <svg viewBox="0 0 100 100" fill="none" className="w-full h-full">
            <rect width="100" height="100" rx="50" fill="#0F172A" />
            <path
              d="M50 16 A34 34 0 1 1 16 50 A8 8 0 0 1 32 50 A18 18 0 1 0 50 32 A8 8 0 0 1 50 16 Z"
              fill="#38BDF8"
            />
            <path
              d="M50 84 A34 34 0 0 1 84 50 A8 8 0 0 1 68 50 A18 18 0 0 0 50 68 A8 8 0 0 1 50 84 Z"
              fill="#0284C7"
            />
            <circle cx="50" cy="50" r="7" fill="#FFFFFF" />
          </svg>
        );

      case 'WETH':
        return (
          <svg viewBox="0 0 100 100" fill="none" className="w-full h-full">
            <circle cx="50" cy="50" r="50" fill="#627EEA" />
            <path d="M50 18L50 49.5L66 57.5L50 18Z" fill="#FFFFFF" fillOpacity="0.8" />
            <path d="M50 18L34 57.5L50 49.5L50 18Z" fill="#FFFFFF" />
            <path d="M50 64.5L50 82L66.5 59.5L50 64.5Z" fill="#FFFFFF" fillOpacity="0.8" />
            <path d="M50 82L50 64.5L34 59.5L50 82Z" fill="#FFFFFF" />
          </svg>
        );

      case 'WBTC':
        return (
          <svg viewBox="0 0 100 100" fill="none" className="w-full h-full">
            <circle cx="50" cy="50" r="50" fill="#F7931A" />
            <path
              d="M66 43C65 37 60 35 53 34V24H47V34H41V24H35V34H26V40H31C32 40 33 41 33 42V59C33 60 32 61 31 61H26V67H35V77H41V67H47V77H53V67C61 66 67 63 67 56C67 50 64 47 59 45.5C63.5 44 66 41 66 43ZM42 41H51C55 41 57 43 57 46C57 49 55 51 51 51H42V41ZM53 61H42V51H53C57 51 59 53 59 56C59 59 57 61 53 61Z"
              fill="#FFFFFF"
            />
          </svg>
        );

      case 'USYC':
        return (
          <svg viewBox="0 0 100 100" fill="none" className="w-full h-full">
            <circle cx="50" cy="50" r="50" fill="#0D9488" />
            <circle cx="50" cy="50" r="38" stroke="#5EEAD4" strokeWidth="6" strokeDasharray="10 4" />
            <path d="M36 62L50 36L64 62" stroke="#FFFFFF" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M42 54H58" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" />
          </svg>
        );

      case 'SOL':
        return (
          <svg viewBox="0 0 100 100" fill="none" className="w-full h-full">
            <defs>
              <linearGradient id="solGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#9945FF" />
                <stop offset="100%" stopColor="#14F195" />
              </linearGradient>
            </defs>
            <circle cx="50" cy="50" r="50" fill="url(#solGrad)" />
            <path
              d="M28 32H68L74 38H34L28 32ZM34 47H74L68 53H28L34 47ZM28 62H68L74 68H34L28 62Z"
              fill="#FFFFFF"
            />
          </svg>
        );

      default:
        return (
          <div className="w-full h-full rounded-full bg-gradient-to-tr from-slate-800 to-slate-600 flex items-center justify-center text-white font-bold text-xs border border-slate-500/30">
            {symbol.substring(0, 3)}
          </div>
        );
    }
  };

  return (
    <div
      className={`relative inline-flex items-center justify-center rounded-full shrink-0 overflow-hidden shadow-sm ${className}`}
      style={{ width: size, height: size }}
    >
      {renderIcon()}
    </div>
  );
};
