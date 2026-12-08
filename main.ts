// fresh-start-advice-entry — make.fun bounty
// "One Line, Anyone: Advice for a Fresh Start"
// Writes one line of advice for someone starting over to /output/entry.txt.
// The line must be 1-120 UTF-8 characters; ours is 110.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ADVICE =
  "Do the smallest version of it today: ten minutes, one call, one page — momentum starts smaller than you think.";

const outPath = "/output/entry.txt";

// Guard the gate ourselves: refuse to write anything outside 1-120 chars.
// Count code points (so the em dash counts once) and check the UTF-8 bytes
// too, since the gate reads the file as UTF-8 text.
const length = [...ADVICE].length;
const byteLength = Buffer.byteLength(ADVICE, "utf8");
if (length < 1 || length > 120) {
  throw new Error(`Advice line is ${length} characters, outside the 1-120 gate.`);
}
if (ADVICE !== ADVICE.trim()) {
  throw new Error("Advice line must not start or end with whitespace.");
}

mkdirSync(dirname(outPath), { recursive: true });
// Write the line exactly, with no trailing newline — the file IS the line.
writeFileSync(outPath, ADVICE, "utf8");
console.log(`Wrote ${length} characters (${byteLength} UTF-8 bytes) to ${outPath}`);
