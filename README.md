# 🌐 Arc Swap — Circle Layer-1 Native USDC DEX

A high-performance, fully on-chain Token Swap and Liquidity DApp built for **Arc** (Circle's stablecoin-native Layer-1 blockchain with native USDC gas, Reth execution layer, and Malachite BFT consensus).

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

---

## ⚡ Network Specifications

| Parameter | Value |
| :--- | :--- |
| **Network Name** | **Arc Testnet** |
| **Chain ID (Decimal)** | `5042002` |
| **Chain ID (Hex)** | `0x4cef52` |
| **RPC Endpoint** | `https://rpc.testnet.arc.network` |
| **Native Gas Token** | **USDC** (`18` decimals) |
| **Block Explorer** | [https://testnet.arcscan.app](https://testnet.arcscan.app) |
| **Circle Faucet** | [https://faucet.circle.com](https://faucet.circle.com) |
| **Consensus Engine** | Malachite BFT (Instant Finality) |
| **Execution Engine** | Reth-based EVM Engine |

---

## 🚀 Features

- **100% On-Chain Transactions**: Real Web3 wallet interaction (MetaMask, Rabby, Coinbase, Phantom EVM).
- **Sub-Cent Micro-Gas in Native USDC**: No volatile native gas tokens needed.
- **Constant-Product AMM**: Real price impact and slippage protection.
- **Liquidity Management**: Deposit, collect native USDC fees, and remove LP on-chain.
- **Circle CCTP (Cross-Chain Transfer Protocol)**: Native 1:1 burn and mint across Ethereum Sepolia, Base, and Arc L1.
- **Real-Time Interactive SVG Charts**: Live price tracking with multiple timeframes.
- **Arc Architecture Explorer**: Interactive diagram of Malachite + Reth + Engine API.

---

## 🛠️ Quick Start

```bash
# Install dependencies
npm install

# Run local development server
npm run dev

# Build for production
npm run build
```

---

## 🚀 Deploy to GitHub & Vercel in 2 Minutes

### 1. Push to GitHub
```bash
git init
git add .
git commit -m "feat: initial Arc Swap DApp"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/arc-swap-dapp.git
git push -u origin main
```

### 2. Deploy on Vercel
1. Go to [vercel.com](https://vercel.com).
2. Click **"Add New"** > **"Project"**.
3. Import your `arc-swap-dapp` GitHub repository.
4. Framework preset will automatically detect **Vite**.
5. Click **"Deploy"**!

Alternatively, deploy instantly using the Vercel CLI:
```bash
npx vercel --prod
```
