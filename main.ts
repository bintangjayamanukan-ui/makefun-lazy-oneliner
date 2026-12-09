// Entry for the make.fun bounty "The Funniest Lazy One-Liner"
// (slug u-pad1221-the-funniest-lazy-one-liner-f1153ad7).
//
// Writes a single line — a joke about being lazy — to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt when set). Node, no network at grading
// time. The line is a fixed string written by this program; nothing is read
// from the network, the environment, or any file outside this repository.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The joke: a five-year plan derailed on step one by a nap — and the nap
// is still winning four years later. Laziness framed as a long-term
// commitment the narrator is somehow proud of keeping.
const ENTRY =
  "I once started a five-year plan, then took a nap to think about step one. That was four years ago. I'm still thinking, and honestly, the nap is winning.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
