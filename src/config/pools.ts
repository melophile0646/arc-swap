import type { LiquidityPool } from '../types';
import { DEFAULT_TOKENS } from './tokens';

const getToken = (symbol: string) => {
  return DEFAULT_TOKENS.find((t) => t.symbol === symbol) || DEFAULT_TOKENS[0];
};

export const INITIAL_POOLS: LiquidityPool[] = [
  {
    id: 'pool-usdc-arc',
    token0: getToken('USDC'),
    token1: getToken('ARC'),
    feeTier: 0.05,
    feeTierLabel: '0.05% (Standard)',
    tvlUSD: 8450000,
    volume24hUSD: 2310000,
    apr: 24.8,
    reserve0: 4225000,
    reserve1: 1482456,
    userLiquidity: {
      lpBalance: '1,420.50',
      token0Amount: '2,840.00',
      token1Amount: '996.49',
      valueUSD: 5680.00,
      unclaimedFeesUSD: 42.60,
    }
  },
  {
    id: 'pool-usdc-eurc',
    token0: getToken('USDC'),
    token1: getToken('EURC'),
    feeTier: 0.01,
    feeTierLabel: '0.01% (Stable FX)',
    tvlUSD: 6200000,
    volume24hUSD: 1840000,
    apr: 8.4,
    reserve0: 3100000,
    reserve1: 2870370,
    userLiquidity: {
      lpBalance: '500.00',
      token0Amount: '540.00',
      token1Amount: '500.00',
      valueUSD: 1080.00,
      unclaimedFeesUSD: 6.85,
    }
  },
  {
    id: 'pool-usdc-weth',
    token0: getToken('USDC'),
    token1: getToken('WETH'),
    feeTier: 0.30,
    feeTierLabel: '0.30% (High Volatility)',
    tvlUSD: 4800000,
    volume24hUSD: 1250000,
    apr: 31.5,
    reserve0: 2400000,
    reserve1: 695.6,
  },
  {
    id: 'pool-usdc-usyc',
    token0: getToken('USDC'),
    token1: getToken('USYC'),
    feeTier: 0.01,
    feeTierLabel: '0.01% (Yield Pair)',
    tvlUSD: 3900000,
    volume24hUSD: 890000,
    apr: 12.2,
    reserve0: 1950000,
    reserve1: 1853612,
  },
  {
    id: 'pool-usdc-wbtc',
    token0: getToken('USDC'),
    token1: getToken('WBTC'),
    feeTier: 0.30,
    feeTierLabel: '0.30% (Volatile)',
    tvlUSD: 3400000,
    volume24hUSD: 740000,
    apr: 28.1,
    reserve0: 1700000,
    reserve1: 18.03,
  }
];

export function calculateSwapOutput(
  amountIn: number,
  fromToken: { priceUSD: number },
  toToken: { priceUSD: number },
  feePercent = 0.05
): {
  amountOut: number;
  priceImpact: number;
  rate: number;
  feeAmount: number;
} {
  if (!amountIn || amountIn <= 0 || !fromToken.priceUSD || !toToken.priceUSD) {
    return { amountOut: 0, priceImpact: 0, rate: 0, feeAmount: 0 };
  }

  const inValueUSD = amountIn * fromToken.priceUSD;
  const feeUSD = inValueUSD * (feePercent / 100);
  const netInUSD = inValueUSD - feeUSD;

  const rawOut = netInUSD / toToken.priceUSD;
  const poolDepthUSD = 5000000;
  const impactRatio = Math.min(inValueUSD / poolDepthUSD, 0.15);
  const priceImpact = impactRatio * 100;
  const finalOut = rawOut * (1 - impactRatio * 0.5);
  const rate = toToken.priceUSD > 0 ? fromToken.priceUSD / toToken.priceUSD : 0;

  return {
    amountOut: Math.max(0, finalOut),
    priceImpact: Math.max(0.01, priceImpact),
    rate,
    feeAmount: feeUSD,
  };
}
