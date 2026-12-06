// What Your Rice Cooker Has Been Waiting to Say — make.fun mini entry.
// The program writes exactly one line, in the rice cooker's own voice,
// to the output entry file. Nothing else is printed to the entry file.
// v2: the keep-warm button as one-sided care — the cooker keeps dinner
// warm every night, but nobody has ever kept the cooker warm.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line itself: six years of one-sided care — pressed to keep-warm
// every night and left alone, while nobody ever kept the cooker warm.
const ENTRY =
  "Every night you press keep-warm and walk away. Six years I have kept your dinner warm. Nobody has ever kept me warm.";

function outputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

// Authored verification: after writing, read the entry back from disk and
// hold it against the competition gate — UTF-8 text, 1 to 140 characters,
// not only white space, and exactly the line this program meant to say.
// Any mismatch throws, so a broken entry can never pass silently.
function verifyRiceCookerLine(path: string): void {
  const back = readFileSync(path, "utf8");
  if (back !== ENTRY) {
    throw new Error("entry.txt does not match the intended line");
  }
  const chars = [...back].length;
  if (chars < 1 || chars > 140) {
    throw new Error(`entry must be 1-140 characters, got ${chars}`);
  }
  if (back.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (back.includes("\n") || back.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

function main(): void {
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  const path = join(dir, "entry.txt");
  writeFileSync(path, ENTRY, "utf8");
  verifyRiceCookerLine(path);
}

main();
