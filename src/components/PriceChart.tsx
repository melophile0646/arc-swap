import React, { useState, useMemo } from 'react';
import { TrendingUp, TrendingDown, BarChart2 } from 'lucide-react';
import type { Token } from '../types';
import { TokenIcon } from './TokenIcon';

interface PriceChartProps {
  token0: Token;
  token1: Token;
}

type Timeframe = '1H' | '24H' | '7D' | '1M' | '1Y';

export const PriceChart: React.FC<PriceChartProps> = ({ token0, token1 }) => {
  const [timeframe, setTimeframe] = useState<Timeframe>('24H');
  const [hoverPoint, setHoverPoint] = useState<{ x: number; y: number; price: number; time: string } | null>(null);

  // Derive current rate: token0 price / token1 price
  const baseRate = token1.priceUSD > 0 ? token0.priceUSD / token1.priceUSD : 1;

  // Generate synthetic price points for the selected timeframe
  const chartData = useMemo(() => {
    const pointsCount = 40;
    const data: { time: string; price: number; timestamp: number }[] = [];
    const now = Date.now();
    let durationMs = 24 * 60 * 60 * 1000;
    if (timeframe === '1H') durationMs = 60 * 60 * 1000;
    if (timeframe === '7D') durationMs = 7 * 24 * 60 * 60 * 1000;
    if (timeframe === '1M') durationMs = 30 * 24 * 60 * 60 * 1000;
    if (timeframe === '1Y') durationMs = 365 * 24 * 60 * 60 * 1000;

    const interval = durationMs / pointsCount;
    let currentP = baseRate * (1 - (token0.change24h / 100) * (timeframe === '24H' ? 0.7 : 0.4));

    for (let i = 0; i <= pointsCount; i++) {
      const timeMs = now - (pointsCount - i) * interval;
      const noise = (Math.sin(i * 0.6) + Math.cos(i * 1.2)) * 0.008 + (Math.random() - 0.48) * 0.006;
      currentP = currentP * (1 + noise);
      if (i === pointsCount) currentP = baseRate;

      const dateObj = new Date(timeMs);
      const timeLabel =
        timeframe === '1H' || timeframe === '24H'
          ? dateObj.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
          : dateObj.toLocaleDateString([], { month: 'short', day: 'numeric' });

      data.push({
        time: timeLabel,
        price: currentP,
        timestamp: timeMs,
      });
    }

    return data;
  }, [baseRate, token0.change24h, timeframe]);

  const minPrice = Math.min(...chartData.map((d) => d.price)) * 0.995;
  const maxPrice = Math.max(...chartData.map((d) => d.price)) * 1.005;
  const range = maxPrice - minPrice || 1;

  const width = 600;
  const height = 220;
  const padding = 20;

  // Calculate SVG path
  const points = chartData.map((d, i) => {
    const x = padding + (i / (chartData.length - 1)) * (width - padding * 2);
    const y = height - padding - ((d.price - minPrice) / range) * (height - padding * 2);
    return { x, y, ...d };
  });

  const svgPath = points.reduce((acc, pt, i) => {
    return i === 0 ? `M ${pt.x} ${pt.y}` : `${acc} L ${pt.x} ${pt.y}`;
  }, '');

  const areaPath = `${svgPath} L ${points[points.length - 1].x} ${height} L ${points[0].x} ${height} Z`;

  const isPositive = token0.change24h >= 0;
  const currentPrice = hoverPoint ? hoverPoint.price : baseRate;

  return (
    <div className="w-full rounded-3xl bg-[#0D152D]/90 border border-slate-700/60 p-5 shadow-2xl flex flex-col justify-between">
      {/* Header Info */}
      <div className="flex items-start justify-between mb-4 flex-wrap gap-2">
        <div className="flex items-center gap-3">
          <div className="flex -space-x-2">
            <TokenIcon token={token0} size={34} className="ring-2 ring-[#0D152D] z-10" />
            <TokenIcon token={token1} size={34} className="ring-2 ring-[#0D152D]" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h4 className="text-base font-bold text-white">
                {token0.symbol} / {token1.symbol}
              </h4>
              <span className="text-xs px-2 py-0.5 rounded-full bg-blue-500/20 text-blue-300 font-mono">
                Arc Reth AMM
              </span>
            </div>
            <div className="flex items-center gap-2 mt-0.5">
              <span className="text-2xl font-extrabold text-white font-mono tracking-tight">
                {currentPrice.toFixed(4)}{' '}
                <span className="text-xs font-normal text-slate-400">{token1.symbol}</span>
              </span>
              <span
                className={`text-xs font-bold flex items-center px-1.5 py-0.5 rounded-md ${
                  isPositive
                    ? 'bg-emerald-500/15 text-emerald-400'
                    : 'bg-rose-500/15 text-rose-400'
                }`}
              >
                {isPositive ? (
                  <TrendingUp className="w-3.5 h-3.5 mr-1" />
                ) : (
                  <TrendingDown className="w-3.5 h-3.5 mr-1" />
                )}
                {isPositive ? '+' : ''}
                {token0.change24h.toFixed(2)}%
              </span>
            </div>
          </div>
        </div>

        {/* Timeframe selector */}
        <div className="flex items-center gap-1.5 p-1 rounded-xl bg-slate-900/90 border border-white/5">
          {(['1H', '24H', '7D', '1M', '1Y'] as Timeframe[]).map((tf) => (
            <button
              key={tf}
              onClick={() => setTimeframe(tf)}
              className={`px-2.5 py-1 text-xs font-bold rounded-lg transition cursor-pointer ${
                timeframe === tf
                  ? 'bg-blue-600 text-white shadow'
                  : 'text-slate-400 hover:text-white hover:bg-white/5'
              }`}
            >
              {tf}
            </button>
          ))}
        </div>
      </div>

      {/* Interactive SVG Chart */}
      <div className="relative w-full h-[220px] overflow-hidden select-none">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="w-full h-full overflow-visible"
          onMouseLeave={() => setHoverPoint(null)}
          onMouseMove={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            const mouseX = ((e.clientX - rect.left) / rect.width) * width;
            let closest = points[0];
            let minDiff = Infinity;
            points.forEach((pt) => {
              const diff = Math.abs(pt.x - mouseX);
              if (diff < minDiff) {
                minDiff = diff;
                closest = pt;
              }
            });
            setHoverPoint({
              x: closest.x,
              y: closest.y,
              price: closest.price,
              time: closest.time,
            });
          }}
        >
          <defs>
            <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0066FF" stopOpacity="0.45" />
              <stop offset="60%" stopColor="#00D2FF" stopOpacity="0.1" />
              <stop offset="100%" stopColor="#00D2FF" stopOpacity="0.0" />
            </linearGradient>
            <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#0066FF" />
              <stop offset="50%" stopColor="#00D2FF" />
              <stop offset="100%" stopColor="#38BDF8" />
            </linearGradient>
          </defs>

          {/* Grid lines */}
          <line x1={padding} y1={padding} x2={width - padding} y2={padding} stroke="rgba(255,255,255,0.05)" strokeDasharray="3 3" />
          <line x1={padding} y1={height / 2} x2={width - padding} y2={height / 2} stroke="rgba(255,255,255,0.05)" strokeDasharray="3 3" />
          <line x1={padding} y1={height - padding} x2={width - padding} y2={height - padding} stroke="rgba(255,255,255,0.05)" strokeDasharray="3 3" />

          {/* Area under curve */}
          <path d={areaPath} fill="url(#chartGradient)" />

          {/* Main price line */}
          <path
            d={svgPath}
            fill="none"
            stroke="url(#lineGrad)"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Hover Crosshair & Dot */}
          {hoverPoint && (
            <>
              <line
                x1={hoverPoint.x}
                y1={padding}
                x2={hoverPoint.x}
                y2={height - padding}
                stroke="#38BDF8"
                strokeWidth="1.5"
                strokeDasharray="3 3"
              />
              <circle cx={hoverPoint.x} cy={hoverPoint.y} r="5" fill="#FFFFFF" stroke="#0066FF" strokeWidth="2.5" />
            </>
          )}
        </svg>

        {hoverPoint && (
          <div
            className="absolute top-2 pointer-events-none transform -translate-x-1/2 px-2.5 py-1 rounded-lg bg-slate-900/90 border border-blue-500/40 text-[11px] font-mono text-cyan-300 shadow-lg"
            style={{ left: `${(hoverPoint.x / width) * 100}%` }}
          >
            {hoverPoint.time} • {hoverPoint.price.toFixed(4)}
          </div>
        )}
      </div>

      {/* Chart Footer stats */}
      <div className="flex items-center justify-between pt-3 border-t border-white/5 text-xs text-slate-400">
        <div className="flex items-center gap-4">
          <div>
            <span className="text-slate-500">24h Low: </span>
            <span className="text-slate-300 font-mono">{minPrice.toFixed(4)}</span>
          </div>
          <div>
            <span className="text-slate-500">24h High: </span>
            <span className="text-slate-300 font-mono">{maxPrice.toFixed(4)}</span>
          </div>
        </div>
        <div className="flex items-center gap-1.5 text-blue-400 font-medium">
          <BarChart2 className="w-3.5 h-3.5" />
          <span>Arc L1 Live Feed</span>
        </div>
      </div>
    </div>
  );
};
