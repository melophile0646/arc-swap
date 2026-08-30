import React, { useState } from 'react';
import {
  X,
  Droplets,
  ExternalLink,
  CheckCircle2,
  Sparkles,
  Zap,
  Loader2,
} from 'lucide-react';
import { useWeb3 } from '../context/Web3Context';
import { ARC_TESTNET_CONFIG } from '../config/arcNetwork';
import { TokenIcon } from './TokenIcon';
import { triggerConfetti } from '../utils/formatters';

interface FaucetModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const FaucetModal: React.FC<FaucetModalProps> = ({ isOpen, onClose }) => {
  const { tokens, account, connectWallet, claimFaucet } = useWeb3();
  const [claimingSymbol, setClaimingSymbol] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  if (!isOpen) return null;

  const faucetPackages: { tokenSymbol: string; amount: number; name: string }[] = [
    { tokenSymbol: 'USDC', amount: 500, name: 'USD Coin (Native Gas)' },
    { tokenSymbol: 'ARC', amount: 150, name: 'Arc Protocol Token' },
    { tokenSymbol: 'EURC', amount: 350, name: 'Euro Coin (Circle)' },
    { tokenSymbol: 'WETH', amount: 0.5, name: 'Wrapped Ether' },
  ];

  const handleClaim = async (symbol: string, amount: number) => {
    if (!account) {
      await connectWallet();
      return;
    }

    setClaimingSymbol(symbol);
    try {
      const res = await claimFaucet(symbol, amount);
      if (res.success) {
        setSuccessMsg(`Successfully credited ${amount} ${symbol} to your wallet!`);
        triggerConfetti();
        setTimeout(() => setSuccessMsg(null), 4000);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setClaimingSymbol(null);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-in fade-in">
      <div
        className="w-full max-w-lg rounded-3xl bg-[#0D152D] border border-slate-700/80 shadow-2xl overflow-hidden flex flex-col max-h-[90vh] animate-in zoom-in-95"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-white/10">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-cyan-500/20 text-cyan-400 border border-cyan-500/30">
              <Droplets className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">Arc Testnet Faucet</h3>
              <p className="text-[11px] text-slate-400">Get free testnet tokens to swap and pool</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl hover:bg-white/10 text-slate-400 hover:text-white transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 space-y-4 overflow-y-auto">
          {/* Official Circle Faucet Card */}
          <div className="p-4 rounded-2xl bg-gradient-to-r from-blue-950/60 to-cyan-950/40 border border-blue-500/30 space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded-full bg-[#0066FF] flex items-center justify-center text-[9px] font-bold text-white">
                  C
                </div>
                <span className="text-xs font-bold text-white">Official Circle Faucet</span>
              </div>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-blue-500/20 text-blue-300 font-semibold">
                Official Circle Portal
              </span>
            </div>
            <p className="text-xs text-slate-300">
              Request official testnet USDC directly to your wallet address from Circle's official faucet.
            </p>
            <a
              href={ARC_TESTNET_CONFIG.faucetUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-md transition cursor-pointer"
            >
              <span>Open faucet.circle.com</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Instant In-App Testnet Token Minter */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-200 flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-cyan-400" />
                Instant DApp Testnet Minter
              </span>
              <span className="text-[11px] text-slate-400 font-mono">Fast Local Relayer</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {faucetPackages.map((pkg) => {
                const tokenObj = tokens.find((t) => t.symbol === pkg.tokenSymbol) || tokens[0];
                const isClaiming = claimingSymbol === pkg.tokenSymbol;

                return (
                  <div
                    key={pkg.tokenSymbol}
                    className="p-3.5 rounded-2xl bg-[#070B19] border border-white/10 flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-2.5">
                      <TokenIcon token={tokenObj} size={28} />
                      <div>
                        <div className="font-bold text-xs text-white">
                          +{pkg.amount} {pkg.tokenSymbol}
                        </div>
                        <div className="text-[10px] text-slate-400">{pkg.name}</div>
                      </div>
                    </div>

                    <button
                      onClick={() => handleClaim(pkg.tokenSymbol, pkg.amount)}
                      disabled={isClaiming}
                      className="px-3 py-1.5 rounded-xl bg-blue-600/30 hover:bg-blue-600 text-blue-300 hover:text-white border border-blue-500/40 text-xs font-bold transition cursor-pointer shrink-0"
                    >
                      {isClaiming ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : 'Claim'}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Success Toast */}
          {successMsg && (
            <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs flex items-center gap-2 animate-in fade-in">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>{successMsg}</span>
            </div>
          )}

          {/* Note on USDC as Gas */}
          <div className="p-3 rounded-2xl bg-[#080E20] border border-white/5 text-[11px] text-slate-400 space-y-1">
            <div className="font-semibold text-slate-300 flex items-center gap-1">
              <Zap className="w-3 h-3 text-cyan-400" />
              <span>Did you know?</span>
            </div>
            <p>
              On Arc Network, USDC is the native gas token. You only need testnet USDC to execute smart contract transactions!
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-white/10 bg-[#080E20] flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs transition cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
