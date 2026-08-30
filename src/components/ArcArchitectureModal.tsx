import React from 'react';
import {
  X,
  Layers,
  Cpu,
  ShieldCheck,
  Zap,
  ExternalLink,
  Code2,
  Terminal,
} from 'lucide-react';
import { ARC_TESTNET_CONFIG } from '../config/arcNetwork';
import { ArcLogo } from './ArcLogo';

interface ArcArchitectureModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ArcArchitectureModal: React.FC<ArcArchitectureModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in">
      <div
        className="w-full max-w-2xl rounded-3xl bg-[#0D152D] border border-slate-700/80 shadow-2xl overflow-hidden flex flex-col max-h-[90vh] animate-in zoom-in-95"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-white/10">
          <div className="flex items-center gap-3">
            <ArcLogo size={32} />
            <div>
              <h3 className="text-lg font-bold text-white">Arc Node &amp; Network Architecture</h3>
              <p className="text-[11px] text-slate-400">Developed by Circle • EVM Compatible Layer-1</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl hover:bg-white/10 text-slate-400 hover:text-white transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6 overflow-y-auto">
          {/* Visual Architecture Flow Diagram */}
          <div className="p-5 rounded-2xl bg-[#070B19] border border-blue-500/30 space-y-4">
            <span className="text-xs font-bold text-cyan-400 uppercase tracking-wider block">
              Node Architecture Stack
            </span>

            {/* ASCII / Diagram Flow */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Consensus Layer Card */}
              <div className="p-4 rounded-xl bg-slate-900/90 border border-blue-500/20 space-y-2">
                <div className="flex items-center gap-2 text-blue-400">
                  <ShieldCheck className="w-4 h-4" />
                  <span className="font-bold text-xs text-white">Consensus Layer</span>
                </div>
                <div className="text-sm font-extrabold text-cyan-300 font-mono">
                  Malachite Consensus
                </div>
                <p className="text-[11px] text-slate-400">
                  High-performance BFT consensus engine providing instant single-slot finality.
                </p>
              </div>

              {/* Execution Layer Card */}
              <div className="p-4 rounded-xl bg-slate-900/90 border border-cyan-500/20 space-y-2">
                <div className="flex items-center gap-2 text-cyan-400">
                  <Cpu className="w-4 h-4" />
                  <span className="font-bold text-xs text-white">Execution Layer</span>
                </div>
                <div className="text-sm font-extrabold text-blue-300 font-mono">
                  Reth-based EVM Engine
                </div>
                <p className="text-[11px] text-slate-400">
                  Ultra-fast Rust-based Ethereum execution client optimized for high throughput.
                </p>
              </div>
            </div>

            {/* Connecting Bridge: Ethereum Engine API */}
            <div className="p-3 rounded-xl bg-blue-950/40 border border-white/5 text-center text-xs text-slate-300 flex items-center justify-center gap-2 font-mono">
              <Zap className="w-3.5 h-3.5 text-cyan-400" />
              <span>Communication via Standard Ethereum Engine API</span>
            </div>

            {/* Base Layer: Native USDC Gas */}
            <div className="p-3 rounded-xl bg-gradient-to-r from-blue-600/20 via-cyan-600/20 to-blue-600/20 border border-blue-400/30 text-center text-xs text-white font-semibold flex items-center justify-center gap-2">
              <div className="w-4 h-4 rounded-full bg-[#0066FF] flex items-center justify-center text-[9px] font-bold">
                $
              </div>
              <span>Native Gas Currency: USD Coin (USDC)</span>
            </div>
          </div>

          {/* Key Differentiators */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white">Why Arc is Different</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3.5 rounded-xl bg-[#080E20] border border-white/5 space-y-1">
                <div className="font-bold text-cyan-300">No Volatile Gas Token</div>
                <p className="text-slate-400">
                  USDC is the native gas currency. Users &amp; agents don't need volatile native tokens just to pay for transactions.
                </p>
              </div>
              <div className="p-3.5 rounded-xl bg-[#080E20] border border-white/5 space-y-1">
                <div className="font-bold text-cyan-300">Sub-Second Finality</div>
                <p className="text-slate-400">
                  Consensus powered by Malachite ensures fast transaction settlement ideal for merchant payments and trading.
                </p>
              </div>
              <div className="p-3.5 rounded-xl bg-[#080E20] border border-white/5 space-y-1">
                <div className="font-bold text-cyan-300">100% EVM Compatible</div>
                <p className="text-slate-400">
                  Deploy standard Solidity / Vyper contracts using Foundry, Hardhat, ethers.js, and Viem without modifications.
                </p>
              </div>
              <div className="p-3.5 rounded-xl bg-[#080E20] border border-white/5 space-y-1">
                <div className="font-bold text-cyan-300">Circle CCTP Native</div>
                <p className="text-slate-400">
                  Seamlessly bridge USDC across Ethereum, Base, and Arbitrum with 1:1 burn and mint directly into Arc L1.
                </p>
              </div>
            </div>
          </div>

          {/* Quick CLI Test command snippet */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs text-slate-300">
              <span className="font-semibold flex items-center gap-1.5">
                <Terminal className="w-3.5 h-3.5 text-blue-400" />
                Query Arc RPC (curl)
              </span>
              <span className="font-mono text-cyan-300">Chain ID: 5042002 (0x4cef52)</span>
            </div>
            <pre className="p-3 rounded-xl bg-[#050813] border border-white/10 font-mono text-[11px] text-cyan-300 overflow-x-auto">
{`curl -X POST https://rpc.testnet.arc.network \\
  -H "Content-Type: application/json" \\
  --data '{"jsonrpc":"2.0","method":"eth_chainId","params":[],"id":1}'`}
            </pre>
          </div>

          {/* Official Circle Links */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href={ARC_TESTNET_CONFIG.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold transition"
            >
              <Code2 className="w-3.5 h-3.5 text-blue-400" />
              <span>Circle arc-node GitHub</span>
              <ExternalLink className="w-3 h-3 text-slate-400" />
            </a>

            <a
              href={ARC_TESTNET_CONFIG.officialDocsUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold transition"
            >
              <Layers className="w-3.5 h-3.5 text-cyan-400" />
              <span>Official Arc Docs</span>
              <ExternalLink className="w-3 h-3 text-slate-400" />
            </a>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-white/10 bg-[#080E20] flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs transition cursor-pointer"
          >
            Got it
          </button>
        </div>
      </div>
    </div>
  );
};
