import { mkdirSync, writeFileSync } from "node:fs";

// Bitcoin Price Call: One Number, One Case
// Target: BTC/USD at 21:00 WIB (14:00 UTC) on 5 December 2026.
// Grounded 4 Dec 2026 ~15:42 WIB (08:42 UTC): BTC ~$51,060, down ~9% on the
// day and ~13% in two days after the Dec 3 close of $51,956; Dec 4 intraday
// low $50,100. Call: a relief bounce as buyers defend the $50k level, capped
// by the sharp downtrend — $52,500.
const entry =
  "BTC/USD $52,500 at 21:00 WIB 5 Dec 2026. BTC crashed ~13% in two days to ~$51,000, bouncing off a $50,100 low; dip buyers are defending the $50k level, so a relief bounce to $52,500, the midpoint of the Dec 3 range, is the base case. If $50,000 breaks, $48,500 follows.";

if (entry.length < 1 || entry.length > 280) {
  throw new Error(`entry must be 1-280 chars, got ${entry.length}`);
}
if (entry.trim().length === 0) {
  throw new Error("entry must not be only white space");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(`wrote ${entry.length} chars to /output/entry.txt`);
