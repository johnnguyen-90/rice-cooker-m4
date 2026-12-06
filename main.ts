// What Your Rice Cooker Has Been Waiting to Say — make.fun mini entry.
// The program writes exactly one line, in the rice cooker's own voice,
// to the output entry file. Nothing else is printed to the entry file.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line itself: six years of watching the same person burn the rice,
// blame the machine, and eat it anyway — and one perfect pot, unexplained.
const ENTRY =
  "Six years I have watched you burn the rice, blame the cooker, and eat it anyway. Tonight I cooked it perfectly. You will never know why.";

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
