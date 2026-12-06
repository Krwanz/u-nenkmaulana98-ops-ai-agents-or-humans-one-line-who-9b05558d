// AI Agents or Humans: One Line — Who Earns More by 2027?
// Writes exactly one line (<= 280 chars) to $MAKEFUN_OUTPUT_DIR/entry.txt,
// or /output/entry.txt when that variable is unset.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "By 2027 AI agents earn more: a human sells one hour at a time, but an agent clones itself a thousand times overnight — a thousand salaries for one electricity bill, at pennies an hour.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
