import React, { useState } from 'react';
import { Search, X, ShieldCheck, Sparkles } from 'lucide-react';
import type { Token } from '../types';
import { TokenIcon } from './TokenIcon';
import { formatCurrency, formatTokenAmount } from '../utils/formatters';

interface TokenSelectModalProps {
  isOpen: boolean;
  onClose: () => void;
  tokens: Token[];
  selectedToken: Token;
  otherToken?: Token;
  onSelectToken: (token: Token) => void;
}

export const TokenSelectModal: React.FC<TokenSelectModalProps> = ({
  isOpen,
  onClose,
  tokens,
  selectedToken,
  otherToken,
  onSelectToken,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');

  if (!isOpen) return null;

  const categories = [
    { id: 'all', label: 'All' },
    { id: 'native', label: 'Arc Native / Gas' },
    { id: 'stable', label: 'Stablecoins' },
    { id: 'defi', label: 'DeFi & Yield' },
    { id: 'wrapped', label: 'Wrapped' },
  ];

  const filteredTokens = tokens.filter((token) => {
    const matchesSearch =
      token.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      token.symbol.toLowerCase().includes(searchQuery.toLowerCase()) ||
      token.address.toLowerCase().includes(searchQuery.toLowerCase());

    if (!matchesSearch) return false;
    if (categoryFilter === 'all') return true;
    if (categoryFilter === 'native') return token.isNative;
    if (categoryFilter === 'stable') return token.category === 'stable' || token.symbol === 'USDC';
    if (categoryFilter === 'defi') return token.category === 'defi' || token.category === 'yield';
    if (categoryFilter === 'wrapped') return token.category === 'wrapped';
    return true;
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md animate-in fade-in duration-150">
      <div
        className="w-full max-w-md rounded-3xl bg-[#0D152D] border border-slate-700/80 shadow-2xl shadow-blue-950/40 overflow-hidden flex flex-col max-h-[85vh] animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-white/10">
          <div className="flex items-center gap-2">
            <h3 className="text-lg font-bold text-white">Select a Token</h3>
            <span className="text-[11px] px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20 font-medium">
              Arc Testnet
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl hover:bg-white/10 text-slate-400 hover:text-white transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search Box */}
        <div className="p-4 border-b border-white/5 space-y-3">
          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search token name, symbol, or paste contract 0x..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-[#070B19] border border-white/10 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500/60 focus:ring-1 focus:ring-blue-500/50"
              autoFocus
            />
          </div>

          {/* Quick Badges */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setCategoryFilter(cat.id)}
                className={`px-3 py-1 rounded-xl text-xs font-medium whitespace-nowrap transition cursor-pointer ${
                  categoryFilter === cat.id
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'bg-slate-800/80 text-slate-400 hover:text-white hover:bg-slate-700/60'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Token List */}
        <div className="flex-1 overflow-y-auto p-2 divide-y divide-white/5">
          {filteredTokens.length === 0 ? (
            <div className="p-8 text-center text-slate-400 text-sm">
              <Sparkles className="w-8 h-8 text-slate-600 mx-auto mb-2" />
              <p>No tokens found matching "{searchQuery}"</p>
              <p className="text-xs text-slate-500 mt-1">
                You can import custom Arc ERC-20 contract addresses anytime.
              </p>
            </div>
          ) : (
            filteredTokens.map((token) => {
              const isSelected = selectedToken.symbol === token.symbol;
              const isOther = otherToken?.symbol === token.symbol;
              const balance = parseFloat(token.balance || '0');
              const valueUSD = balance * token.priceUSD;

              return (
                <button
                  key={token.id}
                  disabled={isOther}
                  onClick={() => {
                    onSelectToken(token);
                    onClose();
                  }}
                  className={`w-full flex items-center justify-between p-3 rounded-2xl transition cursor-pointer group text-left ${
                    isSelected
                      ? 'bg-blue-600/15 border border-blue-500/30'
                      : isOther
                      ? 'opacity-40 cursor-not-allowed'
                      : 'hover:bg-white/5'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <TokenIcon token={token} size={36} />
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="font-bold text-white text-sm group-hover:text-cyan-300 transition">
                          {token.symbol}
                        </span>
                        {token.isNative && (
                          <span className="text-[10px] px-1.5 py-0.2 rounded bg-cyan-500/20 text-cyan-300 font-semibold border border-cyan-500/30">
                            Gas
                          </span>
                        )}
                        {token.verified && (
                          <ShieldCheck className="w-3.5 h-3.5 text-blue-400" />
                        )}
                      </div>
                      <div className="text-xs text-slate-400 flex items-center gap-2">
                        <span>{token.name}</span>
                        <span className="text-slate-600">•</span>
                        <span className="text-slate-300 font-medium">
                          {formatCurrency(token.priceUSD)}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="text-right">
                    <div className="text-sm font-semibold text-white font-mono">
                      {formatTokenAmount(balance)}
                    </div>
                    <div className="text-xs text-slate-400 font-mono">
                      {formatCurrency(valueUSD)}
                    </div>
                  </div>
                </button>
              );
            })
          )}
        </div>

        {/* Footer Note */}
        <div className="p-3 bg-[#080E20] border-t border-white/5 text-[11px] text-slate-400 text-center flex items-center justify-center gap-2">
          <span>Arc Chain ID: 5042002 • Native Gas: USDC</span>
        </div>
      </div>
    </div>
  );
};
