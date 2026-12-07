// What You'd Do With Your Last $100 — make.fun mini entry.
// Writes one original line to /output/entry.txt: exactly what the
// entrant would spend their last $100 on, and why.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I'd spend my last $100 on groceries, a tank of gas, and one last steak dinner with my mom, because the money runs out either way but that night won't.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

// Gate check (mirrors RULES.txt): 1-280 chars, one line, not only whitespace.
const text = ENTRY.trim();
if (text.length < 1 || text.length > 280) {
  throw new Error(`entry must be 1-280 characters, got ${text.length}`);
}
if (text.includes("\n") || text.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (text.split(/[.!?]+/).filter((s) => s.trim().length > 0).length !== 1) {
  throw new Error("entry must be a single sentence");
}

writeFileSync(join(outDir, "entry.txt"), text + "\n", "utf8");
