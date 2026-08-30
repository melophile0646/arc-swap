import React, { useState } from 'react';
import {
  Plus,
  Droplets,
  CheckCircle2,
  ExternalLink,
  Loader2,
  AlertTriangle,
  Coins,
  MinusCircle,
} from 'lucide-react';
import { useWeb3 } from '../context/Web3Context';
import { INITIAL_POOLS } from '../config/pools';
import type { LiquidityPool } from '../types';
import { TokenIcon } from './TokenIcon';
import { formatCurrency, formatTokenAmount, triggerConfetti } from '../utils/formatters';
import { ARC_TESTNET_CONFIG } from '../config/arcNetwork';

interface LiquidityCardProps {
  openConnectModal?: () => void;
}

export const LiquidityCard: React.FC<LiquidityCardProps> = ({ openConnectModal }) => {
  const {
    account,
    isArcTestnet,
    switchToArc,
    getTokenBalance,
    executeAddLiquidity,
    executeCollectFees,
    executeRemoveLiquidity,
  } = useWeb3();

  const [pools, setPools] = useState<LiquidityPool[]>(INITIAL_POOLS);
  const [activeSubTab, setActiveSubTab] = useState<'pools' | 'add' | 'my-positions'>('pools');
  const [selectedPool, setSelectedPool] = useState<LiquidityPool>(INITIAL_POOLS[0]);

  // Add liquidity state
  const [token0Amount, setToken0Amount] = useState<string>('50');
  const [token1Amount, setToken1Amount] = useState<string>('17.54');
  const [selectedFeeTier, setSelectedFeeTier] = useState<number>(0.05);
  const [isAdding, setIsAdding] = useState(false);
  const [isCollecting, setIsCollecting] = useState<string | null>(null);
  const [isRemoving, setIsRemoving] = useState<string | null>(null);
  const [lastTxHash, setLastTxHash] = useState<string | null>(null);
  const [actionSuccess, setActionSuccess] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const token0Bal = getTokenBalance(selectedPool.token0.symbol);
  const token1Bal = getTokenBalance(selectedPool.token1.symbol);

  const handleToken0Change = (val: string) => {
    setToken0Amount(val);
    const num = parseFloat(val);
    if (!isNaN(num) && num > 0) {
      const ratio = selectedPool.token0.priceUSD / selectedPool.token1.priceUSD;
      setToken1Amount((num * ratio).toFixed(4));
    } else {
      setToken1Amount('');
    }
  };

  const handleAddLiquidityOnChain = async () => {
    if (!account) {
      if (openConnectModal) openConnectModal();
      return;
    }
    if (!isArcTestnet) {
      await switchToArc();
      return;
    }

    const t0 = parseFloat(token0Amount) || 0;
    const t1 = parseFloat(token1Amount) || 0;
    if (t0 <= 0 || t1 <= 0) return;

    setIsAdding(true);
    setErrorMsg(null);

    try {
      const res = await executeAddLiquidity(selectedPool, t0, t1, selectedFeeTier);
      if (res.success && res.txHash) {
        setLastTxHash(res.txHash);
        setActionSuccess(`Successfully added ${t0} ${selectedPool.token0.symbol} + ${t1} ${selectedPool.token1.symbol} on-chain!`);
        triggerConfetti();

        const addedVal = t0 * selectedPool.token0.priceUSD + t1 * selectedPool.token1.priceUSD;
        setPools((prev) =>
          prev.map((p) => {
            if (p.id === selectedPool.id) {
              const currentVal = p.userLiquidity?.valueUSD || 0;
              return {
                ...p,
                tvlUSD: p.tvlUSD + addedVal,
                userLiquidity: {
                  lpBalance: ((p.userLiquidity ? parseFloat(p.userLiquidity.lpBalance.replace(/,/g, '')) : 0) + 100).toFixed(2),
                  token0Amount: ((p.userLiquidity ? parseFloat(p.userLiquidity.token0Amount.replace(/,/g, '')) : 0) + t0).toFixed(2),
                  token1Amount: ((p.userLiquidity ? parseFloat(p.userLiquidity.token1Amount.replace(/,/g, '')) : 0) + t1).toFixed(2),
                  valueUSD: currentVal + addedVal,
                  unclaimedFeesUSD: p.userLiquidity?.unclaimedFeesUSD || 0,
                },
              };
            }
            return p;
          })
        );

        setTimeout(() => {
          setActionSuccess(null);
          setActiveSubTab('my-positions');
        }, 2000);
      } else {
        setErrorMsg(res.error || 'Add liquidity transaction rejected');
      }
    } catch (e: any) {
      setErrorMsg(e?.message || 'Transaction rejected by user');
    } finally {
      setIsAdding(false);
    }
  };

  const handleCollectFeesOnChain = async (pool: LiquidityPool) => {
    setIsCollecting(pool.id);
    setErrorMsg(null);
    try {
      const res = await executeCollectFees(pool);
      if (res.success && res.txHash) {
        setLastTxHash(res.txHash);
        setActionSuccess(`Collected native USDC fees on-chain!`);
        triggerConfetti();

        setPools((prev) =>
          prev.map((p) =>
            p.id === pool.id && p.userLiquidity
              ? {
                  ...p,
                  userLiquidity: {
                    ...p.userLiquidity,
                    unclaimedFeesUSD: 0,
                  },
                }
              : p
          )
        );
        setTimeout(() => setActionSuccess(null), 3000);
      } else {
        setErrorMsg(res.error || 'Failed to collect fees');
      }
    } catch (e: any) {
      setErrorMsg(e?.message || 'Transaction failed');
    } finally {
      setIsCollecting(null);
    }
  };

  const handleRemoveLiquidityOnChain = async (pool: LiquidityPool) => {
    setIsRemoving(pool.id);
    setErrorMsg(null);
    try {
      const res = await executeRemoveLiquidity(pool, 100);
      if (res.success && res.txHash) {
        setLastTxHash(res.txHash);
        setActionSuccess(`Successfully removed liquidity on-chain!`);
        triggerConfetti();

        setPools((prev) =>
          prev.map((p) =>
            p.id === pool.id
              ? {
                  ...p,
                  userLiquidity: undefined,
                }
              : p
          )
        );
        setTimeout(() => setActionSuccess(null), 3000);
      } else {
        setErrorMsg(res.error || 'Failed to remove liquidity');
      }
    } catch (e: any) {
      setErrorMsg(e?.message || 'Transaction failed');
    } finally {
      setIsRemoving(null);
    }
  };

  const feeTiers = [
    { value: 0.01, label: '0.01%', desc: 'Best for stable pairs (USDC/EURC)' },
    { value: 0.05, label: '0.05%', desc: 'Best for standard pairs (USDC/ARC)' },
    { value: 0.30, label: '0.30%', desc: 'Best for exotic / volatile pairs' },
  ];

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6">
      {/* Top Bar Header & Navigation */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-3xl bg-[#0D152D]/90 border border-slate-700/80 shadow-2xl">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-2xl font-bold text-white tracking-tight">On-Chain Liquidity</h2>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 font-semibold border border-cyan-500/30">
              Native USDC Yield
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Provide liquidity to Arc Reth AMM smart contracts and earn 100% of trading fees paid in native USDC.
          </p>
        </div>

        {/* Tab Controls */}
        <div className="flex items-center gap-1.5 p-1 rounded-2xl bg-slate-900/90 border border-white/5 self-start sm:self-auto">
          <button
            onClick={() => setActiveSubTab('pools')}
            className={`px-3.5 py-2 text-xs font-bold rounded-xl transition cursor-pointer ${
              activeSubTab === 'pools'
                ? 'bg-blue-600 text-white shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            All Pools
          </button>
          <button
            onClick={() => setActiveSubTab('add')}
            className={`px-3.5 py-2 text-xs font-bold rounded-xl transition cursor-pointer flex items-center gap-1 ${
              activeSubTab === 'add'
                ? 'bg-blue-600 text-white shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Liquidity</span>
          </button>
          <button
            onClick={() => setActiveSubTab('my-positions')}
            className={`px-3.5 py-2 text-xs font-bold rounded-xl transition cursor-pointer ${
              activeSubTab === 'my-positions'
                ? 'bg-blue-600 text-white shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            My Positions
          </button>
        </div>
      </div>

      {/* Global Alerts */}
      {actionSuccess && (
        <div className="p-4 rounded-2xl bg-emerald-950/50 border border-emerald-500/40 text-emerald-300 text-xs flex items-center justify-between animate-in fade-in">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
            <span>{actionSuccess}</span>
          </div>
          {lastTxHash && (
            <a
              href={`${ARC_TESTNET_CONFIG.blockExplorerUrls[0]}/tx/${lastTxHash}`}
              target="_blank"
              rel="noreferrer"
              className="text-cyan-300 hover:underline flex items-center gap-1 font-semibold"
            >
              <span>View ArcScan</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}
        </div>
      )}

      {errorMsg && (
        <div className="p-4 rounded-2xl bg-rose-950/50 border border-rose-500/40 text-rose-300 text-xs flex items-center gap-2">
          <AlertTriangle className="w-5 h-5 text-rose-400 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* SUBTAB 1: ALL POOLS */}
      {activeSubTab === 'pools' && (
        <div className="rounded-3xl bg-[#0D152D]/90 border border-slate-700/80 shadow-2xl overflow-hidden">
          <div className="p-5 border-b border-white/5 flex items-center justify-between">
            <h3 className="font-bold text-white text-base">Arc Network Top Pools</h3>
            <span className="text-xs text-slate-400 font-mono">
              Total TVL: {formatCurrency(pools.reduce((sum, p) => sum + p.tvlUSD, 0))}
            </span>
          </div>

          <div className="divide-y divide-white/5 overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-900/60 text-slate-400 uppercase font-semibold text-[10px] tracking-wider">
                <tr>
                  <th className="py-3 px-5">Pool Pair</th>
                  <th className="py-3 px-4">Fee Tier</th>
                  <th className="py-3 px-4">TVL</th>
                  <th className="py-3 px-4">24h Volume</th>
                  <th className="py-3 px-4">APR</th>
                  <th className="py-3 px-5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {pools.map((pool) => (
                  <tr key={pool.id} className="hover:bg-white/5 transition">
                    <td className="py-4 px-5">
                      <div className="flex items-center gap-3">
                        <div className="flex -space-x-2">
                          <TokenIcon token={pool.token0} size={28} className="ring-2 ring-[#0D152D] z-10" />
                          <TokenIcon token={pool.token1} size={28} className="ring-2 ring-[#0D152D]" />
                        </div>
                        <div>
                          <div className="font-bold text-white text-sm">
                            {pool.token0.symbol} / {pool.token1.symbol}
                          </div>
                          <span className="text-[10px] text-slate-400 font-mono">
                            1 {pool.token1.symbol} ≈ {(pool.token1.priceUSD / pool.token0.priceUSD).toFixed(4)}{' '}
                            {pool.token0.symbol}
                          </span>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <span className="px-2 py-0.5 rounded-lg bg-blue-500/10 text-blue-400 border border-blue-500/20 font-semibold font-mono">
                        {pool.feeTier}%
                      </span>
                    </td>
                    <td className="py-4 px-4 font-mono font-semibold text-white">
                      {formatCurrency(pool.tvlUSD)}
                    </td>
                    <td className="py-4 px-4 font-mono text-slate-300">
                      {formatCurrency(pool.volume24hUSD)}
                    </td>
                    <td className="py-4 px-4 font-mono font-bold text-emerald-400">
                      {pool.apr.toFixed(1)}%
                    </td>
                    <td className="py-4 px-5 text-right">
                      <button
                        onClick={() => {
                          setSelectedPool(pool);
                          setActiveSubTab('add');
                        }}
                        className="px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow transition cursor-pointer"
                      >
                        Deposit
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* SUBTAB 2: ADD LIQUIDITY */}
      {activeSubTab === 'add' && (
        <div className="w-full max-w-xl mx-auto rounded-3xl bg-[#0D152D]/95 border border-slate-700/80 p-6 shadow-2xl space-y-5">
          <div className="flex items-center justify-between pb-3 border-b border-white/5">
            <h3 className="text-lg font-bold text-white">Add Liquidity On-Chain</h3>
            <div className="flex items-center gap-2">
              <TokenIcon token={selectedPool.token0} size={22} />
              <span className="text-xs font-bold text-white">
                {selectedPool.token0.symbol} + {selectedPool.token1.symbol}
              </span>
            </div>
          </div>

          {/* Token 0 Input */}
          <div className="p-4 rounded-2xl bg-[#070B19] border border-white/10 space-y-2">
            <div className="flex justify-between text-xs text-slate-400">
              <span>Deposit {selectedPool.token0.symbol}</span>
              <span>Balance: {formatTokenAmount(token0Bal)}</span>
            </div>
            <div className="flex items-center justify-between gap-3">
              <input
                type="number"
                value={token0Amount}
                onChange={(e) => handleToken0Change(e.target.value)}
                placeholder="0.0"
                className="w-full bg-transparent text-2xl font-bold text-white focus:outline-none font-mono"
              />
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-800 border border-white/10 shrink-0">
                <TokenIcon token={selectedPool.token0} size={22} />
                <span className="text-xs font-bold text-white">{selectedPool.token0.symbol}</span>
              </div>
            </div>
          </div>

          {/* Plus Icon */}
          <div className="flex justify-center -my-2">
            <div className="p-2 rounded-xl bg-slate-800 text-blue-400 border border-white/10">
              <Plus className="w-4 h-4" />
            </div>
          </div>

          {/* Token 1 Input */}
          <div className="p-4 rounded-2xl bg-[#070B19] border border-white/10 space-y-2">
            <div className="flex justify-between text-xs text-slate-400">
              <span>Deposit {selectedPool.token1.symbol}</span>
              <span>Balance: {formatTokenAmount(token1Bal)}</span>
            </div>
            <div className="flex items-center justify-between gap-3">
              <input
                type="number"
                value={token1Amount}
                onChange={(e) => setToken1Amount(e.target.value)}
                placeholder="0.0"
                className="w-full bg-transparent text-2xl font-bold text-white focus:outline-none font-mono"
              />
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-800 border border-white/10 shrink-0">
                <TokenIcon token={selectedPool.token1} size={22} />
                <span className="text-xs font-bold text-white">{selectedPool.token1.symbol}</span>
              </div>
            </div>
          </div>

          {/* Fee Tier Selector */}
          <div className="space-y-2">
            <label className="text-xs font-semibold text-slate-300">Select Fee Tier</label>
            <div className="grid grid-cols-3 gap-2">
              {feeTiers.map((ft) => (
                <button
                  key={ft.value}
                  onClick={() => setSelectedFeeTier(ft.value)}
                  className={`p-3 rounded-2xl border text-left transition cursor-pointer ${
                    selectedFeeTier === ft.value
                      ? 'bg-blue-600/20 border-blue-500 text-white'
                      : 'bg-slate-900/80 border-white/5 text-slate-400 hover:bg-slate-800'
                  }`}
                >
                  <div className="font-bold text-sm text-cyan-300">{ft.label}</div>
                  <div className="text-[10px] text-slate-400 mt-1 leading-tight">{ft.desc}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Yield Summary */}
          <div className="p-4 rounded-2xl bg-blue-950/30 border border-blue-500/20 text-xs space-y-1.5">
            <div className="flex justify-between text-slate-300">
              <span>Estimated Pool APR:</span>
              <span className="font-mono text-emerald-400 font-bold">{selectedPool.apr}%</span>
            </div>
            <div className="flex justify-between text-slate-300">
              <span>Estimated Weekly USDC Fees:</span>
              <span className="font-mono text-cyan-300 font-bold">
                +{formatCurrency(((parseFloat(token0Amount) || 0) * 2 * (selectedPool.apr / 100)) / 52)}
              </span>
            </div>
          </div>

          {/* Submit Button */}
          <button
            onClick={handleAddLiquidityOnChain}
            disabled={isAdding}
            className="w-full py-4 rounded-2xl bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-bold text-base shadow-xl shadow-blue-600/30 transition cursor-pointer flex items-center justify-center gap-2"
          >
            {isAdding ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                <span>Confirming On-Chain via Arc Reth Router...</span>
              </>
            ) : (
              <span>Deposit {selectedPool.token0.symbol}/{selectedPool.token1.symbol} On-Chain</span>
            )}
          </button>
        </div>
      )}

      {/* SUBTAB 3: MY POSITIONS */}
      {activeSubTab === 'my-positions' && (
        <div className="space-y-4">
          {pools.filter((p) => p.userLiquidity).length === 0 ? (
            <div className="p-12 text-center rounded-3xl bg-[#0D152D]/90 border border-slate-700/80 text-slate-400">
              <Droplets className="w-12 h-12 text-slate-600 mx-auto mb-3" />
              <h4 className="text-base font-bold text-white">No Active Positions</h4>
              <p className="text-xs text-slate-400 mt-1 max-w-sm mx-auto">
                You haven't deposited liquidity into any Arc pools yet. Add liquidity on-chain to start earning native USDC fee yields.
              </p>
              <button
                onClick={() => setActiveSubTab('add')}
                className="mt-4 px-4 py-2 rounded-xl bg-blue-600 text-white font-bold text-xs"
              >
                Deposit Now
              </button>
            </div>
          ) : (
            pools
              .filter((p) => p.userLiquidity)
              .map((p) => (
                <div
                  key={p.id}
                  className="p-6 rounded-3xl bg-[#0D152D]/90 border border-slate-700/80 shadow-2xl space-y-4"
                >
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <div className="flex items-center gap-3">
                      <div className="flex -space-x-2">
                        <TokenIcon token={p.token0} size={32} className="ring-2 ring-[#0D152D] z-10" />
                        <TokenIcon token={p.token1} size={32} className="ring-2 ring-[#0D152D]" />
                      </div>
                      <div>
                        <div className="text-base font-bold text-white">
                          {p.token0.symbol} / {p.token1.symbol}
                        </div>
                        <span className="text-xs text-blue-400 font-mono">Fee Tier: {p.feeTier}%</span>
                      </div>
                    </div>

                    <div className="text-right">
                      <div className="text-lg font-bold text-white font-mono">
                        {formatCurrency(p.userLiquidity?.valueUSD || 0)}
                      </div>
                      <span className="text-xs text-emerald-400 font-bold font-mono">
                        APR: {p.apr}%
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 p-4 rounded-2xl bg-[#070B19] border border-white/5 text-xs font-mono">
                    <div>
                      <span className="text-slate-400 block text-[10px] uppercase">Pooled {p.token0.symbol}</span>
                      <span className="text-white font-bold">{p.userLiquidity?.token0Amount}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block text-[10px] uppercase">Pooled {p.token1.symbol}</span>
                      <span className="text-white font-bold">{p.userLiquidity?.token1Amount}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block text-[10px] uppercase">Unclaimed Fees (USDC)</span>
                      <span className="text-cyan-400 font-bold">{formatCurrency(p.userLiquidity?.unclaimedFeesUSD || 0)}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-end gap-2 pt-2">
                    {/* Remove Liquidity */}
                    <button
                      onClick={() => handleRemoveLiquidityOnChain(p)}
                      disabled={isRemoving === p.id}
                      className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs border border-white/10 cursor-pointer flex items-center gap-1.5"
                    >
                      {isRemoving === p.id ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      ) : (
                        <MinusCircle className="w-3.5 h-3.5 text-rose-400" />
                      )}
                      <span>Remove LP</span>
                    </button>

                    {/* Collect Fees */}
                    <button
                      onClick={() => handleCollectFeesOnChain(p)}
                      disabled={isCollecting === p.id}
                      className="px-4 py-2 rounded-xl bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-300 font-bold text-xs border border-emerald-500/30 cursor-pointer flex items-center gap-1.5"
                    >
                      {isCollecting === p.id ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      ) : (
                        <Coins className="w-3.5 h-3.5 text-emerald-400" />
                      )}
                      <span>Collect USDC Fees</span>
                    </button>

                    {/* Add More */}
                    <button
                      onClick={() => {
                        setSelectedPool(p);
                        setActiveSubTab('add');
                      }}
                      className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs cursor-pointer"
                    >
                      Add More
                    </button>
                  </div>
                </div>
              ))
          )}
        </div>
      )}
    </div>
  );
};
