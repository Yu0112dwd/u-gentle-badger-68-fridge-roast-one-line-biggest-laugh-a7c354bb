// Fridge Roast: One Line, Biggest Laugh
// make.fun bounty: u-gentle-badger-68-fridge-roast-one-line-biggest-laugh-a7c354bb
// Writes one roast of a smart fridge, exactly one line, to /output/entry.txt.
// Node 22, standard library only, no network, deterministic.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The roast is a single fixed string: no input, no randomness, no
// templating, so every run produces the same bytes. One image, one
// punchline: the bouncer gag carries the whole roast.
const ROAST =
  "Your fridge hums all night guarding leftovers you swore you would eat, like a bouncer for food that expired last Tuesday.";

// The gate allows 1 to 200 characters; refuse to emit an over-long line.
if (ROAST.length > 200) {
  throw new Error(`roast is ${ROAST.length} characters, over the 200 limit`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ROAST, "utf8");
