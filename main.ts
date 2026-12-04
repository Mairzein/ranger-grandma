// Explain make.fun to a Grandma — Entry 1 (RANGER.CO / Budi, Divisi Code)
// Baris entry dari tangga Ain: riset/Ain_Riset_explain-grandma.md, Entry 1 Probe (village fair).
// 4 fakta wajib tercentang: orang + robot helper membangun, ikut kontes, dinilai terbuka, terbaik dibayar. Tanpa jargon.
// Program menulis tepat 1 baris penjelasan ke /output/entry.txt (BUKAN stdout).
// Gate make.fun: UTF-8, 1-280 karakter, bukan spasi saja. Baris ini 199 karakter.
// Di luar container grader, MAKEFUN_OUTPUT_DIR menggantikan /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/** Baris Entry 1 — jangan diubah tanpa kunci ulang Ain/Lili. */
const ENTRY_LINE = "Grandma, imagine a village fair where people bring their clever robot helpers to show what they can build — everyone watches the judging in the open, and the best builders take home real prize money.";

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
