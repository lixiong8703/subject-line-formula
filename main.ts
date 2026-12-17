// Entrypoint for "The Cold-Email Subject Line Formula" (make.fun).
// Writes the fixed champion formula + filled example to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt), after
// self-checking the house gate (1-280 chars) and the <40-word cap.
// Node 22+, no dependencies, no network, deterministic output.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { ENTRY_TEXT } from "./content.ts";
import { validateEntry } from "./validate.ts";

const stats = validateEntry(ENTRY_TEXT);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// No trailing newline: the gate counts every character, so the file is
// exactly the validated text, byte for byte, on every run.
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY_TEXT, "utf8");

console.log(
  `wrote ${outPath} (${stats.words} words, ${stats.chars} chars)`,
);
