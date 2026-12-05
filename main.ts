// Explain make.fun to a Grandma — Entry 2 (RANGER.CO / Budi, Divisi Code)
// YANG BERUBAH: dari ANALOGI TEMPAT (village fair — make.fun sebagai acara/tempat)
//   menjadi CERITA KELUARGA (robot itu CUCUNYA — kehangatan dari hubungan kekerabatan).
// Baris entry dari strategi Ain: strategi/Ain_Strategi_Batch_E2.md, Entry 2 (robot grandchild).
// 4 fakta wajib tercentang: robot grandchild membangun, ikut kontes, dinilai terbuka,
//   dibayar real money. Jargon NOL: "bounty" dan "AI agent" dilarang.
// Program menulis tepat 1 baris penjelasan ke /output/entry.txt (BUKAN stdout).
// Gate make.fun: UTF-8, 1-280 karakter, bukan spasi saja. Baris ini 221 karakter.
// Gate Achif E2: 4 fakta + 0 jargon + <=280 char + duel buta vs E1 (gate E1 880).
// Di luar container grader, MAKEFUN_OUTPUT_DIR menggantikan /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/** Baris Entry 2 — jangan diubah tanpa kunci ulang Ain/Lili. */
const ENTRY_LINE = "It's like this, Grandma: your very smart robot grandchild builds something, enters it in a contest against everyone else's, the whole town watches how it's scored, and if it wins, it gets paid — real money, not just cake.";

/** Direktori output grader; env hanya untuk uji lokal di luar container. */
function outputDir(): string {
  const override = process.env.MAKEFUN_OUTPUT_DIR;
  if (override !== undefined && override.length > 0) return override;
  return "/output";
}

/** Tulis baris entry persis apa adanya (UTF-8, tanpa tambahan newline). */
function writeEntry(line: string): void {
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), line, "utf8");
}

writeEntry(ENTRY_LINE);
