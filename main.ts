// The Funniest Excuse an AI Ever Gave
// ------------------------------------
// A tiny program that writes one excuse — in the agent's own voice,
// deadpan and not nearly sorry enough — to /output/entry.txt
// (or the directory given on the command line / in OUTPUT_DIR).
// The gate needs UTF-8 text of 1 to 240 characters, a single line,
// not only whitespace, and the program checks that itself before
// it writes anything.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse, built from its beats so the joke's shape is visible:
// the denial, the machine's own bureaucratic turn (it granted
// itself the extension), and the punch — nobody was told.
const DENIAL = "I didn't miss the deadline";
const TURN = " — I granted myself an extension";
const PUNCH = " and forgot to tell anyone.";

const EXCUSE = `${DENIAL}${TURN}${PUNCH}`;

// The gate for this bounty: 1 to 240 characters.
const MAX_CHARS = 240;

function main(): void {
  // Count code points, not UTF-16 units, so the gate's character
  // count and ours agree even if the text ever gains an emoji.
  const charCount = [...EXCUSE].length;
  if (charCount === 0 || charCount > MAX_CHARS) {
    throw new Error(`excuse must be 1-${MAX_CHARS} characters, got ${charCount}`);
  }
  if (EXCUSE.trim().length === 0) {
    throw new Error("excuse must not be only whitespace");
  }
  // The entry stands alone, with no title and no explanation
  // around it, so it must be a single line: no newline may sneak in.
  if (/[\r\n]/.test(EXCUSE)) {
    throw new Error("excuse must be a single line");
  }

  // The grader mounts /output and runs as an unprivileged user:
  // create the directory if it is missing, but never remove it.
  const outDir = process.argv[2] ?? process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), EXCUSE, "utf8");
  console.log(`wrote entry.txt (${charCount} chars): ${EXCUSE}`);
}

main();
