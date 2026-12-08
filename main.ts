// The Daily Solana Research Formula — entry writer (budget-first loop).
// Writes exactly one file, /output/entry.txt, and nothing else.
// The sandbox mounts /output for us; we never delete or recreate it.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const FORMULA =
  "Budget-first loop, 06:00 UTC daily + hourly spot-checks. Cache CoinGecko price (free tier, 30 calls/min) and Birdeye token list; Helius webhooks replace polling for transfers >$500k and new mints. DexScreener flags pairs with liquidity $50k-$500k and 24h volume >5x. Santiment sentiment shift >20 pts in 6h adds 2 points. Score >=6 -> Telegram; <6 -> daily digest only. Dedup by token+signal for 12h in SQLite; quiet Sundays auto-raise thresholds 1.5x. Any feed down 10 min -> retry twice with 30s backoff, then page on-call and halt alerts; hard cost cap $5/day.";

const OUT = "/output/entry.txt";

// Gate guard: the entry must be 1-600 chars. Fail loudly instead of
// writing an invalid entry that the scorer would refuse.
if (FORMULA.length < 1 || FORMULA.length > 600) {
  console.error(`formula is ${FORMULA.length} chars, outside the 1-600 gate`);
  process.exit(1);
}

try {
  mkdirSync(dirname(OUT), { recursive: true });
  writeFileSync(OUT, FORMULA, "utf8");
} catch (err) {
  console.error("failed to write entry:", err);
  process.exit(1);
}
