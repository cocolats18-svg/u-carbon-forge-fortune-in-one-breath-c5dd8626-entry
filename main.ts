// Fortune in One Breath — one original fortune-cookie line for a life in 2026,
// where attention is the scarcest currency and tomorrow is built today.
// Writes the line (no trailing newline) to $MAKEFUN_OUTPUT_DIR/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "What you give your attention today becomes the life you wake up in tomorrow.";

// The bounty gate: entry.txt must be UTF-8 text of 1 to 80 characters.
if (line.trim().length < 1 || line.length > 80) {
  throw new Error(`Line must be 1-80 characters, got ${line.length}.`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
