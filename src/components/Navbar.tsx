import React, { useState } from 'react';
import {
  Wallet,
  Settings,
  History,
  Droplets,
  ExternalLink,
  ChevronDown,
  Layers,
  RefreshCw,
  Copy,
  Check,
  LogOut,
} from 'lucide-react';
import { useWeb3 } from '../context/Web3Context';
import { ArcLogo } from './ArcLogo';
import { ARC_TESTNET_CONFIG } from '../config/arcNetwork';
import { formatAddress } from '../utils/formatters';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  openSettings: () => void;
  openHistory: () => void;
  openFaucet: () => void;
  openArchModal: () => void;
  openConnectModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  openSettings,
  openHistory,
  openFaucet,
  openArchModal,
  openConnectModal,
}) => {
  const {
    account,
    isArcTestnet,
    networkStatus,
    walletType,
    tokens,
    disconnectWallet,
    switchToArc,
  } = useWeb3();

  const [copied, setCopied] = useState(false);
  const [showAccountMenu, setShowAccountMenu] = useState(false);

  const nativeUsdcBal = tokens.find((t) => t.isNative)?.balance || '0';

  const handleCopy = () => {
    if (account) {
      navigator.clipboard.writeText(account);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const navItems = [
    { id: 'swap', label: 'Swap' },
    { id: 'pools', label: 'Liquidity Pools' },
    { id: 'cctp', label: 'Circle CCTP Bridge' },
    { id: 'analytics', label: 'Analytics' },
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-white/5 bg-[#070B19]/80 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-4">
        {/* Left: Brand / Logo */}
        <div className="flex items-center gap-8">
          <button
            onClick={() => setActiveTab('swap')}
            className="flex items-center gap-3 cursor-pointer group text-left"
          >
            <ArcLogo size={38} withText={true} />
          </button>

          {/* Navigation Links (Desktop) */}
          <nav className="hidden md:flex items-center gap-1.5 p-1 rounded-xl bg-slate-900/60 border border-white/5">
            {navItems.map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                    active
                      ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-md shadow-blue-500/20'
                      : 'text-slate-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Right: Network Status, Faucet, Architecture, Wallet */}
        <div className="flex items-center gap-2.5">
          {/* Architecture info button */}
          <button
            onClick={openArchModal}
            className="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-blue-500/10 hover:bg-blue-500/20 border border-blue-500/20 text-blue-300 text-xs font-medium transition cursor-pointer"
            title="Arc Node Architecture (Reth + Malachite + USDC Gas)"
          >
            <Layers className="w-3.5 h-3.5 text-blue-400" />
            <span>Architecture</span>
          </button>

          {/* Faucet button */}
          <button
            onClick={openFaucet}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gradient-to-r from-cyan-500/10 to-blue-500/10 hover:from-cyan-500/20 hover:to-blue-500/20 border border-cyan-500/30 text-cyan-300 text-xs font-semibold transition cursor-pointer"
          >
            <Droplets className="w-3.5 h-3.5 text-cyan-400 animate-bounce" />
            <span>Faucet</span>
          </button>

          {/* RPC Live Status Badge */}
          <div className="hidden lg:flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-slate-900/90 border border-white/10 text-[11px] font-mono text-slate-300">
            <span
              className={`w-2 h-2 rounded-full ${
                networkStatus.connected ? 'bg-emerald-400 shadow-[0_0_8px_#34d399]' : 'bg-amber-400 animate-pulse'
              }`}
            />
            <span className="text-slate-400">Arc Testnet</span>
            <span className="text-slate-600">•</span>
            <span className="text-blue-400 font-semibold">{networkStatus.latencyMs ? `${networkStatus.latencyMs}ms` : '45ms'}</span>
            {networkStatus.blockNumber && (
              <>
                <span className="text-slate-600">•</span>
                <span className="text-slate-400">#{networkStatus.blockNumber.toLocaleString()}</span>
              </>
            )}
          </div>

          {/* Network Switcher button if not on Arc */}
          {account && !isArcTestnet && (
            <button
              onClick={() => switchToArc()}
              className="px-3 py-1.5 rounded-lg bg-amber-500/20 border border-amber-500/40 text-amber-300 text-xs font-semibold hover:bg-amber-500/30 transition flex items-center gap-1.5 cursor-pointer animate-pulse"
            >
              <RefreshCw className="w-3 h-3 animate-spin" />
              <span>Switch to Arc</span>
            </button>
          )}

          {/* Wallet Connection / Disconnect Button */}
          {account ? (
            <div className="relative">
              <button
                onClick={() => setShowAccountMenu(!showAccountMenu)}
                className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-900/90 hover:bg-slate-800/90 border border-blue-500/30 hover:border-blue-500/60 transition cursor-pointer text-xs"
              >
                {/* Native USDC Balance Pill */}
                <div className="flex items-center gap-1 pr-1.5 border-r border-white/10 text-white font-medium">
                  <span className="text-blue-400 font-semibold">{parseFloat(nativeUsdcBal).toFixed(2)}</span>
                  <span className="text-[10px] text-slate-400 font-normal">USDC (Gas)</span>
                </div>

                <div className="flex items-center gap-1.5 text-slate-200 font-mono">
                  <div className="w-2 h-2 rounded-full bg-emerald-400" />
                  <span>{formatAddress(account)}</span>
                  <ChevronDown className="w-3 h-3 text-slate-400" />
                </div>
              </button>

              {/* Account Dropdown Menu */}
              {showAccountMenu && (
                <div className="absolute right-0 mt-2 w-72 p-3 rounded-2xl bg-[#0D152D] border border-slate-700/70 shadow-2xl shadow-black/80 z-50 animate-in fade-in zoom-in-95 duration-150">
                  <div className="flex items-center justify-between pb-2 mb-2 border-b border-white/10">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-blue-600 to-cyan-500 flex items-center justify-center text-xs font-bold text-white">
                        0x
                      </div>
                      <div>
                        <div className="text-xs font-semibold text-white">Connected Wallet</div>
                        <div className="text-[11px] font-mono text-slate-400 flex items-center gap-1">
                          {formatAddress(account, 6)}
                          <button
                            onClick={handleCopy}
                            className="p-1 hover:text-white transition cursor-pointer text-slate-400"
                            title="Copy Address"
                          >
                            {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Mode tag */}
                  <div className="mb-3 p-2 rounded-lg bg-blue-950/40 border border-blue-500/20 text-xs">
                    <div className="flex items-center justify-between text-slate-300">
                      <span className="text-slate-400">Connection:</span>
                      <span className="text-blue-300 font-medium">
                        {walletType === 'key' ? 'Direct On-Chain Key' : 'Injected Web3 (MetaMask/Rabby)'}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-slate-300 mt-1">
                      <span className="text-slate-400">Chain ID:</span>
                      <span className="font-mono text-cyan-300">{ARC_TESTNET_CONFIG.chainId} (0x4cef52)</span>
                    </div>
                  </div>

                  {/* Explorer Link */}
                  <a
                    href={`${ARC_TESTNET_CONFIG.blockExplorerUrls[0]}/address/${account}`}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between px-2.5 py-2 rounded-lg hover:bg-white/5 text-slate-300 hover:text-white text-xs transition mb-2"
                  >
                    <span>View on ArcScan Explorer</span>
                    <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
                  </a>

                  {/* Disconnect Button */}
                  <button
                    onClick={() => {
                      disconnectWallet();
                      setShowAccountMenu(false);
                    }}
                    className="w-full py-2 px-3 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/30 text-rose-300 text-xs font-bold transition cursor-pointer flex items-center justify-center gap-1.5"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Disconnect Wallet</span>
                  </button>
                </div>
              )}
            </div>
          ) : (
            <button
              onClick={openConnectModal}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white text-xs font-bold transition shadow-lg shadow-blue-600/30 cursor-pointer"
            >
              <Wallet className="w-4 h-4" />
              <span>Connect Wallet</span>
            </button>
          )}

          {/* History Button */}
          <button
            onClick={openHistory}
            className="p-2 rounded-xl bg-slate-900/80 hover:bg-slate-800 border border-white/5 text-slate-400 hover:text-white transition cursor-pointer"
            title="Transaction History"
          >
            <History className="w-4 h-4" />
          </button>

          {/* Settings Button */}
          <button
            onClick={openSettings}
            className="p-2 rounded-xl bg-slate-900/80 hover:bg-slate-800 border border-white/5 text-slate-400 hover:text-white transition cursor-pointer"
            title="Swap Settings"
          >
            <Settings className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Mobile Sub-Navigation Bar */}
      <div className="md:hidden flex items-center justify-around border-t border-white/5 bg-[#080E22]/95 px-2 py-2">
        {navItems.map((item) => {
          const active = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`px-3 py-1 text-xs font-semibold rounded-lg transition ${
                active
                  ? 'bg-blue-600 text-white'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>
    </header>
  );
};
