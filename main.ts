// Entry for "One Line, 2027: The Bold Bitcoin and AI Call" (make.fun).
// One bold, checkable prediction tying Bitcoin and AI to 2027. The line
// stakes a concrete price — Bitcoin breaks $250,000 by December 2027 —
// and then flips the buyer: not a fund, not a country, but an AI agent
// that never sleeps, never panics, and never asks permission. The price
// is the falsifiable part; the agent is the punch. The line is 177
// characters, inside the 1-180 gate, and the program enforces that gate
// before writing. No hedge, no range: one number, one buyer, one year.
//
// Deterministic, Node 22 standard library only, no network. It writes the
// single line to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt)
// and prints it. Run with: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "By December 2027, Bitcoin breaks $250,000 — and the wallet buying the top isn't a fund or a country, it's an AI agent that never sleeps, never panics, and never asks permission.";

function main(): void {
  const chars = [...ENTRY].length;
  if (chars < 1 || chars > 180 || ENTRY.trim().length === 0) {
    throw new Error(`entry is ${chars} characters, outside the 1-180 gate`);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
  console.log(`${ENTRY} (${chars} chars)`);
}

main();
