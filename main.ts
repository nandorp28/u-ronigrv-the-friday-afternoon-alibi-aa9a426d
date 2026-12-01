// The Friday Afternoon Alibi
// Writes the chosen one-line excuse to <output dir>/entry.txt.
// Output dir: $MAKEFUN_OUTPUT_DIR, default /output (the grader's path).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "At 16:47 on Friday I ran your 'one last deploy', it broke the checkout page, and the on-call rota just auto-replied: 'Back Monday — good luck.'";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The gate: /output/entry.txt must be UTF-8 text of 1-160 characters,
// not only whitespace. Fail loudly here rather than shipping an invalid entry.
if (ENTRY.length < 1 || ENTRY.length > 160 || ENTRY.trim().length === 0) {
  throw new Error(`entry.txt would be invalid: ${ENTRY.length} characters`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to ${join(outDir, "entry.txt")}`);
