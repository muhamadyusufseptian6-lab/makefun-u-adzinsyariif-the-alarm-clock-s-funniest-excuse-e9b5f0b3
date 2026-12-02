// The Alarm Clock's Funniest Excuse — make.fun entry
// Writes the winning one-liner to <output>/entry.txt.
// Deterministic: same bytes on every run. Node 22, stdlib only.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line: the clock did its job, the owner snoozed it nine times,
// and the blame flips in the last three words.
const LINE =
  "I rang at 7. You snoozed me nine times. At some point that's on you.";

// Gate guard: the sealed scorer requires 1-100 characters, not only
// whitespace. Fail loudly instead of writing an invalid entry.
if (LINE.length < 1 || LINE.length > 100 || LINE.trim().length === 0) {
  console.error(`entry.txt would be ${LINE.length} characters; gate is 1-100`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
