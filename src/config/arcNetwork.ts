export const ARC_TESTNET_CONFIG = {
  chainId: 5042002,
  chainIdHex: '0x4cef52',
  chainName: 'Arc Testnet',
  rpcUrls: [
    'https://rpc.testnet.arc.network'
  ],
  blockExplorerUrls: [
    'https://testnet.arcscan.app'
  ],
  nativeCurrency: {
    name: 'USD Coin',
    symbol: 'USDC',
    decimals: 18,
  },
  faucetUrl: 'https://faucet.circle.com',
  officialDocsUrl: 'https://docs.arc.network',
  officialWebsiteUrl: 'https://www.arc.network',
  circleDevUrl: 'https://developers.circle.com',
  githubUrl: 'https://github.com/circlefin/arc-node',
  architecture: {
    consensus: 'Malachite (Byzantine Fault Tolerant)',
    execution: 'Reth-based EVM Engine',
    interface: 'Ethereum Engine API',
    nativeGasToken: 'USDC',
    targetBlockTime: '1.0s',
    finality: 'Instant / Single Slot',
  }
};

export const CROSS_CHAIN_NETWORKS = [
  {
    id: 'arc-testnet',
    name: 'Arc Testnet',
    chainId: 5042002,
    icon: 'arc',
    cctpSupported: true,
    isCurrent: true,
  },
  {
    id: 'eth-sepolia',
    name: 'Ethereum Sepolia',
    chainId: 11155111,
    icon: 'eth',
    cctpSupported: true,
    isCurrent: false,
  },
  {
    id: 'base-sepolia',
    name: 'Base Sepolia',
    chainId: 84532,
    icon: 'base',
    cctpSupported: true,
    isCurrent: false,
  },
  {
    id: 'arb-sepolia',
    name: 'Arbitrum Sepolia',
    chainId: 421614,
    icon: 'arb',
    cctpSupported: true,
    isCurrent: false,
  },
  {
    id: 'polygon-amoy',
    name: 'Polygon Amoy',
    chainId: 80002,
    icon: 'polygon',
    cctpSupported: true,
    isCurrent: false,
  },
];

// Helper to switch or add network to window.ethereum
export async function addOrSwitchToArcTestnet(ethereumProvider: any): Promise<boolean> {
  if (!ethereumProvider) return false;

  try {
    // Try to switch first
    await ethereumProvider.request({
      method: 'wallet_switchEthereumChain',
      params: [{ chainId: ARC_TESTNET_CONFIG.chainIdHex }],
    });
    return true;
  } catch (switchError: any) {
    // 4902 error code indicates that the chain has not been added to the wallet
    if (switchError.code === 4902 || switchError?.data?.originalError?.code === 4902) {
      try {
        await ethereumProvider.request({
          method: 'wallet_addEthereumChain',
          params: [
            {
              chainId: ARC_TESTNET_CONFIG.chainIdHex,
              chainName: ARC_TESTNET_CONFIG.chainName,
              rpcUrls: ARC_TESTNET_CONFIG.rpcUrls,
              nativeCurrency: ARC_TESTNET_CONFIG.nativeCurrency,
              blockExplorerUrls: ARC_TESTNET_CONFIG.blockExplorerUrls,
            },
          ],
        });
        return true;
      } catch (addError) {
        console.error('Failed to add Arc Testnet chain:', addError);
        throw addError;
      }
    }
    console.error('Failed to switch to Arc Testnet:', switchError);
    throw switchError;
  }
}
