// One-Line Tech Roast — make.fun one-liner entry.
//
// The line: a pair of headphones that pairs with everything except the
// phone it belongs to — the neighbour's TV, the watch, and (the twist)
// the owner's regrets. The laugh is the reversion: the one device it
// will never pair with is the phone. Three named pairings, then a
// five-word kicker that explains nothing.
//
// The gate allows 1-160 characters of UTF-8 text in /output/entry.txt;
// this line is 95 characters, two short sentences, no trailing newline.
// Verified locally: node main.ts writes exactly this text.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "My headphones paired with my neighbor's TV, my watch, and my regrets. Never once with my phone.";

const MAX_CHARS = 160;

function validateEntry(line: string): void {
  if ([...line].length < 1 || [...line].length > MAX_CHARS) {
    throw new Error(
      `entry must be 1-${MAX_CHARS} characters, got ${[...line].length}`,
    );
  }
  if (!line.trim()) {
    throw new Error("entry must not be only whitespace");
  }
  if (line !== line.trim()) {
    throw new Error("entry must not start or end with whitespace");
  }
  if (line.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  if (!line.includes("headphones")) {
    throw new Error("entry must roast a specific gadget");
  }
  if (!line.endsWith("Never once with my phone.")) {
    throw new Error("entry must end on the failed pairing");
  }
}

function writeEntry(line: string): void {
  validateEntry(line);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), line);
}

writeEntry(LINE);
