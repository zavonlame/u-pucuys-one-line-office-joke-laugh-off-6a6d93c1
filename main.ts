// One-Line Office Joke Laugh-Off entry emitter.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "Our return-to-office policy restored the commute, abolished my desk, and made reserving a chair the first meeting of every day.";

function assertGate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 200) throw new Error(`gate: ${chars} chars`);
  if (text.includes("\n")) throw new Error("gate: must be one line");
}
assertGate(JOKE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), JOKE + "\n", "utf8");
