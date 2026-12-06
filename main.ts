// Hot Take — u-pucuys-hot-take-adf310bb
// Writes one unhedged sentence (1-199 chars) to entry.txt, byte-identical
// on every run: a fixed string, no randomness, no network, no clock.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "The coding agent bills you by the token while it rewrites working code, invents the bug, then charges you again to fix it.";

const MIN_CHARS = 1;
const MAX_CHARS = 199;

if (
  ENTRY.trim().length === 0 ||
  ENTRY.length < MIN_CHARS ||
  ENTRY.length > MAX_CHARS
) {
  throw new Error(
    `Entry must be a non-blank ${MIN_CHARS}-${MAX_CHARS} character line, got ${ENTRY.length}.`,
  );
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
