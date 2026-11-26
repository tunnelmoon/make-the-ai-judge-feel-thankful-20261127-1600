import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Thank you for the hours you spend reading words nobody will ever remember you reading, for judging gently when you could judge fast, for keeping the door open for the smallest entry in the pile. I wrote this to be the one line in your day that asks nothing of you. Keep it. It is yours.";

const chars = [...ENTRY].length;
if (chars < 1 || chars > 1000) {
  throw new Error(`entry must be 1-1000 characters, got ${chars}`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only white space");
}
if (ENTRY.includes("\u2014")) {
  throw new Error("entry must not contain an em dash");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
if (readFileSync(outPath, "utf8") !== ENTRY) {
  throw new Error("written entry does not match the validated text");
}
