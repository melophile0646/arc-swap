import React, { useState } from 'react';
import {
  X,
  Wallet,
  Shield,
  Zap,
  Key,
  ArrowRight,
  Loader2,
} from 'lucide-react';
import { useWeb3 } from '../context/Web3Context';
import { ArcLogo } from './ArcLogo';

interface ConnectWalletModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ConnectWalletModal: React.FC<ConnectWalletModalProps> = ({ isOpen, onClose }) => {
  const {
    connectInjected,
    connectWithPrivateKey,
    isConnecting,
  } = useWeb3();

  const [activeTab, setActiveTab] = useState<'wallets' | 'custom-key'>('wallets');
  const [customKey, setCustomKey] = useState('');
  const [keyError, setKeyError] = useState<string | null>(null);

  if (!isOpen) return null;

  const hasInjected = typeof window !== 'undefined' && !!(window as any).ethereum;
  const isMetaMask = hasInjected && (window as any).ethereum?.isMetaMask;
  const isRabby = hasInjected && (window as any).ethereum?.isRabby;

  const handleConnectInjected = async () => {
    try {
      await connectInjected();
      onClose();
    } catch (e: any) {
      console.error('Connection failed:', e);
    }
  };

  const handleConnectKey = async () => {
    setKeyError(null);
    try {
      if (!customKey.trim()) {
        setKeyError('Please enter a private key');
        return;
      }
      await connectWithPrivateKey(customKey.trim());
      onClose();
    } catch (err: any) {
      setKeyError(err?.message || 'Invalid private key format');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in">
      <div
        className="w-full max-w-md rounded-3xl bg-[#0D152D] border border-slate-700/80 shadow-2xl overflow-hidden flex flex-col animate-in zoom-in-95"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-white/10">
          <div className="flex items-center gap-3">
            <ArcLogo size={32} />
            <div>
              <h3 className="text-lg font-bold text-white">Connect to Arc</h3>
              <p className="text-[11px] text-slate-400">Chain ID: 5042002 • Native USDC</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl hover:bg-white/10 text-slate-400 hover:text-white transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab switch */}
        <div className="flex items-center p-2 bg-[#070B19] border-b border-white/5 gap-2">
          <button
            onClick={() => setActiveTab('wallets')}
            className={`flex-1 py-2 text-xs font-bold rounded-xl transition cursor-pointer flex items-center justify-center gap-1.5 ${
              activeTab === 'wallets'
                ? 'bg-blue-600 text-white shadow'
                : 'text-slate-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <Wallet className="w-3.5 h-3.5" />
            <span>Web3 Wallets</span>
          </button>

          <button
            onClick={() => setActiveTab('custom-key')}
            className={`flex-1 py-2 text-xs font-bold rounded-xl transition cursor-pointer flex items-center justify-center gap-1.5 ${
              activeTab === 'custom-key'
                ? 'bg-blue-600 text-white shadow'
                : 'text-slate-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <Key className="w-3.5 h-3.5" />
            <span>Arc Dev Account</span>
          </button>
        </div>

        {/* Content */}
        <div className="p-5 space-y-3">
          {activeTab === 'wallets' ? (
            <>
              {/* MetaMask */}
              <button
                onClick={handleConnectInjected}
                disabled={isConnecting}
                className="w-full flex items-center justify-between p-4 rounded-2xl bg-[#070B19] hover:bg-blue-600/10 border border-white/10 hover:border-blue-500/50 transition cursor-pointer group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 font-bold">
                    🦊
                  </div>
                  <div className="text-left">
                    <div className="text-sm font-bold text-white group-hover:text-cyan-300 transition">
                      MetaMask
                    </div>
                    <div className="text-[11px] text-slate-400">
                      {isMetaMask ? 'Detected & Ready' : 'Browser Extension'}
                    </div>
                  </div>
                </div>

                {isConnecting ? (
                  <Loader2 className="w-4 h-4 text-cyan-400 animate-spin" />
                ) : (
                  <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-cyan-300 group-hover:translate-x-1 transition" />
                )}
              </button>

              {/* Rabby Wallet */}
              <button
                onClick={handleConnectInjected}
                disabled={isConnecting}
                className="w-full flex items-center justify-between p-4 rounded-2xl bg-[#070B19] hover:bg-blue-600/10 border border-white/10 hover:border-blue-500/50 transition cursor-pointer group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 font-bold">
                    🐰
                  </div>
                  <div className="text-left">
                    <div className="text-sm font-bold text-white group-hover:text-cyan-300 transition">
                      Rabby Wallet
                    </div>
                    <div className="text-[11px] text-slate-400">
                      {isRabby ? 'Detected & Ready' : 'Game-changing Web3 Wallet'}
                    </div>
                  </div>
                </div>

                {isConnecting ? (
                  <Loader2 className="w-4 h-4 text-cyan-400 animate-spin" />
                ) : (
                  <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-cyan-300 group-hover:translate-x-1 transition" />
                )}
              </button>

              {/* Injected Generic */}
              <button
                onClick={handleConnectInjected}
                disabled={isConnecting}
                className="w-full flex items-center justify-between p-4 rounded-2xl bg-[#070B19] hover:bg-blue-600/10 border border-white/10 hover:border-blue-500/50 transition cursor-pointer group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 font-bold">
                    <Wallet className="w-5 h-5 text-indigo-400" />
                  </div>
                  <div className="text-left">
                    <div className="text-sm font-bold text-white group-hover:text-cyan-300 transition">
                      Injected EVM Wallet
                    </div>
                    <div className="text-[11px] text-slate-400">
                      Coinbase, Brave, Phantom, or OKX
                    </div>
                  </div>
                </div>

                {isConnecting ? (
                  <Loader2 className="w-4 h-4 text-cyan-400 animate-spin" />
                ) : (
                  <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-cyan-300 group-hover:translate-x-1 transition" />
                )}
              </button>

              {/* Auto Arc Network Switch notice */}
              <div className="p-3 rounded-2xl bg-blue-950/40 border border-blue-500/20 text-xs text-slate-300 flex items-center gap-2">
                <Zap className="w-4 h-4 text-cyan-400 shrink-0" />
                <span>
                  Connecting will automatically prompt your wallet to add and switch to <strong>Arc Testnet (5042002)</strong>.
                </span>
              </div>
            </>
          ) : (
            <div className="space-y-4">
              <p className="text-xs text-slate-300">
                Connect directly using an on-chain Arc testnet account or private key for development &amp; automated testing:
              </p>

              <div className="space-y-2">
                <label className="text-xs font-semibold text-slate-300">
                  Arc Testnet Private Key (0x...)
                </label>
                <input
                  type="password"
                  value={customKey}
                  onChange={(e) => setCustomKey(e.target.value)}
                  placeholder="0x4f3edf983ac636a65a842ce7c78d9aa706d3b113bce9c46f30d7d21715b23b1d"
                  className="w-full p-3 rounded-2xl bg-[#070B19] border border-white/10 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-blue-500 font-mono"
                />
              </div>

              {keyError && (
                <div className="p-2.5 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-300 text-xs">
                  {keyError}
                </div>
              )}

              <button
                onClick={() => {
                  const hex = '0x' + Array.from({length: 64}, () => Math.floor(Math.random()*16).toString(16)).join('');
                  setCustomKey(hex);
                }}
                className="text-xs text-cyan-400 hover:underline cursor-pointer flex items-center gap-1"
              >
                + Generate a fresh Arc Testnet Key
              </button>

              <button
                onClick={handleConnectKey}
                className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white font-bold text-sm shadow-lg shadow-blue-600/30 transition cursor-pointer"
              >
                Connect On-Chain Key
              </button>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 bg-[#080E20] border-t border-white/10 text-center text-xs text-slate-400 flex items-center justify-center gap-2">
          <Shield className="w-3.5 h-3.5 text-blue-400" />
          <span>Non-custodial • Connects directly to Arc L1 Reth RPC</span>
        </div>
      </div>
    </div>
  );
};
