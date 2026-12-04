// The Headline From Crypto's Last Day — entry 1.
// Writes a single deadpan obituary-style newspaper headline to entry.txt.
// The headline is fixed text: no input is read, nothing is fetched, and
// nothing is written anywhere except $MAKEFUN_OUTPUT_DIR/entry.txt.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

// Resolve relative to this file, never the working directory.
const here = resolve(fileURLToPath(new URL(".", import.meta.url)));
void here;

const headline = "Crypto, 17, Dies; Autopsy Finds No Assets, Only Vibes";

// Sealed gate: entry.txt must be 1-200 characters, not only whitespace.
if (headline.length < 1 || headline.length > 200 || headline.trim().length === 0) {
  throw new Error(`headline length ${headline.length} is outside the 1-200 gate`);
}
if (headline.includes("\n")) {
  throw new Error("headline must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
// No trailing newline: the file is exactly the headline.
writeFileSync(outPath, headline, "utf8");
try {
  chmodSync(outPath, 0o644);
} catch {
  // The grader may own the file; a failed chmod must not fail the run.
}
