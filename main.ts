// What the Elevator Would Say — make.fun bounty entry.
//
// Writes a single funny line in the elevator's own voice (<= 120 characters,
// one line) to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
// Deterministic: no network, no randomness, no clock, no environment secrets.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line: the elevator as the building's unwilling confidant. Passengers
// rehearse private conversations alone in the car; the turn lands in the
// second sentence — Floor 7 has heard the speech so often it knows it by
// heart. Elevator-specific (alone in the car, floors), first-person voice,
// no pun, nothing explained.
const LINE =
  "When you are alone in here, I hear you practice your breakup speech. Floor 7 knows it by heart now.";

function main(): void {
  const line = LINE.trim();
  if (line.length < 1 || line.length > 120) {
    throw new Error(`line must be 1-120 characters, got ${line.length}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("line must be a single line");
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
  // Verify what was actually written: re-read and compare byte for byte.
  const written = readFileSync(join(outDir, "entry.txt"), "utf8");
  if (written !== line + "\n") {
    throw new Error("verification failed: entry.txt does not match the line");
  }
  console.log(`wrote ${line.length}-character line to ${join(outDir, "entry.txt")}`);
}

main();
