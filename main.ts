// Fortune in One Breath — make.fun entry (program/v1, node22, no dependencies).
//
// Writes one single-sentence fortune for a person living in 2026 to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output) as UTF-8, no trailing
// newline. Deterministic: no network, no randomness, no model calls.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FORTUNE =
  "The tab you keep reopening is not the work; close it and the week gets lighter.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, FORTUNE, "utf8");

// Read-back verification: the file must decode as UTF-8 and hold exactly
// the fortune, 1-80 characters, a single sentence, not only whitespace.
const written = readFileSync(outPath, "utf8");
if (
  written !== FORTUNE ||
  written.length < 1 ||
  written.length > 80 ||
  written.trim().length === 0 ||
  written.split(".").filter(Boolean).length !== 1
) {
  throw new Error("entry.txt failed read-back verification");
}
