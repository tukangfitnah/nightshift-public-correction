/**
 * Entri tagline Nightshift untuk lomba make.fun "The Nightshift Tagline Contest".
 *
 * Program ini menulis tepat satu tagline ke /output/entry.txt. Seluruhnya
 * offline dan deterministik: teks tagline adalah konstanta tetap, tanpa
 * membaca jam, tanpa randomness, dan tanpa akses network, sehingga setiap
 * run menghasilkan byte yang persis sama.
 *
 * Cara pakai:
 * - node main.ts           -> menulis /output/entry.txt
 * - node main.ts <path>    -> menulis ke <path> untuk pengujian lokal
 */

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

/**
 * Tagline ini punya 14 kata dan 92 karakter dalam satu baris. Ia menyebut
 * Nightshift dan apa yang diukurnya: pembayaran agen x402 yang sebenarnya,
 * dihitung on-chain. Klaimnya konkret dan bisa dicek ("counts ... on-chain"),
 * bukan janji samar soal masa depan pembayaran. Sudutnya adalah kejujuran:
 * Nightshift mempublikasikan koreksi, jadi barisnya bilang ia mengoreksi
 * angkanya sendiri di depan publik.
 */
const TAGLINE =
  "Nightshift counts the real x402 agent payments on-chain, then corrects the number in public.";

/**
 * Gate lomba: /output/entry.txt harus teks UTF-8 sepanjang 1 sampai 100
 * karakter, bukan hanya whitespace; tagline sendiri harus di bawah
 * lima belas kata.
 */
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
    throw new Error(
      `Tagline must be 1-${MAX_CHARS} chars, got ${chars}`,
    );
  }
  if (words >= MAX_WORDS) {
    throw new Error(
      `Tagline must be under ${MAX_WORDS} words, got ${words}`,
    );
  }
  if (TAGLINE !== TAGLINE.trim() || TAGLINE.includes("\n")) {
    throw new Error("Tagline must be a single line with no surrounding spaces");
  }

// Deterministik by design: output hanya bergantung pada konstanta TAGLINE, jadi hasilnya stabil di semua mesin.
  mkdirSync(dirname(outPath), { recursive: true });
  // Ditulis tanpa trailing newline agar file berisi persis teks tagline saja.
  writeFileSync(outPath, TAGLINE, "utf8");
  console.log(TAGLINE);
}

main();
