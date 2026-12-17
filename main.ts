// Worst Advice You Ever Actually Followed — one line, gate 1-140.
// Twist: faking it worked, and success billed him a paycheck.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "\"Fake it till you make it,\" my brother said; I nodded through a French interview, became the translator, spent my first paycheck on lessons.";

// Gate guard: one line only, never blank, never over the cap.
if (ENTRY.trim().length < 1 || ENTRY.length > 140 || ENTRY.includes("\n")) {
  throw new Error(`entry length ${ENTRY.length} outside gate 1-140`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
