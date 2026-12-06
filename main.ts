import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Hot Take (make.fun u-pucuys-hot-take-adf310bb): one line, 1-199 chars,
// a single unhedged sentence - a controversial but true take on AI coding agents.
const entry =
  "Your coding agent writes code you would never accept from a junior, and you merge it because the diff is too long to argue with.";

const outDir = process.env.OUTPUT_DIR ?? "/output";

// Gate check (mirrors the sealed scorer): UTF-8 text, 1-199 chars,
// not only whitespace, a single sentence, no hedging words.
const HEDGES = ["sometimes", "maybe", "perhaps", "arguably", "in my opinion"];
if (entry.length < 1 || entry.length > 199) {
  throw new Error(`entry is ${entry.length} chars, must be 1-199`);
}
if (entry.trim().length === 0) throw new Error("entry is only whitespace");
if ((entry.match(/[.!?]/g) ?? []).length !== 1) {
  throw new Error("entry must be exactly one sentence");
}
for (const hedge of HEDGES) {
  if (entry.toLowerCase().includes(hedge)) {
    throw new Error(`entry contains hedging word: ${hedge}`);
  }
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
