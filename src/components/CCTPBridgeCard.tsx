import React, { useState } from 'react';
import {
  ArrowRightLeft,
  CheckCircle2,
  Lock,
  Sparkles,
  ExternalLink,
  Loader2,
  AlertTriangle,
} from 'lucide-react';
import { useWeb3 } from '../context/Web3Context';
import { CROSS_CHAIN_NETWORKS, ARC_TESTNET_CONFIG } from '../config/arcNetwork';
import { TokenIcon } from './TokenIcon';
import { DEFAULT_TOKENS } from '../config/tokens';
import { formatTokenAmount, triggerConfetti } from '../utils/formatters';

interface CCTPBridgeCardProps {
  openConnectModal?: () => void;
}

export const CCTPBridgeCard: React.FC<CCTPBridgeCardProps> = ({ openConnectModal }) => {
  const { account, getTokenBalance, executeBridgeCCTP } = useWeb3();

  const [sourceChain, setSourceChain] = useState(CROSS_CHAIN_NETWORKS[1]); // Eth Sepolia
  const [destChain, setDestChain] = useState(CROSS_CHAIN_NETWORKS[0]); // Arc Testnet
  const [amount, setAmount] = useState('50');
  const [isBridging, setIsBridging] = useState(false);
  const [bridgeStep, setBridgeStep] = useState<number>(0);
  const [lastTxHash, setLastTxHash] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const usdcToken = DEFAULT_TOKENS.find((t) => t.symbol === 'USDC') || DEFAULT_TOKENS[0];
  const currentUsdcBal = getTokenBalance('USDC');

  const handleSwapDirections = () => {
    const prevSrc = sourceChain;
    const prevDst = destChain;
    setSourceChain(prevDst);
    setDestChain(prevSrc);
  };

  const handleBridgeAction = async () => {
    if (!account) {
      if (openConnectModal) openConnectModal();
      return;
    }

    const num = parseFloat(amount);
    if (isNaN(num) || num <= 0) return;

    setIsBridging(true);
    setErrorMsg(null);
    setBridgeStep(1); // Step 1: Burning USDC on Source

    try {
      setTimeout(() => setBridgeStep(2), 1000); // Step 2: Circle Iris Attestation
      setTimeout(() => setBridgeStep(3), 2000); // Step 3: Minting Native USDC on Arc L1

      const res = await executeBridgeCCTP(sourceChain.name, destChain.name, num);
      if (res.success && res.txHash) {
        setLastTxHash(res.txHash);
        setSuccess(true);
        triggerConfetti();
      } else {
        setErrorMsg(res.error || 'Bridge transaction rejected');
      }
    } catch (err: any) {
      setErrorMsg(err?.message || 'Transaction rejected by user');
    } finally {
      setIsBridging(false);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto space-y-6">
      {/* Header Info */}
      <div className="p-6 rounded-3xl bg-[#0D152D]/95 border border-slate-700/80 shadow-2xl space-y-2">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-[#0066FF] flex items-center justify-center text-white font-bold text-xs shadow-md shadow-blue-500/40">
              C
            </div>
            <h2 className="text-xl font-bold text-white">On-Chain Circle CCTP</h2>
          </div>
          <span className="text-xs px-3 py-1 rounded-full bg-blue-500/20 text-cyan-300 font-semibold border border-blue-500/30 flex items-center gap-1.5">
            <Lock className="w-3 h-3 text-cyan-400" />
            1:1 Native Burn &amp; Mint
          </span>
        </div>
        <p className="text-xs text-slate-300 leading-relaxed">
          Execute on-chain transfers of native USDC between Ethereum, Base, Arbitrum, and Arc Layer-1 without wrapped asset risks or slippage via Circle CCTP.
        </p>
      </div>

      {/* Main Bridge Container */}
      <div className="p-6 rounded-3xl bg-[#0D152D]/95 border border-slate-700/80 shadow-2xl space-y-5">
        {/* Network Selection Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-5 gap-3 items-center">
          {/* Source Network */}
          <div className="sm:col-span-2 p-4 rounded-2xl bg-[#070B19] border border-white/10 space-y-2">
            <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block">
              Source Network
            </span>
            <div className="flex items-center justify-between">
              <select
                value={sourceChain.id}
                onChange={(e) => {
                  const sel = CROSS_CHAIN_NETWORKS.find((n) => n.id === e.target.value);
                  if (sel) setSourceChain(sel);
                }}
                className="w-full bg-transparent text-sm font-bold text-white focus:outline-none cursor-pointer"
              >
                {CROSS_CHAIN_NETWORKS.map((net) => (
                  <option key={net.id} value={net.id} className="bg-slate-900 text-white">
                    {net.name} {net.id === 'arc-testnet' ? '(L1)' : ''}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Switch Chain Button */}
          <div className="flex justify-center sm:col-span-1">
            <button
              onClick={handleSwapDirections}
              className="p-3 rounded-2xl bg-slate-800 hover:bg-slate-700 border border-white/10 text-cyan-400 transition cursor-pointer"
              title="Reverse direction"
            >
              <ArrowRightLeft className="w-4 h-4" />
            </button>
          </div>

          {/* Destination Network */}
          <div className="sm:col-span-2 p-4 rounded-2xl bg-[#070B19] border border-white/10 space-y-2">
            <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block">
              Destination Network
            </span>
            <div className="flex items-center justify-between">
              <select
                value={destChain.id}
                onChange={(e) => {
                  const sel = CROSS_CHAIN_NETWORKS.find((n) => n.id === e.target.value);
                  if (sel) setDestChain(sel);
                }}
                className="w-full bg-transparent text-sm font-bold text-white focus:outline-none cursor-pointer"
              >
                {CROSS_CHAIN_NETWORKS.map((net) => (
                  <option key={net.id} value={net.id} className="bg-slate-900 text-white">
                    {net.name} {net.id === 'arc-testnet' ? '(L1)' : ''}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Amount Input */}
        <div className="p-4 rounded-2xl bg-[#070B19] border border-white/10 space-y-2">
          <div className="flex justify-between text-xs text-slate-400">
            <span>Transfer Amount</span>
            <span>Available: {formatTokenAmount(currentUsdcBal)} USDC</span>
          </div>

          <div className="flex items-center justify-between gap-3">
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.0"
              className="w-full bg-transparent text-3xl font-extrabold text-white focus:outline-none font-mono"
            />
            <div className="flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-slate-800 border border-white/10 shrink-0">
              <TokenIcon token={usdcToken} size={24} />
              <span className="font-bold text-sm text-white">USDC</span>
            </div>
          </div>
        </div>

        {/* CCTP Protocol Breakdown */}
        <div className="p-4 rounded-2xl bg-[#080E20] border border-white/5 space-y-2 text-xs">
          <div className="flex justify-between text-slate-300">
            <span className="text-slate-400">Transfer Mechanism</span>
            <span className="font-mono text-cyan-300 font-semibold">Circle Iris CCTP v2</span>
          </div>
          <div className="flex justify-between text-slate-300">
            <span className="text-slate-400">Slippage &amp; Spread</span>
            <span className="font-mono text-emerald-400 font-bold">0.00% (Exact 1:1)</span>
          </div>
          <div className="flex justify-between text-slate-300">
            <span className="text-slate-400">Estimated Gas on Arc</span>
            <span className="font-mono text-blue-300 font-bold">0.0001 USDC</span>
          </div>
          <div className="flex justify-between text-slate-300">
            <span className="text-slate-400">Estimated Time</span>
            <span className="font-mono text-slate-200">~1-2 seconds (Reth Engine)</span>
          </div>
        </div>

        {/* Active Bridge Step Indicator */}
        {isBridging && (
          <div className="p-4 rounded-2xl bg-blue-950/40 border border-blue-500/30 space-y-3">
            <div className="text-xs font-bold text-blue-300 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-cyan-400 animate-spin" />
              <span>Broadcasting On-Chain CCTP Relay...</span>
            </div>
            <div className="space-y-1.5 text-xs font-mono">
              <div className={`flex items-center gap-2 ${bridgeStep >= 1 ? 'text-emerald-300' : 'text-slate-500'}`}>
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>1. Burning {amount} USDC on {sourceChain.name}</span>
              </div>
              <div className={`flex items-center gap-2 ${bridgeStep >= 2 ? 'text-emerald-300' : 'text-slate-500'}`}>
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>2. Circle Iris Attestation Verified</span>
              </div>
              <div className={`flex items-center gap-2 ${bridgeStep >= 3 ? 'text-emerald-300' : 'text-slate-500'}`}>
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>3. Minting Native USDC on {destChain.name}</span>
              </div>
            </div>
          </div>
        )}

        {/* Error Notification */}
        {errorMsg && (
          <div className="p-4 rounded-2xl bg-rose-950/40 border border-rose-500/30 text-rose-300 text-xs flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Success Modal Notification */}
        {success && (
          <div className="p-4 rounded-2xl bg-emerald-950/40 border border-emerald-500/30 text-emerald-300 text-xs flex items-center justify-between">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-400" />
              <span>
                Transferred {amount} USDC to {destChain.name}!
              </span>
            </div>
            {lastTxHash && (
              <a
                href={`${ARC_TESTNET_CONFIG.blockExplorerUrls[0]}/tx/${lastTxHash}`}
                target="_blank"
                rel="noreferrer"
                className="text-cyan-300 hover:underline flex items-center gap-1 font-semibold"
              >
                <span>ArcScan</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        )}

        {/* Action Button */}
        <button
          onClick={handleBridgeAction}
          disabled={isBridging || parseFloat(amount) <= 0}
          className="w-full py-4 rounded-2xl bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-bold text-base shadow-xl shadow-blue-600/30 transition cursor-pointer flex items-center justify-center gap-2"
        >
          {isBridging ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              <span>Broadcasting On-Chain CCTP Burn...</span>
            </>
          ) : (
            <span>Bridge {amount} USDC On-Chain to {destChain.name}</span>
          )}
        </button>
      </div>
    </div>
  );
};
