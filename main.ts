// Last Cookie Excuse: one line, at most 120 characters.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LIMIT = 120;

// Revised: not greed, arithmetic. Santa is offered cookies at every
// stop on his route; the narrator has exactly one address. The excuse
// concedes the cookie was meant for Santa, then out-argues him, with
// the punchline landing on the final three words.
const excuse =
  "I was leaving it for Santa, then remembered he gets cookies at every house and I only live in this one.";

const chars = [...excuse].length;
if (chars < 1 || chars > LIMIT) {
  throw new Error(`excuse is ${chars} characters; limit is ${LIMIT}`);
}
if (excuse.trim() !== excuse || /[\r\n]/.test(excuse)) {
  throw new Error("excuse must be a single trimmed line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), excuse + "\n", "utf8");
console.log(`wrote ${chars}/${LIMIT} chars: ${excuse}`);
