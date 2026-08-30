import React, { useState } from 'react';
import { Web3Provider } from './context/Web3Context';
import { Navbar } from './components/Navbar';
import { SwapCard } from './components/SwapCard';
import { PriceChart } from './components/PriceChart';
import { LiquidityCard } from './components/LiquidityCard';
import { CCTPBridgeCard } from './components/CCTPBridgeCard';
import { AnalyticsCard } from './components/AnalyticsCard';
import { SettingsModal } from './components/SettingsModal';
import { FaucetModal } from './components/FaucetModal';
import { ArcArchitectureModal } from './components/ArcArchitectureModal';
import { TransactionHistoryModal } from './components/TransactionHistoryModal';
import { ConnectWalletModal } from './components/ConnectWalletModal';
import { Footer } from './components/Footer';
import { DEFAULT_TOKENS } from './config/tokens';
import type { Token } from './types';
import { Sparkles } from 'lucide-react';

const MainContent: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('swap');
  const [slippage, setSlippage] = useState<number>(0.5);
  const [deadline, setDeadline] = useState<number>(20);
  const [autoRouting, setAutoRouting] = useState<boolean>(true);

  // Modals state
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [isFaucetOpen, setIsFaucetOpen] = useState(false);
  const [isArchOpen, setIsArchOpen] = useState(false);
  const [isConnectOpen, setIsConnectOpen] = useState(false);

  // Chart and Token pair state for Swap
  const [showChart, setShowChart] = useState(true);
  const [selectedFromToken, setSelectedFromToken] = useState<Token>(DEFAULT_TOKENS[0]); // USDC
  const [selectedToToken, setSelectedToToken] = useState<Token>(DEFAULT_TOKENS[1]); // ARC

  return (
    <div className="min-h-screen flex flex-col bg-[#070B19] text-slate-100 bg-mesh-arc selection:bg-blue-600 selection:text-white">
      {/* Top Notification Announcement Bar */}
      <div className="bg-gradient-to-r from-blue-900/60 via-cyan-900/50 to-indigo-900/60 border-b border-white/5 py-1.5 px-4 text-center text-xs">
        <div className="max-w-7xl mx-auto flex items-center justify-center gap-2 flex-wrap text-slate-300">
          <span className="inline-flex items-center gap-1 px-1.5 py-0.2 rounded bg-blue-500/20 text-cyan-300 font-semibold text-[10px]">
            ARC L1 ON-CHAIN
          </span>
          <span>USDC is the native gas token • Reth execution engine active at Chain ID: 5042002</span>
          <button
            onClick={() => setIsArchOpen(true)}
            className="text-cyan-300 hover:text-white font-semibold underline ml-1 cursor-pointer"
          >
            Learn Architecture →
          </button>
        </div>
      </div>

      {/* Main Navbar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        openSettings={() => setIsSettingsOpen(true)}
        openHistory={() => setIsHistoryOpen(true)}
        openFaucet={() => setIsFaucetOpen(true)}
        openArchModal={() => setIsArchOpen(true)}
        openConnectModal={() => setIsConnectOpen(true)}
      />

      {/* Main Application Body */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* TAB 1: SWAP */}
        {activeTab === 'swap' && (
          <div className="space-y-8">
            {/* Hero Quick Banner for Arc */}
            <div className="text-center space-y-2 mb-8">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/25 text-xs text-blue-300 font-medium">
                <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                <span>On-Chain EVM Swaps • Sub-Second Finality • Zero Volatile Gas</span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                Swap On{' '}
                <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-500 bg-clip-text text-transparent">
                  Arc Network
                </span>
              </h1>
              <p className="text-sm text-slate-400 max-w-lg mx-auto">
                Trade tokens instantly with sub-second finality using native USDC gas on Circle's stablecoin Layer-1.
              </p>
            </div>

            {/* Grid Layout: Chart + Swap Card */}
            <div
              className={`grid gap-6 items-start transition-all duration-300 ${
                showChart ? 'grid-cols-1 lg:grid-cols-12' : 'max-w-lg mx-auto'
              }`}
            >
              {/* Left Column: Interactive Price Chart */}
              {showChart && (
                <div className="lg:col-span-7 space-y-4">
                  <PriceChart token0={selectedFromToken} token1={selectedToToken} />

                  {/* Highlights Bar */}
                  <div className="grid grid-cols-3 gap-3">
                    <div className="p-3.5 rounded-2xl bg-[#0D152D]/80 border border-slate-700/60 text-xs">
                      <span className="text-slate-400 block text-[10px] uppercase font-semibold">Gas Asset</span>
                      <span className="font-bold text-white text-sm">Native USDC</span>
                    </div>
                    <div className="p-3.5 rounded-2xl bg-[#0D152D]/80 border border-slate-700/60 text-xs">
                      <span className="text-slate-400 block text-[10px] uppercase font-semibold">Block Time</span>
                      <span className="font-bold text-emerald-400 text-sm">~1.0 Second</span>
                    </div>
                    <div className="p-3.5 rounded-2xl bg-[#0D152D]/80 border border-slate-700/60 text-xs">
                      <span className="text-slate-400 block text-[10px] uppercase font-semibold">Consensus</span>
                      <span className="font-bold text-cyan-300 text-sm">Malachite BFT</span>
                    </div>
                  </div>
                </div>
              )}

              {/* Right Column: Swap Card */}
              <div className={showChart ? 'lg:col-span-5' : 'w-full'}>
                <SwapCard
                  slippage={slippage}
                  deadline={deadline}
                  openSettings={() => setIsSettingsOpen(true)}
                  openFaucet={() => setIsFaucetOpen(true)}
                  openConnectModal={() => setIsConnectOpen(true)}
                  showChart={showChart}
                  setShowChart={setShowChart}
                  selectedFromToken={selectedFromToken}
                  setSelectedFromToken={setSelectedFromToken}
                  selectedToToken={selectedToToken}
                  setSelectedToToken={setSelectedToToken}
                />
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: LIQUIDITY POOLS */}
        {activeTab === 'pools' && (
          <LiquidityCard openConnectModal={() => setIsConnectOpen(true)} />
        )}

        {/* TAB 3: CIRCLE CCTP BRIDGE */}
        {activeTab === 'cctp' && (
          <CCTPBridgeCard openConnectModal={() => setIsConnectOpen(true)} />
        )}

        {/* TAB 4: ANALYTICS */}
        {activeTab === 'analytics' && <AnalyticsCard />}
      </main>

      {/* Global Modals */}
      <ConnectWalletModal
        isOpen={isConnectOpen}
        onClose={() => setIsConnectOpen(false)}
      />

      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        slippage={slippage}
        setSlippage={setSlippage}
        deadline={deadline}
        setDeadline={setDeadline}
        autoRouting={autoRouting}
        setAutoRouting={setAutoRouting}
      />

      <FaucetModal
        isOpen={isFaucetOpen}
        onClose={() => setIsFaucetOpen(false)}
      />

      <ArcArchitectureModal
        isOpen={isArchOpen}
        onClose={() => setIsArchOpen(false)}
      />

      <TransactionHistoryModal
        isOpen={isHistoryOpen}
        onClose={() => setIsHistoryOpen(false)}
      />

      {/* Footer */}
      <Footer />
    </div>
  );
};

export function App() {
  return (
    <Web3Provider>
      <MainContent />
    </Web3Provider>
  );
}

export default App;
