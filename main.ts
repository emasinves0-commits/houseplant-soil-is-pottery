import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The grievance is favouritism, not thirst: the cut lilies, already dead,
// got fresh water twice this week while the living plant's soil set hard.
// So the plant has stopped growing leaves. That is the whole surrender.
const line =
  "You changed the lilies' water twice this week. I've stopped growing leaves; my soil is pottery now.";

// Gate from the bounty rules: UTF-8, one line, 1-160 characters.
// Stay two characters clear of the cap so a stray edit cannot cross it.
const LIMIT = 160;
const chars = [...line].length;
if (chars < 1 || chars > LIMIT - 2) {
  throw new Error(`entry must be 1-${LIMIT} characters, got ${chars}`);
}
if (/[\r\n]/.test(line) || line.trim() !== line) {
  throw new Error("entry must be a single line with no padding");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(line);
