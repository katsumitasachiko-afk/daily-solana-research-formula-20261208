const fs = require("node:fs");

const ENTRY_TEXT =
  "07:00 UTC + 5-min Prefect: 1) cache/rate-limit CoinGecko/Pyth price, Helius swaps/whales, Dune fees/TVL, LunarCrush sentiment; dbt stores 30d baselines. 2) Python computes returns, volume, z-scores; flag ≥2 legs: |24h|≥5%, volume z≥3, whale flow≥$2m, sentiment z≥2, TVL/liquidity≥10%. 3) Claude summarizes; XGBoost ≥0.75. 4) PagerDuty pages ≥3σ/liquidations; Slack routes action; email sends digest. Redis fingerprints asset+signal+window for 6h dedup. Great Expectations rejects stale feeds; retry 3x exponential, quarantine/page gaps. Quiet Sunday=digest; violent day=deduped fan-out.";

// Keep the literal and encoding stable: the competition grades the emitted bytes.
fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", ENTRY_TEXT, "utf8");
