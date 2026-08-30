import React, { useState } from 'react';
import { X, Sliders, Zap, Info } from 'lucide-react';
import { ARC_TESTNET_CONFIG } from '../config/arcNetwork';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  slippage: number;
  setSlippage: (val: number) => void;
  deadline: number;
  setDeadline: (val: number) => void;
  autoRouting: boolean;
  setAutoRouting: (val: boolean) => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  onClose,
  slippage,
  setSlippage,
  deadline,
  setDeadline,
}) => {
  const [customSlippage, setCustomSlippage] = useState('');
  const [isCustom, setIsCustom] = useState(false);

  if (!isOpen) return null;

  const slippagePresets = [0.1, 0.5, 1.0];

  const handleSelectPreset = (val: number) => {
    setIsCustom(false);
    setSlippage(val);
  };

  const handleCustomChange = (val: string) => {
    setCustomSlippage(val);
    const parsed = parseFloat(val);
    if (!isNaN(parsed) && parsed > 0 && parsed <= 50) {
      setSlippage(parsed);
      setIsCustom(true);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md animate-in fade-in duration-150">
      <div
        className="w-full max-w-md rounded-3xl bg-[#0D152D] border border-slate-700/80 shadow-2xl shadow-blue-950/40 overflow-hidden flex flex-col animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-white/10">
          <div className="flex items-center gap-2">
            <Sliders className="w-5 h-5 text-blue-400" />
            <h3 className="text-lg font-bold text-white">Swap Settings</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl hover:bg-white/10 text-slate-400 hover:text-white transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 space-y-6">
          {/* Slippage Tolerance */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between text-sm">
              <span className="font-semibold text-slate-200 flex items-center gap-1.5">
                Slippage Tolerance
                <Info className="w-3.5 h-3.5 text-slate-400" />
              </span>
              <span className="text-xs font-mono text-cyan-400 font-bold">
                {slippage}%
              </span>
            </div>

            <div className="grid grid-cols-4 gap-2">
              {slippagePresets.map((preset) => {
                const active = !isCustom && slippage === preset;
                return (
                  <button
                    key={preset}
                    onClick={() => handleSelectPreset(preset)}
                    className={`py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                      active
                        ? 'bg-blue-600 text-white shadow-sm shadow-blue-500/30 border border-blue-400'
                        : 'bg-slate-900/80 hover:bg-slate-800 text-slate-300 border border-white/5'
                    }`}
                  >
                    {preset}%
                  </button>
                );
              })}

              {/* Custom Input */}
              <div className="relative">
                <input
                  type="number"
                  placeholder="Custom"
                  value={isCustom ? customSlippage : ''}
                  onChange={(e) => handleCustomChange(e.target.value)}
                  onFocus={() => setIsCustom(true)}
                  className={`w-full py-2 px-2 text-center rounded-xl text-xs font-bold bg-slate-900/80 border text-white placeholder-slate-500 focus:outline-none ${
                    isCustom
                      ? 'border-blue-500 ring-1 ring-blue-500 text-cyan-300'
                      : 'border-white/5'
                  }`}
                  min="0.01"
                  max="50"
                  step="0.1"
                />
                {isCustom && customSlippage && (
                  <span className="absolute right-2 top-1/2 -translate-y-1/2 text-[10px] text-slate-400">
                    %
                  </span>
                )}
              </div>
            </div>

            {slippage > 5 && (
              <p className="text-[11px] text-amber-400 bg-amber-500/10 p-2 rounded-lg border border-amber-500/20">
                ⚠️ High slippage tolerance may result in an unfavorable trade outcome.
              </p>
            )}
          </div>

          {/* Transaction Deadline */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between text-sm">
              <span className="font-semibold text-slate-200">Transaction Deadline</span>
              <span className="text-xs font-mono text-slate-400">{deadline} minutes</span>
            </div>
            <div className="grid grid-cols-4 gap-2">
              {[5, 10, 20, 30].map((m) => (
                <button
                  key={m}
                  onClick={() => setDeadline(m)}
                  className={`py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                    deadline === m
                      ? 'bg-blue-600 text-white shadow-sm shadow-blue-500/30 border border-blue-400'
                      : 'bg-slate-900/80 hover:bg-slate-800 text-slate-300 border border-white/5'
                  }`}
                >
                  {m}m
                </button>
              ))}
            </div>
          </div>

          {/* Execution Engine Details */}
          <div className="p-3.5 rounded-2xl bg-[#080E20] border border-white/10 space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-cyan-400" />
                <span className="text-xs font-bold text-white">Arc Smart Routing</span>
              </div>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 font-semibold">
                Reth Engine Optimized
              </span>
            </div>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              Arc executes trades directly via Reth engine API communicating with Malachite consensus for sub-second block finality.
            </p>
          </div>

          {/* Connected RPC Endpoint */}
          <div className="space-y-1 text-xs">
            <div className="flex items-center justify-between text-slate-400">
              <span>Primary RPC Endpoint</span>
              <span className="text-emerald-400 font-mono">Active</span>
            </div>
            <div className="p-2 rounded-xl bg-slate-900/90 border border-white/5 font-mono text-[11px] text-slate-300 break-all">
              {ARC_TESTNET_CONFIG.rpcUrls[0]}
            </div>
          </div>
        </div>

        {/* Action button */}
        <div className="p-4 border-t border-white/10">
          <button
            onClick={onClose}
            className="w-full py-3 rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white font-bold text-sm shadow-lg shadow-blue-600/30 transition cursor-pointer"
          >
            Save &amp; Close
          </button>
        </div>
      </div>
    </div>
  );
};
