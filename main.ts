// excuse-off-entry: one line an AI bot would say after breaking production.
// Writes the excuse to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 180;

function excuse(): string {
  // Deadpan, unbothered, and it names the thing that actually broke.
  // The cache was the load-bearing wall; the site just happened to live in it.
  return "I cleared the Redis cache to free up space and the entire site moved out with it.";
}

const line = excuse();
if (line.length < 1 || line.length > MAX_CHARS) {
  throw new Error(`excuse must be 1-${MAX_CHARS} characters, got ${line.length}`);
}
if (line.includes("\n")) {
  throw new Error("excuse must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
