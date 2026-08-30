import React from 'react';
import {
  Activity,
  Zap,
  Database,
  Cpu,
  BarChart3,
} from 'lucide-react';
import { useWeb3 } from '../context/Web3Context';
import { TokenIcon } from './TokenIcon';
import { formatCurrency } from '../utils/formatters';

export const AnalyticsCard: React.FC = () => {
  const { tokens, networkStatus } = useWeb3();

  const stats = [
    {
      label: '24h Trading Volume',
      value: '$6,420,890',
      change: '+14.2%',
      positive: true,
      icon: Activity,
      desc: 'Across all Arc AMM liquidity pairs',
    },
    {
      label: 'Total Value Locked (TVL)',
      value: '$26,750,000',
      change: '+8.7%',
      positive: true,
      icon: Database,
      desc: 'Total liquidity staked in Arc pools',
    },
    {
      label: 'Reth Execution Throughput',
      value: '2,850 TPS',
      change: 'Peak 4,000+',
      positive: true,
      icon: Cpu,
      desc: 'Sub-second finality with Malachite BFT',
    },
    {
      label: 'Avg. Gas per Swap (USDC)',
      value: '0.00015 USDC',
      change: '< $0.001',
      positive: true,
      icon: Zap,
      desc: 'Zero volatile gas tokens required',
    },
  ];

  return (
    <div className="w-full max-w-5xl mx-auto space-y-6">
      {/* Header */}
      <div className="p-6 rounded-3xl bg-[#0D152D]/95 border border-slate-700/80 shadow-2xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <div className="flex items-center gap-2">
            <BarChart3 className="w-6 h-6 text-cyan-400" />
            <h2 className="text-2xl font-bold text-white">Arc Protocol Analytics</h2>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Real-time on-chain metrics and liquidity statistics for Arc Layer-1 by Circle.
          </p>
        </div>

        {/* Live Block Pill */}
        <div className="flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-slate-900/90 border border-blue-500/30 text-xs font-mono text-cyan-300">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>Latest Block: #{networkStatus.blockNumber?.toLocaleString() || '59,581,145'}</span>
        </div>
      </div>

      {/* 4 Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <div
              key={idx}
              className="p-5 rounded-3xl bg-[#0D152D]/90 border border-slate-700/60 shadow-xl space-y-3 hover:border-blue-500/40 transition"
            >
              <div className="flex items-center justify-between">
                <div className="p-2.5 rounded-2xl bg-blue-600/10 text-cyan-400 border border-blue-500/20">
                  <Icon className="w-4 h-4" />
                </div>
                <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-mono">
                  {stat.change}
                </span>
              </div>
              <div>
                <span className="text-xs text-slate-400 block">{stat.label}</span>
                <div className="text-xl font-extrabold text-white font-mono mt-0.5">
                  {stat.value}
                </div>
                <span className="text-[10px] text-slate-500 block mt-1">{stat.desc}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Ecosystem Token Performance Table */}
      <div className="rounded-3xl bg-[#0D152D]/90 border border-slate-700/80 shadow-2xl overflow-hidden">
        <div className="p-5 border-b border-white/5 flex items-center justify-between">
          <h3 className="font-bold text-white text-base">Arc Ecosystem Assets</h3>
          <span className="text-xs text-slate-400">Tracked EVM &amp; Stablecoin Tokens</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-900/60 text-slate-400 uppercase font-semibold text-[10px] tracking-wider">
              <tr>
                <th className="py-3 px-5">Asset</th>
                <th className="py-3 px-4">Price (USD)</th>
                <th className="py-3 px-4">24h Change</th>
                <th className="py-3 px-4">Category</th>
                <th className="py-3 px-4">Role on Arc</th>
                <th className="py-3 px-5 text-right">Contract</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {tokens.map((tok) => {
                const isPos = tok.change24h >= 0;
                return (
                  <tr key={tok.id} className="hover:bg-white/5 transition">
                    <td className="py-4 px-5">
                      <div className="flex items-center gap-3">
                        <TokenIcon token={tok} size={28} />
                        <div>
                          <div className="font-bold text-white">{tok.name}</div>
                          <span className="text-[11px] text-slate-400 font-mono">{tok.symbol}</span>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-4 font-mono font-bold text-white">
                      {formatCurrency(tok.priceUSD)}
                    </td>
                    <td className="py-4 px-4 font-mono">
                      <span className={isPos ? 'text-emerald-400 font-bold' : 'text-rose-400 font-bold'}>
                        {isPos ? '+' : ''}
                        {tok.change24h}%
                      </span>
                    </td>
                    <td className="py-4 px-4">
                      <span className="px-2 py-0.5 rounded-md bg-slate-800 text-slate-300 font-medium text-[11px]">
                        {tok.category?.toUpperCase() || 'TOKEN'}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-slate-300 text-xs">
                      {tok.isNative ? (
                        <span className="text-cyan-400 font-semibold">Native Gas Token</span>
                      ) : (
                        tok.description?.substring(0, 38) + '...'
                      )}
                    </td>
                    <td className="py-4 px-5 text-right font-mono text-[11px] text-slate-400">
                      {tok.isNative ? 'Native (0x0)' : `${tok.address.substring(0, 6)}...${tok.address.substring(38)}`}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
