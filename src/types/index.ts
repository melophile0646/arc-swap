export interface Token {
  id: string;
  name: string;
  symbol: string;
  decimals: number;
  address: string; // Zero address for native USDC
  logoUrl?: string;
  isNative?: boolean;
  priceUSD: number;
  change24h: number;
  balance?: string;
  verified?: boolean;
  category?: 'stable' | 'native' | 'defi' | 'yield' | 'wrapped';
  description?: string;
}

export interface LiquidityPool {
  id: string;
  token0: Token;
  token1: Token;
  feeTier: number; // e.g. 0.05% -> 0.05
  feeTierLabel: string;
  tvlUSD: number;
  volume24hUSD: number;
  apr: number;
  reserve0: number;
  reserve1: number;
  userLiquidity?: {
    lpBalance: string;
    token0Amount: string;
    token1Amount: string;
    valueUSD: number;
    unclaimedFeesUSD: number;
  };
}

export interface SwapRoute {
  path: Token[];
  pools: string[];
  priceImpact: number;
  estimatedOutput: string;
  minimumReceived: string;
  gasEstimateUSD: string;
  gasEstimateUSDC: string;
  executionVenue: string;
}

export interface TransactionRecord {
  id: string;
  hash: string;
  type: 'swap' | 'add_liquidity' | 'remove_liquidity' | 'faucet' | 'cctp_bridge';
  status: 'pending' | 'success' | 'failed';
  timestamp: number;
  fromToken?: Token;
  toToken?: Token;
  fromAmount?: string;
  toAmount?: string;
  poolId?: string;
  sourceChain?: string;
  destChain?: string;
  blockNumber?: number;
  gasUsedUSDC?: string;
}

export interface NetworkStatus {
  connected: boolean;
  chainId: number | null;
  isArcTestnet: boolean;
  blockNumber: number | null;
  latencyMs: number | null;
  gasPriceGwei: string | null;
  lastPingTime: number | null;
  isSyncing: boolean;
}
