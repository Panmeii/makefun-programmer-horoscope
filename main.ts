// Funniest One-Line Programmer Horoscope
// Entry for make.fun competition u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7
// Writes a single original one-line horoscope for a programmer to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default ./output/entry.txt).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Today the stars say your code review will be kind \u2014 your reviewer left only fourteen comments, and thirteen of them are just 'nit:'";

// verifyGate: the sealed scorer requires UTF-8 text of 1 to 159 characters,
// not only white space, on a single line.
function verifyGate(line: string): void {
  if (line.length < 1 || line.length > 159) {
    throw new Error(`verifyGate failed: entry is ${line.length} characters, must be 1-159`);
  }
  if (!line.trim()) {
    throw new Error("verifyGate failed: entry is only white space");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("verifyGate failed: entry must be a single line");
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./output";
mkdirSync(outDir, { recursive: true });
verifyGate(ENTRY);
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`Wrote entry (${ENTRY.length} chars) to ${join(outDir, "entry.txt")}`);
