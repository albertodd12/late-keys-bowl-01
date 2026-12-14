// The Funniest One-Line Late Excuse — entry program (Node 22).
// Specific image, deadpan: toddler hides keys, dog sits on the evidence.
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Sorry I'm late — my neighbor's toddler hid my car keys in the dog's water bowl, and the dog was sitting on the evidence.";

// Gate guard: UTF-8 text of 1-160 characters, one line, single sentence.
if (LINE.trim().length === 0 || LINE.length > 160) {
  throw new Error(`entry.txt would fail the gate: ${LINE.length} characters`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry.txt would fail the gate: not one line");
}
if (!LINE.includes("sitting on the evidence")) {
  throw new Error("entry.txt would fail the brief: evidence beat missing");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output"; // judge reads entry.txt here
mkdirSync(outDir, { recursive: true });
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
