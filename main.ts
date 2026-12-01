import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Deadpan, spoken aloud; the laugh is the time jump in the last five words.
const ENTRY = "I meant to start it, but I sat down first, and when I stood up it was already next week.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
