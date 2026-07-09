import { Keypair, Connection, LAMPORTS_PER_SOL } from "@solana/web3.js";
import bs58 from "bs58";

/** Load the funding / dev wallet from a base58 secret key. */
export function loadFundWallet(secret: string): Keypair {
  return Keypair.fromSecretKey(bs58.decode(secret));
}

/**
 * Resolve the sniper wallets: use the provided base58 keys, or spawn fresh,
 * non-clustered HD wallets so the first-buys don't light up a bubble map.
 */
export function resolveSnipers(keys: string[], count: number): Keypair[] {
  if (keys.length > 0) return keys.map((k) => Keypair.fromSecretKey(bs58.decode(k)));
  return Array.from({ length: count }, () => Keypair.generate());
}

/** Read a wallet SOL balance. */
export async function getBalanceSol(conn: Connection, kp: Keypair): Promise<number> {
  const lamports = await conn.getBalance(kp.publicKey);
  return lamports / LAMPORTS_PER_SOL;
}

/** Short pubkey for pretty logging. */
export function short(kp: Keypair): string {
  const b = kp.publicKey.toBase58();
  return `${b.slice(0, 4)}…${b.slice(-2)}`;
}
