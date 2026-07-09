import "dotenv/config";

export interface BundlerConfig {
  rpcUrl: string;
  wsUrl: string;
  fundPrivateKey: string;
  jitoBlockEngine: string;
  jitoTipLamports: number;
  ipfsApi: string;
  token: {
    name: string;
    symbol: string;
    image: string;
    decimals: number;
    supply: number;
  };
  pool: {
    sol: number;
    tokenPct: number;
  };
  snipers: {
    count: number;
    keys: string[];
    buySol: number;
  };
  freezeGate: boolean;
  burnLp: boolean;
  licenseKey: string;
}

function req(name: string): string {
  const v = process.env[name];
  if (!v) throw new Error(`Missing required env: ${name} (copy .env.copy → .env and fill it in)`);
  return v;
}

export function loadConfig(): BundlerConfig {
  const keys = (process.env.SNIPER_KEYS ?? "")
    .split(",")
    .map((k) => k.trim())
    .filter(Boolean);

  return {
    rpcUrl: req("RPC_URL"),
    wsUrl: process.env.WS_URL ?? "",
    fundPrivateKey: req("FUND_PRIVATE_KEY"),
    jitoBlockEngine: process.env.JITO_BLOCK_ENGINE ?? "",
    jitoTipLamports: Number(process.env.JITO_TIP_LAMPORTS ?? 1_000_000),
    ipfsApi: process.env.IPFS_API ?? "",
    token: {
      name: req("TOKEN_NAME"),
      symbol: req("TOKEN_SYMBOL"),
      image: process.env.TOKEN_IMAGE ?? "./logo.png",
      decimals: Number(process.env.TOKEN_DECIMALS ?? 9),
      supply: Number(process.env.TOKEN_SUPPLY ?? 1_000_000_000),
    },
    pool: {
      sol: Number(process.env.POOL_SOL ?? 5),
      tokenPct: Number(process.env.POOL_TOKEN_PCT ?? 100),
    },
    snipers: {
      count: Math.min(Number(process.env.SNIPER_COUNT ?? 8), 8),
      keys,
      buySol: Number(process.env.SNIPER_BUY_SOL ?? 0.35),
    },
    freezeGate: (process.env.FREEZE_GATE ?? "true") !== "false",
    burnLp: (process.env.BURN_LP ?? "true") !== "false",
    licenseKey: process.env.LICENSE_KEY ?? "",
  };
}
