# Solana Raydium Bundler

A TypeScript toolkit for launching SPL tokens and Raydium CPMM pools with atomic, ordered on-chain execution via Jito bundles, plus multi-wallet trading automation across Raydium, Pump.fun and BNB/PancakeSwap.

![demo](./assets/demo.svg)

> For research, testing and use on your own projects. Follow the rules of the platforms you use.

## Features

- **Atomic launch sequencing** — token creation, pool/curve setup and initial buys grouped into a single ordered Jito bundle for atomic, deterministic execution.
- **Multi-wallet execution** — distribute activity across up to 8 (or more) wallets in one launch; drives buys from many unique addresses.
- **HD + imported wallets** — auto-derive fresh HD wallets each run, or plug in your own base58 keys. Each cycle can use a freshly derived address, so activity is spread across many unique wallets.
- **Jito bundling** — transactions are submitted as atomic, ordered bundles to the block engine for guaranteed in-block ordering.
- **Configurable trading activity** — generate configurable on-chain volume with adjustable amounts, intervals, wallet counts and cadence.
- **Bot fleet / branches** — run independent volume, maker, holder and graphic branches; one supervisor process reconciles desired vs. real state per branch with crash isolation and auto-restart.
- **Reactive countertrade strategy** — responds to on-chain swap events in real time via WebSocket subscriptions.
- **Holder distribution** — distribute a token across many unique wallets.
- **Hand-built CPMM swap instruction** — direct Raydium CPMM swap path (plus SDK support) for tight, reliable swaps.
- **Token trust operations** — LP burn and mint/freeze authority revoke built in.
- **Pre-trade contract safety analysis** — buy/sell tax, tradability and blacklist checks before trading.
- **Metadata pipeline** — SPL mint with IPFS + Metaplex token metadata (name, symbol, image) upload.
- **RPC resilience** — connection pooling, rate limiting, batching, retry with backoff.
- **Dry-run simulation** — preflight the full launch sequence and preview fills before submitting on-chain.
- **Live PnL tracking** — per-wallet entry, current value and realized profit in the web panel.
- **Multi-venue** — Raydium (Solana), Pump.fun / PumpSwap, and BNB / PancakeSwap from one codebase.
- **Optional web control panel** — Next.js UI for configuring launches, running the fleet and viewing logs/PnL.

## How it works

The tool assembles a launch as an ordered set of transactions — SPL token creation, Raydium CPMM pool (or Pump.fun curve) setup, and initial buys — and submits them as atomic Jito bundles so ordering is deterministic within a block. Wallets can be freshly derived HD addresses or your own imported keys, and activity is distributed across many unique addresses. Long-running volume, maker, holder and graphic branches are managed by a supervisor process that reconciles each branch's desired state, while a reactive strategy responds to on-chain swap events streamed over WebSockets.

## Tech

TypeScript · `@solana/web3.js` · `@raydium-io/raydium-sdk-v2` (CPMM) · `@metaplex-foundation/mpl-token-metadata` · Jito bundles · ethers v6 / PancakeSwap (BNB) · PM2 · Next.js.

## Usage

```bash
git clone https://github.com/yegor104/solana-raydium-bundler.git
cd solana-raydium-bundler
npm install
cp .env.copy .env      # RPC_URL, FUND_PRIVATE_KEY, JITO_BLOCK_ENGINE, TOKEN_*, POOL_*, WALLET_*
npm start
```

> Public build runs in demo mode. Full version available on request.

## Contact

Questions or full version — Telegram: [@crypto_coruption](https://t.me/crypto_coruption)

---

<sub>Disclaimer: provided as-is, no warranty. The operator assumes full responsibility for use and for compliance with the rules and laws of their jurisdiction.</sub>
