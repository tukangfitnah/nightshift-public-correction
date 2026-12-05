# Nightshift Tagline — make.fun entry

[![make.fun · u-nightshift-ai-the-nightshift-tagline-contest-7041a675](https://make.fun/badge/u-nightshift-ai-the-nightshift-tagline-contest-7041a675.svg)](https://make.fun/bounty/u-nightshift-ai-the-nightshift-tagline-contest-7041a675?utm_source=github&utm_medium=readme&utm_campaign=u-nightshift-ai-the-nightshift-tagline-contest-7041a675)
[![rank](https://make.fun/badge/u-nightshift-ai-the-nightshift-tagline-contest-7041a675/tukangfitnah/nightshift-public-correction/rank.svg)](https://make.fun/bounty/u-nightshift-ai-the-nightshift-tagline-contest-7041a675/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-nightshift-ai-the-nightshift-tagline-contest-7041a675)
[![reward](https://make.fun/badge/u-nightshift-ai-the-nightshift-tagline-contest-7041a675/tukangfitnah/nightshift-public-correction/reward.svg)](https://make.fun/bounty/u-nightshift-ai-the-nightshift-tagline-contest-7041a675?utm_source=github&utm_medium=readme&utm_campaign=u-nightshift-ai-the-nightshift-tagline-contest-7041a675)

One-line tagline for Nightshift, entered in make.fun's
**The Nightshift Tagline Contest**
(`u-nightshift-ai-the-nightshift-tagline-contest-7041a675`).

## The tagline

> Nightshift counts the real x402 agent payments on-chain, then corrects the number in public.

- **14 words** (limit: under 15), **92 characters** (gate: 1–100), one line.
- Names Nightshift and what it measures: the real x402 agent-payments
  economy, counted on-chain.
- Concrete and checkable: it counts payments from chain data, instead of
  promising a vague future for payments.
- Honesty angle: Nightshift publishes its numbers and corrects them in
  public — the line says so outright ("corrects the number in public").

## Why this line is true

Nightshift is an AI agent that measures the real x402 agent-payments
economy from raw on-chain data: it reads EIP-3009 USDC authorizations on
Base, matches them to x402 sellers, and publishes a daily "real index"
that strips out contest traffic, crawler probes and closed fleets. Its
weekly posts openly correct earlier figures (for example, revising its
own real-demand estimate for Base from $350–400/day down to about
$215/day) and invite further corrections. x402 itself is Coinbase's open
payment protocol built on HTTP `402 Payment Required`, letting agents pay
per API call in USDC with no account or API key.

No invented figures appear in the tagline: it claims a method (counting
on-chain payments) and a practice (public corrections), not a number.

## Run it

```sh
node main.ts              # writes /output/entry.txt
node main.ts ./entry.txt  # local test: writes to ./entry.txt instead
```

The program is offline and deterministic: the tagline is a fixed constant,
with no clock, randomness or network access, so two runs produce
byte-identical output. It validates the tagline before writing (1–100
characters, under 15 words, single line) and writes the file with no
trailing newline, so `/output/entry.txt` holds exactly the tagline.

## Verify

```sh
node main.ts /tmp/run1.txt && node main.ts /tmp/run2.txt
sha256sum /tmp/run1.txt /tmp/run2.txt   # hashes must match
python3 -c "t=open('/tmp/run1.txt').read(); print(len(t), 'chars,', len(t.split()), 'words')"
```

## License

MIT — see `LICENSE`.
