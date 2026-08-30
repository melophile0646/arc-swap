import React from 'react';
import { ExternalLink, BookOpen, Droplets, Radio, Code2 } from 'lucide-react';
import { ArcLogo, CircleBadge } from './ArcLogo';
import { ARC_TESTNET_CONFIG } from '../config/arcNetwork';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full border-t border-white/5 bg-[#050813] mt-20 text-xs text-slate-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
          {/* Col 1: Brand */}
          <div className="space-y-3 md:col-span-1">
            <ArcLogo size={32} withText={true} />
            <p className="text-slate-400 text-xs leading-relaxed">
              The high-performance Layer-1 blockchain with native USDC gas developed by Circle.
            </p>
            <CircleBadge />
          </div>

          {/* Col 2: Official Resources */}
          <div className="space-y-2.5">
            <div className="font-bold text-white uppercase text-[11px] tracking-wider">
              Official Resources
            </div>
            <ul className="space-y-2">
              <li>
                <a
                  href={ARC_TESTNET_CONFIG.officialWebsiteUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-cyan-300 transition flex items-center gap-1.5"
                >
                  <ExternalLink className="w-3.5 h-3.5 text-blue-400" />
                  <span>Arc Official Website</span>
                </a>
              </li>
              <li>
                <a
                  href={ARC_TESTNET_CONFIG.officialDocsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-cyan-300 transition flex items-center gap-1.5"
                >
                  <BookOpen className="w-3.5 h-3.5 text-blue-400" />
                  <span>Arc Documentation</span>
                </a>
              </li>
              <li>
                <a
                  href={ARC_TESTNET_CONFIG.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-cyan-300 transition flex items-center gap-1.5"
                >
                  <Code2 className="w-3.5 h-3.5 text-blue-400" />
                  <span>Circle arc-node (GitHub)</span>
                </a>
              </li>
              <li>
                <a
                  href={ARC_TESTNET_CONFIG.faucetUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-cyan-300 transition flex items-center gap-1.5"
                >
                  <Droplets className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Circle Official Faucet</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Network Parameters */}
          <div className="space-y-2.5">
            <div className="font-bold text-white uppercase text-[11px] tracking-wider">
              Arc Testnet Specs
            </div>
            <ul className="space-y-1.5 font-mono text-[11px]">
              <li className="flex justify-between">
                <span className="text-slate-500">Chain ID:</span>
                <span className="text-slate-200">5042002 (0x4cef52)</span>
              </li>
              <li className="flex justify-between">
                <span className="text-slate-500">Gas Token:</span>
                <span className="text-cyan-300 font-bold">USDC (Native)</span>
              </li>
              <li className="flex justify-between">
                <span className="text-slate-500">Consensus:</span>
                <span className="text-slate-200">Malachite BFT</span>
              </li>
              <li className="flex justify-between">
                <span className="text-slate-500">Execution:</span>
                <span className="text-slate-200">Reth-based EVM</span>
              </li>
              <li className="flex justify-between">
                <span className="text-slate-500">Block Time:</span>
                <span className="text-emerald-400 font-bold">~1.0s (Sub-second)</span>
              </li>
            </ul>
          </div>

          {/* Col 4: RPC Endpoint */}
          <div className="space-y-2.5">
            <div className="font-bold text-white uppercase text-[11px] tracking-wider">
              Live Testnet RPC
            </div>
            <div className="p-3 rounded-2xl bg-slate-900/90 border border-white/10 space-y-2">
              <div className="flex items-center gap-1.5 text-emerald-400 font-mono text-[11px]">
                <Radio className="w-3.5 h-3.5 animate-pulse" />
                <span>Live &amp; Operational</span>
              </div>
              <div className="text-[11px] font-mono text-cyan-300 break-all bg-black/40 p-2 rounded-xl border border-white/5 select-all">
                {ARC_TESTNET_CONFIG.rpcUrls[0]}
              </div>
              <div className="text-[10px] text-slate-500">
                Explorer:{' '}
                <a
                  href={ARC_TESTNET_CONFIG.blockExplorerUrls[0]}
                  target="_blank"
                  rel="noreferrer"
                  className="text-blue-400 hover:underline"
                >
                  {ARC_TESTNET_CONFIG.blockExplorerUrls[0]}
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/5 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-slate-500">
          <div>
            © {new Date().getFullYear()} Arc Swap DApp • Built for Circle Arc Layer-1 Ecosystem.
          </div>
          <div className="flex items-center gap-4">
            <span>Reth Engine</span>
            <span>•</span>
            <span>Malachite BFT</span>
            <span>•</span>
            <span>Native USDC Settlement</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
