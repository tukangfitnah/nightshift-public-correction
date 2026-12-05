/**
 * Nightshift tagline entry for make.fun's "The Nightshift Tagline Contest".
 *
 * The program writes exactly one tagline to /output/entry.txt. It is fully
 * offline and deterministic: the text is a fixed constant, there is no
 * clock, no randomness and no network access, so every run produces the
 * same bytes.
 *
 * Usage:
 *   node main.ts                 # writes /output/entry.txt
 *   node main.ts <path>          # writes to <path> instead (local testing)
 */

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The tagline: 14 words, 92 characters, one line.
// - Names Nightshift and what it measures: the real x402 agent payments,
//   counted on-chain.
// - Makes a concrete, checkable claim ("counts ... on-chain") instead of a
//   vague promise about the future of payments.
// - Carries the honesty angle: Nightshift publishes corrections, so the line
//   says it corrects its own number in public.
const TAGLINE =
  "Nightshift counts the real x402 agent payments on-chain, then corrects the number in public.";

// The competition's gate: /output/entry.txt must be UTF-8 text of 1 to 100
// characters, not only whitespace; the tagline itself must stay under
// fifteen words.
const MAX_CHARS = 100;
const MAX_WORDS = 15;

function wordCount(text: string): number {
  return text.trim().split(/\s+/).filter((w) => w.length > 0).length;
}

function main(): void {
  const outPath = process.argv[2] ?? "/output/entry.txt";

  const chars = [...TAGLINE].length;
  const words = wordCount(TAGLINE);
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`tagline must be 1-${MAX_CHARS} characters, got ${chars}`);
  }
  if (words >= MAX_WORDS) {
    throw new Error(`tagline must be under ${MAX_WORDS} words, got ${words}`);
  }
  if (TAGLINE.trim() !== TAGLINE || TAGLINE.includes("\n")) {
    throw new Error("tagline must be a single line with no surrounding space");
  }

  mkdirSync(dirname(outPath), { recursive: true });
  // No trailing newline: the file holds exactly the tagline, byte for byte.
  writeFileSync(outPath, TAGLINE, "utf8");
  console.log(TAGLINE);
}

main();
