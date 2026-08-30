import React, { useState, useEffect } from 'react';
import {
  ArrowDownUp,
  ChevronDown,
  Zap,
  Info,
  ExternalLink,
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  Loader2,
  TrendingUp,
} from 'lucide-react';
import { useWeb3 } from '../context/Web3Context';
import type { Token } from '../types';
import { TokenIcon } from './TokenIcon';
import { TokenSelectModal } from './TokenSelectModal';
import { calculateSwapOutput } from '../config/pools';
import { formatCurrency, formatTokenAmount, triggerConfetti } from '../utils/formatters';
import { ARC_TESTNET_CONFIG } from '../config/arcNetwork';

interface SwapCardProps {
  slippage: number;
  deadline: number;
  openSettings: () => void;
  openFaucet: () => void;
  openConnectModal: () => void;
  showChart: boolean;
  setShowChart: (val: boolean) => void;
  selectedFromToken: Token;
  setSelectedFromToken: (t: Token) => void;
  selectedToToken: Token;
  setSelectedToToken: (t: Token) => void;
}

export const SwapCard: React.FC<SwapCardProps> = ({
  slippage,
  openFaucet,
  openConnectModal,
  showChart,
  setShowChart,
  selectedFromToken,
  setSelectedFromToken,
  selectedToToken,
  setSelectedToToken,
}) => {
  const {
    tokens,
    account,
    isArcTestnet,
    switchToArc,
    executeSwap,
    getTokenBalance,
  } = useWeb3();

  const [fromAmount, setFromAmount] = useState<string>('10');
  const [toAmount, setToAmount] = useState<string>('');
  const [isSelectingFrom, setIsSelectingFrom] = useState(false);
  const [isSelectingTo, setIsSelectingTo] = useState(false);
  const [isSwapping, setIsSwapping] = useState(false);
  const [invertRate, setInvertRate] = useState(false);
  const [lastTxHash, setLastTxHash] = useState<string | null>(null);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const fromBal = getTokenBalance(selectedFromToken.symbol);
  const toBal = getTokenBalance(selectedToToken.symbol);

  useEffect(() => {
    const num = parseFloat(fromAmount);
    if (!isNaN(num) && num > 0) {
      const result = calculateSwapOutput(num, selectedFromToken, selectedToToken, 0.05);
      setToAmount(result.amountOut.toFixed(6));
    } else {
      setToAmount('');
    }
  }, [fromAmount, selectedFromToken, selectedToToken]);

  const handleFlipTokens = () => {
    const prevFrom = selectedFromToken;
    const prevTo = selectedToToken;
    setSelectedFromToken(prevTo);
    setSelectedToToken(prevFrom);
    setFromAmount(toAmount || '10');
  };

  const handlePercentage = (pct: number) => {
    const calculated = (fromBal * pct).toFixed(selectedFromToken.decimals === 18 ? 4 : 2);
    setFromAmount(calculated);
  };

  const numFrom = parseFloat(fromAmount) || 0;
  const numTo = parseFloat(toAmount) || 0;
  const isInsufficientBalance = numFrom > fromBal;

  const rate = selectedToToken.priceUSD > 0 ? selectedFromToken.priceUSD / selectedToToken.priceUSD : 0;
  const invRate = rate > 0 ? 1 / rate : 0;

  const minReceived = numTo * (1 - slippage / 100);
  const priceImpact = Math.min((numFrom * selectedFromToken.priceUSD) / 50000, 0.08) * 100;

  const handleSwapAction = async () => {
    if (!account) {
      openConnectModal();
      return;
    }

    if (!isArcTestnet) {
      await switchToArc();
      return;
    }

    if (isInsufficientBalance) return;
    if (numFrom <= 0) return;

    setIsSwapping(true);
    setErrorMessage(null);

    try {
      const res = await executeSwap(selectedFromToken, selectedToToken, numFrom, numTo);
      if (res.success && res.txHash) {
        setLastTxHash(res.txHash);
        setShowSuccessModal(true);
        triggerConfetti();
      } else {
        setErrorMessage(res.error || 'Swap execution rejected or failed');
      }
    } catch (err: any) {
      setErrorMessage(err?.message || 'Transaction rejected by user');
    } finally {
      setIsSwapping(false);
    }
  };

  return (
    <>
      <div className="w-full max-w-lg mx-auto rounded-3xl bg-[#0D152D]/95 border border-slate-700/80 p-5 sm:p-6 shadow-2xl shadow-blue-950/60 arc-glow-card relative">
        {/* Header Bar */}
        <div className="flex items-center justify-between pb-4 mb-4 border-b border-white/5">
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-bold text-white tracking-tight">On-Chain Swap</h2>
            <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-blue-500/15 border border-blue-500/30 text-[11px] font-semibold text-blue-300">
              <Zap className="w-3 h-3 text-cyan-400" />
              <span>Native USDC Gas</span>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            {/* Chart toggle */}
            <button
              onClick={() => setShowChart(!showChart)}
              className={`p-2 rounded-xl border text-xs font-semibold transition cursor-pointer flex items-center gap-1.5 ${
                showChart
                  ? 'bg-blue-600/30 border-blue-500/50 text-blue-300'
                  : 'bg-slate-900/80 border-white/5 text-slate-400 hover:text-white'
              }`}
              title="Toggle Price Chart"
            >
              <TrendingUp className="w-4 h-4 text-cyan-400" />
              <span className="hidden sm:inline">Chart</span>
            </button>

            {/* Quick Faucet Link */}
            <button
              onClick={openFaucet}
              className="p-2 rounded-xl bg-slate-900/80 hover:bg-slate-800 border border-white/5 text-cyan-300 hover:text-cyan-200 transition cursor-pointer text-xs font-semibold"
              title="Get Test Tokens"
            >
              Get USDC
            </button>
          </div>
        </div>

        {/* FROM Token Input Box */}
        <div className="p-4 rounded-2xl bg-[#070B19]/90 border border-white/10 hover:border-blue-500/40 transition">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
            <span className="font-semibold text-slate-300">You Pay</span>
            <div className="flex items-center gap-1.5">
              <span>Balance: {formatTokenAmount(fromBal)}</span>
              {fromBal > 0 && (
                <div className="flex items-center gap-1 ml-1">
                  <button
                    onClick={() => handlePercentage(0.5)}
                    className="px-1.5 py-0.5 rounded bg-blue-500/20 text-blue-300 text-[10px] font-bold hover:bg-blue-500/30 cursor-pointer"
                  >
                    50%
                  </button>
                  <button
                    onClick={() => handlePercentage(1)}
                    className="px-1.5 py-0.5 rounded bg-cyan-500/20 text-cyan-300 text-[10px] font-bold hover:bg-cyan-500/30 cursor-pointer"
                  >
                    MAX
                  </button>
                </div>
              )}
            </div>
          </div>

          <div className="flex items-center justify-between gap-3">
            <input
              type="number"
              placeholder="0.0"
              value={fromAmount}
              onChange={(e) => setFromAmount(e.target.value)}
              className="w-full bg-transparent text-2xl sm:text-3xl font-extrabold text-white placeholder-slate-600 focus:outline-none font-mono"
            />

            <button
              onClick={() => setIsSelectingFrom(true)}
              className="flex items-center gap-2 px-3 py-2 rounded-2xl bg-slate-800/90 hover:bg-slate-700/90 border border-white/10 text-white font-bold text-sm shadow-md transition cursor-pointer shrink-0"
            >
              <TokenIcon token={selectedFromToken} size={26} />
              <span>{selectedFromToken.symbol}</span>
              <ChevronDown className="w-4 h-4 text-slate-400" />
            </button>
          </div>

          <div className="flex items-center justify-between text-xs text-slate-400 mt-2">
            <span>≈ {formatCurrency(numFrom * selectedFromToken.priceUSD)}</span>
            {selectedFromToken.isNative && (
              <span className="text-[10px] text-cyan-400 font-medium">Arc Native Currency</span>
            )}
          </div>
        </div>

        {/* Switch Tokens Button */}
        <div className="relative flex justify-center -my-3 z-10">
          <button
            onClick={handleFlipTokens}
            className="p-2.5 rounded-2xl bg-[#0F1C3F] hover:bg-[#152758] border-2 border-[#070B19] text-cyan-400 shadow-xl hover:shadow-cyan-500/20 transition transform hover:rotate-180 duration-300 cursor-pointer"
            title="Switch Tokens"
          >
            <ArrowDownUp className="w-4 h-4" />
          </button>
        </div>

        {/* TO Token Input Box */}
        <div className="p-4 rounded-2xl bg-[#070B19]/90 border border-white/10 hover:border-blue-500/40 transition">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
            <span className="font-semibold text-slate-300">You Receive</span>
            <span>Balance: {formatTokenAmount(toBal)}</span>
          </div>

          <div className="flex items-center justify-between gap-3">
            <input
              type="text"
              readOnly
              placeholder="0.0"
              value={toAmount}
              className="w-full bg-transparent text-2xl sm:text-3xl font-extrabold text-white placeholder-slate-600 focus:outline-none font-mono"
            />

            <button
              onClick={() => setIsSelectingTo(true)}
              className="flex items-center gap-2 px-3 py-2 rounded-2xl bg-slate-800/90 hover:bg-slate-700/90 border border-white/10 text-white font-bold text-sm shadow-md transition cursor-pointer shrink-0"
            >
              <TokenIcon token={selectedToToken} size={26} />
              <span>{selectedToToken.symbol}</span>
              <ChevronDown className="w-4 h-4 text-slate-400" />
            </button>
          </div>

          <div className="flex items-center justify-between text-xs text-slate-400 mt-2">
            <span>≈ {formatCurrency(numTo * selectedToToken.priceUSD)}</span>
            <span className="text-[11px] text-emerald-400 font-medium">Optimal Reth Route</span>
          </div>
        </div>

        {/* Trade Details Accordion / Summary */}
        <div className="mt-4 p-3.5 rounded-2xl bg-[#080E20] border border-white/5 space-y-2 text-xs">
          {/* Exchange Rate */}
          <div className="flex items-center justify-between text-slate-300">
            <span className="text-slate-400">Exchange Rate</span>
            <button
              onClick={() => setInvertRate(!invertRate)}
              className="font-mono text-cyan-300 hover:underline cursor-pointer flex items-center gap-1"
            >
              {invertRate
                ? `1 ${selectedToToken.symbol} = ${invRate.toFixed(6)} ${selectedFromToken.symbol}`
                : `1 ${selectedFromToken.symbol} = ${rate.toFixed(6)} ${selectedToToken.symbol}`}
            </button>
          </div>

          {/* Price Impact */}
          <div className="flex items-center justify-between text-slate-300">
            <span className="text-slate-400 flex items-center gap-1">
              Price Impact
              <Info className="w-3 h-3 text-slate-500" />
            </span>
            <span
              className={`font-mono font-semibold ${
                priceImpact < 0.1 ? 'text-emerald-400' : 'text-amber-400'
              }`}
            >
              &lt; {Math.max(0.01, priceImpact).toFixed(2)}%
            </span>
          </div>

          {/* Minimum Received */}
          <div className="flex items-center justify-between text-slate-300">
            <span className="text-slate-400">Minimum Received ({slippage}% slippage)</span>
            <span className="font-mono text-slate-200">
              {formatTokenAmount(minReceived)} {selectedToToken.symbol}
            </span>
          </div>

          {/* Gas Fee in USDC */}
          <div className="flex items-center justify-between text-slate-300 pt-1 border-t border-white/5">
            <span className="text-slate-400 flex items-center gap-1">
              Arc Network Gas (USDC)
              <Zap className="w-3 h-3 text-blue-400" />
            </span>
            <span className="font-mono text-blue-300 font-semibold">
              ~0.00015 USDC <span className="text-slate-500">(&lt;$0.001)</span>
            </span>
          </div>
        </div>

        {/* Error Alert if any */}
        {errorMessage && (
          <div className="mt-3 p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0" />
            <span>{errorMessage}</span>
          </div>
        )}

        {/* Main Action Button */}
        <div className="mt-5">
          {!account ? (
            <button
              onClick={openConnectModal}
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-bold text-base shadow-xl shadow-blue-600/30 transition transform active:scale-[0.99] cursor-pointer flex items-center justify-center gap-2"
            >
              <span>Connect Wallet to Swap</span>
            </button>
          ) : !isArcTestnet ? (
            <button
              onClick={switchToArc}
              className="w-full py-4 rounded-2xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-base shadow-xl shadow-amber-500/30 transition cursor-pointer flex items-center justify-center gap-2"
            >
              <span>Switch Wallet to Arc Testnet</span>
            </button>
          ) : isInsufficientBalance ? (
            <button
              disabled
              className="w-full py-4 rounded-2xl bg-slate-800 text-slate-500 font-bold text-base cursor-not-allowed"
            >
              Insufficient {selectedFromToken.symbol} Balance
            </button>
          ) : numFrom <= 0 ? (
            <button
              disabled
              className="w-full py-4 rounded-2xl bg-slate-800 text-slate-500 font-bold text-base cursor-not-allowed"
            >
              Enter an Amount
            </button>
          ) : (
            <button
              onClick={handleSwapAction}
              disabled={isSwapping}
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-bold text-base shadow-xl shadow-blue-600/30 transition transform active:scale-[0.99] cursor-pointer flex items-center justify-center gap-2"
            >
              {isSwapping ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>Confirming On-Chain via Arc Reth...</span>
                </>
              ) : (
                <span>
                  Execute On-Chain Swap ({selectedFromToken.symbol} → {selectedToToken.symbol})
                </span>
              )}
            </button>
          )}
        </div>

        {/* Footer Guarantee */}
        <div className="mt-3 text-center text-[11px] text-slate-500 flex items-center justify-center gap-2">
          <ShieldCheck className="w-3.5 h-3.5 text-blue-400" />
          <span>Settled natively in USDC • Reth L1 Consensus</span>
        </div>
      </div>

      {/* From Token Select Modal */}
      <TokenSelectModal
        isOpen={isSelectingFrom}
        onClose={() => setIsSelectingFrom(false)}
        tokens={tokens}
        selectedToken={selectedFromToken}
        otherToken={selectedToToken}
        onSelectToken={(t) => setSelectedFromToken(t)}
      />

      {/* To Token Select Modal */}
      <TokenSelectModal
        isOpen={isSelectingTo}
        onClose={() => setIsSelectingTo(false)}
        tokens={tokens}
        selectedToken={selectedToToken}
        otherToken={selectedFromToken}
        onSelectToken={(t) => setSelectedToToken(t)}
      />

      {/* Swap Success Modal */}
      {showSuccessModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-in fade-in">
          <div className="w-full max-w-sm rounded-3xl bg-[#0D152D] border border-emerald-500/40 p-6 text-center shadow-2xl shadow-emerald-950/50">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <h3 className="text-xl font-bold text-white mb-1">On-Chain Swap Mined!</h3>
            <p className="text-xs text-slate-300 mb-4">
              Swapped <span className="font-mono text-cyan-300">{numFrom} {selectedFromToken.symbol}</span> for{' '}
              <span className="font-mono text-emerald-300">{toAmount} {selectedToToken.symbol}</span>
            </p>

            <div className="p-3 rounded-2xl bg-[#070B19] border border-white/10 mb-5 text-left text-xs space-y-1.5 font-mono">
              <div className="flex justify-between text-slate-400">
                <span>Network:</span>
                <span className="text-white">Arc Testnet (5042002)</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Gas Paid:</span>
                <span className="text-blue-300 font-bold">0.00015 USDC</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Execution Layer:</span>
                <span className="text-emerald-400 font-bold">Reth EVM (Instant)</span>
              </div>
            </div>

            {lastTxHash && (
              <a
                href={`${ARC_TESTNET_CONFIG.blockExplorerUrls[0]}/tx/${lastTxHash}`}
                target="_blank"
                rel="noreferrer"
                className="w-full flex items-center justify-center gap-2 py-3 rounded-2xl bg-slate-800 hover:bg-slate-700 text-cyan-300 font-semibold text-xs transition mb-2"
              >
                <span>View on ArcScan Explorer</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}

            <button
              onClick={() => setShowSuccessModal(false)}
              className="w-full py-3 rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-bold text-sm shadow-md cursor-pointer"
            >
              Done
            </button>
          </div>
        </div>
      )}
    </>
  );
};
