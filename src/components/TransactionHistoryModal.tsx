import React from 'react';
import {
  X,
  History,
  ExternalLink,
  Trash2,
  CheckCircle2,
  Clock,
  AlertCircle,
  ArrowRight,
} from 'lucide-react';
import { useWeb3 } from '../context/Web3Context';
import { ARC_TESTNET_CONFIG } from '../config/arcNetwork';
import { formatAddress } from '../utils/formatters';

interface TransactionHistoryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const TransactionHistoryModal: React.FC<TransactionHistoryModalProps> = ({
  isOpen,
  onClose,
}) => {
  const { transactions, clearTransactions } = useWeb3();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-in fade-in">
      <div
        className="w-full max-w-lg rounded-3xl bg-[#0D152D] border border-slate-700/80 shadow-2xl overflow-hidden flex flex-col max-h-[85vh] animate-in zoom-in-95"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-white/10">
          <div className="flex items-center gap-2.5">
            <History className="w-5 h-5 text-blue-400" />
            <h3 className="text-lg font-bold text-white">Recent Transactions</h3>
          </div>
          <div className="flex items-center gap-2">
            {transactions.length > 0 && (
              <button
                onClick={clearTransactions}
                className="p-1.5 rounded-xl hover:bg-white/10 text-slate-400 hover:text-rose-400 transition cursor-pointer"
                title="Clear History"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            )}
            <button
              onClick={onClose}
              className="p-1.5 rounded-xl hover:bg-white/10 text-slate-400 hover:text-white transition cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Tx List */}
        <div className="p-4 overflow-y-auto divide-y divide-white/5 space-y-2">
          {transactions.length === 0 ? (
            <div className="py-12 text-center text-slate-500 text-xs">
              <History className="w-8 h-8 mx-auto mb-2 text-slate-600 opacity-40" />
              <p>No transactions yet on Arc Testnet.</p>
              <p className="mt-1 text-slate-600">Your swaps and liquidity actions will show up here.</p>
            </div>
          ) : (
            transactions.map((tx) => {
              const isSuccess = tx.status === 'success';
              const isPending = tx.status === 'pending';
              const timeStr = new Date(tx.timestamp).toLocaleTimeString([], {
                hour: '2-digit',
                minute: '2-digit',
                second: '2-digit',
              });

              return (
                <div
                  key={tx.id}
                  className="p-3.5 rounded-2xl bg-[#070B19]/80 border border-white/5 hover:border-blue-500/20 transition space-y-2"
                >
                  <div className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      {isSuccess ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                      ) : isPending ? (
                        <Clock className="w-4 h-4 text-cyan-400 animate-spin" />
                      ) : (
                        <AlertCircle className="w-4 h-4 text-rose-400" />
                      )}

                      <span className="font-bold text-white capitalize">
                        {tx.type.replace('_', ' ')}
                      </span>
                    </div>

                    <span className="text-[11px] font-mono text-slate-400">{timeStr}</span>
                  </div>

                  {/* Summary of swap / faucet / bridge */}
                  <div className="flex items-center justify-between text-xs text-slate-300 font-mono">
                    {tx.type === 'swap' && tx.fromToken && tx.toToken && (
                      <div className="flex items-center gap-1.5">
                        <span>
                          {tx.fromAmount} {tx.fromToken.symbol}
                        </span>
                        <ArrowRight className="w-3 h-3 text-slate-500" />
                        <span className="text-cyan-300 font-bold">
                          {tx.toAmount} {tx.toToken.symbol}
                        </span>
                      </div>
                    )}

                    {tx.type === 'faucet' && tx.toToken && (
                      <div>
                        Claimed <span className="text-cyan-300 font-bold">+{tx.toAmount} {tx.toToken.symbol}</span>
                      </div>
                    )}

                    {tx.type === 'cctp_bridge' && (
                      <div>
                        Bridged <span className="text-cyan-300 font-bold">{tx.fromAmount} USDC</span> ({tx.sourceChain} → {tx.destChain})
                      </div>
                    )}

                    <span className="text-[10px] text-blue-400 font-sans">
                      Gas: {tx.gasUsedUSDC || '0.00015'} USDC
                    </span>
                  </div>

                  {/* Tx Hash Link */}
                  <div className="flex items-center justify-between pt-1 border-t border-white/5 text-[11px]">
                    <span className="text-slate-500 font-mono">{formatAddress(tx.hash, 8)}</span>
                    <a
                      href={`${ARC_TESTNET_CONFIG.blockExplorerUrls[0]}/tx/${tx.hash}`}
                      target="_blank"
                      rel="noreferrer"
                      className="text-blue-400 hover:text-cyan-300 flex items-center gap-1 transition"
                    >
                      <span>ArcScan</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer */}
        <div className="p-3.5 bg-[#080E20] border-t border-white/10 text-center text-[11px] text-slate-400">
          Transactions are permanently indexed on ArcScan Testnet Explorer
        </div>
      </div>
    </div>
  );
};
