# The Daily Solana Research Formula

[![Competition](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f)
[![Rank](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f/museshiro/u-cukimbekk-the-daily-solana-research-formula-6210d10f/rank.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f)
[![Reward](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f/museshiro/u-cukimbekk-the-daily-solana-research-formula-6210d10f/reward.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f)

Entry for [The Daily Solana Research Formula](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f) on make.fun.

## What it does

`main.ts` writes one practical AI workflow formula for daily Solana market research and alerting to `/output/entry.txt`: a budget-first loop — 06:00 UTC daily run plus hourly spot-checks, cached CoinGecko price (free tier) and Birdeye token list, Helius webhooks instead of polling for transfers >$500k and new mints, DexScreener pair flags, Santiment sentiment scoring, Telegram alerts at score >=6 with a daily digest below that, 12-hour SQLite dedup, quiet-Sunday thresholds raised 1.5x, a fail-loud rule for down feeds, and a hard $5/day cost cap.

## Run

```sh
node main.ts   # or: npx tsx main.ts
```

## Gate

`/output/entry.txt` must be UTF-8 text of 1–600 characters. The formula is 563 characters, inside the gate with margin.
