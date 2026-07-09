import { Connection } from "@solana/web3.js";
import { loadConfig } from "./config";
import { loadFundWallet, getBalanceSol } from "./wallets";
import { createToken, bundleCreateAndFreeze, bundleThawAndSnipe, burnLp, summary } from "./steps";

async function main() {
  console.log("┌─────────────────────────────────────────────┐");
  console.log("│           Solana Raydium Bundler            │");
  console.log("│  atomic Jito launch · freeze-gate · snipe   │");
  console.log("└─────────────────────────────────────────────┘\n");

  const cfg = loadConfig();
  const conn = new Connection(cfg.rpcUrl, "confirmed");

  const fund = loadFundWallet(cfg.fundPrivateKey);
  const bal = await getBalanceSol(conn, fund);
  console.log(`Dev wallet  : ${fund.publicKey.toBase58()}`);
  console.log(`Balance     : ${bal.toFixed(4)} SOL`);
  console.log(`Token       : ${cfg.token.name} ($${cfg.token.symbol})`);
  console.log(`Pool        : ${cfg.pool.sol} SOL  /  ${cfg.pool.tokenPct}% supply  (Raydium CPMM)`);
  console.log(`Snipers     : ${cfg.snipers.count} wallets · ${cfg.snipers.buySol} SOL each`);
  console.log(`Freeze-gate : ${cfg.freezeGate ? "on" : "off"}    LP burn : ${cfg.burnLp ? "on" : "off"}\n`);

  if (!cfg.licenseKey) {
    console.log("⚠  No LICENSE_KEY — running in DEMO mode (simulated launch, no on-chain ops).");
    console.log("   Unlock the full bundler → Telegram @crypto_coruption\n");
  }

  const m = await createToken(cfg);
  await bundleCreateAndFreeze(cfg, m);
  await bundleThawAndSnipe(conn, cfg, m);
  await burnLp(cfg);
  await summary(m, cfg);

  console.log("\n✓ Done. Full engine + web panel: Telegram @crypto_coruption");
}

main().catch((e) => {
  console.error("Fatal:", e.message);
  process.exit(1);
});
