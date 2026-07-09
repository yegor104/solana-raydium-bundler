import { Connection, Keypair } from "@solana/web3.js";
import { BundlerConfig } from "./config";
import { resolveSnipers, short } from "./wallets";

/**
 * Launch steps — atomic Raydium launch via Jito.
 *
 * NOTE: this public build ships the DEMO sequence. The production engine
 * (real SPL mint + IPFS/Metaplex metadata, the hand-built CPMM swap
 * instruction, the atomic create+freeze Jito bundle, the thaw+revoke+snipe
 * bundle, LP burn and the anti-MEV private relay) is part of the licensed
 * release. Full version: Telegram @crypto_coruption
 */

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
const rand = (min: number, max: number) => min + Math.random() * (max - min);
const sig = () => Math.random().toString(36).slice(2, 5) + "…" + Math.random().toString(36).slice(2, 4);
const mint = () => Math.random().toString(36).slice(2, 6) + "…" + Math.random().toString(36).slice(2, 4);

/** Step 1 — create the SPL token: IPFS image + Metaplex metadata, revoke mint authority. */
export async function createToken(cfg: BundlerConfig): Promise<string> {
  const m = mint();
  console.log(`▸ 1/5  Create token  ${cfg.token.symbol}  (${cfg.token.decimals} decimals)`);
  await sleep(500);
  console.log(`   ↑ upload image + metadata → IPFS         (simulated)`);
  await sleep(400);
  console.log(`   ✎ write Metaplex metadata                (simulated)`);
  await sleep(300);
  console.log(`   🔒 revoke mint authority — fixed supply  (simulated)`);
  console.log(`   mint ${m}`);
  return m;
}

/** Step 2 — atomic Jito bundle: open the CPMM pool AND freeze the vault in the same bundle. */
export async function bundleCreateAndFreeze(cfg: BundlerConfig, m: string): Promise<void> {
  console.log(`\n▸ 2/5  Jito bundle #1 — open pool + freeze-gate`);
  await sleep(450);
  console.log(`   + create Raydium CPMM pool  ${cfg.pool.sol} SOL  /  ${cfg.pool.tokenPct}% supply  (simulated)`);
  await sleep(350);
  if (cfg.freezeGate) {
    console.log(`   🧊 freeze token vault — public trading gated  (simulated)`);
  }
  await sleep(300);
  console.log(`   ⛓ 2 ix landed atomically · tip ${(cfg.jitoTipLamports / 1e9).toFixed(4)} SOL · sig ${sig()}`);
  console.log(`   ✓ pool live but LOCKED — no one can trade before you`);
}

/** Step 3 — second Jito bundle: thaw + revoke freeze + your snipers buy first, all atomically. */
export async function bundleThawAndSnipe(conn: Connection, cfg: BundlerConfig, m: string): Promise<void> {
  const snipers = resolveSnipers(cfg.snipers.keys, cfg.snipers.count);
  console.log(`\n▸ 3/5  Jito bundle #2 — thaw + revoke freeze + snipe (${snipers.length} wallets)`);
  await sleep(400);
  console.log(`   🔥 thaw vault + revoke freeze authority       (simulated)`);
  await sleep(300);
  let filled = 0;
  for (const s of snipers) {
    const amt = rand(cfg.snipers.buySol * 0.9, cfg.snipers.buySol * 1.1);
    await sleep(120);
    filled += amt;
    console.log(`   BUY  ${amt.toFixed(3)} SOL  · sniper ${short(s)}  ✓ sig ${sig()}  (simulated)`);
  }
  console.log(`   ⛓ ${snipers.length + 2} ix landed in ONE block — front-run-proof`);
  console.log(`   ✓ snipers filled ${filled.toFixed(3)} SOL at the cheapest entry`);
}

/** Step 4 — burn the LP tokens for trust (irreversible). */
export async function burnLp(cfg: BundlerConfig): Promise<void> {
  console.log(`\n▸ 4/5  Trust bundle — LP burn`);
  await sleep(400);
  if (cfg.burnLp) {
    console.log(`   🔥 burn 100% LP tokens — liquidity locked forever  (simulated)`);
  } else {
    console.log(`   (LP burn disabled)`);
  }
  console.log(`   ✓ sig ${sig()}`);
}

/** Step 5 — summary. */
export async function summary(m: string, cfg: BundlerConfig): Promise<void> {
  console.log(`\n▸ 5/5  Launch complete`);
  console.log(`   mint     ${m}`);
  console.log(`   snipers  ${cfg.snipers.count} wallets · first-in`);
  console.log(`   status   pool live · LP burned · mint+freeze revoked`);
}
