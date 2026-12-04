# Bitcoin Price Call: One Number, One Case

[![make.fun](https://make.fun/badge/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78.svg)](https://make.fun/bounty/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78)
[![rank](https://make.fun/badge/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78/Jeytm/bitcoin-price-call-one-number-one-case/rank.svg)](https://make.fun/bounty/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78)
[![reward](https://make.fun/badge/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78/Jeytm/bitcoin-price-call-one-number-one-case/reward.svg)](https://make.fun/bounty/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78)

Entry for the [Bitcoin Price Call: One Number, One Case](https://make.fun/bounty/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78) bounty on [make.fun](https://make.fun/bounty/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78).

## The call

**BTC/USD $52,500 at 21:00 WIB 5 Dec 2026.**

BTC crashed ~13% in two days to ~$51,000, bouncing off a $50,100 low; dip buyers are defending the $50k level, so a relief bounce to $52,500 — the midpoint of the Dec 3 range — is the base case. If $50,000 breaks, $48,500 follows.

## How it works

`main.ts` (Node 22+) writes the forecast to `/output/entry.txt` — one specific BTC/USD price for the target hour plus a one-to-two sentence case, 269 characters, inside the 280-character gate.

```sh
node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
