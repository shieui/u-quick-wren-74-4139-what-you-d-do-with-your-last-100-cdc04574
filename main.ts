// What You'd Do With Your Last $100
// Writes exactly one line of UTF-8 text to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt when set).
// Pure Node 22+ stdlib - no external binaries, no network, deterministic.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I'd spend $60 on dumplings from the stall down my street, $30 on beer for the friends who carried me through the broke years, and $10 on a bus ticket home — because my last $100 should taste like the people who fed me when I had nothing.";

const MAX_CHARS = 280;

function checkLine(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`entry must be 1-${MAX_CHARS} characters, got ${chars}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (line !== line.trim()) {
    throw new Error("entry must not start or end with white space");
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("entry must be exactly one line");
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");

checkLine(LINE);
mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, LINE, "utf8");

// Read the file back and confirm it is byte-identical to the intended
// line, then re-run every gate check on the round-tripped text.
const written = readFileSync(outPath, "utf8");
if (written !== LINE) {
  throw new Error("entry.txt does not match the intended line byte for byte");
}
checkLine(written);
