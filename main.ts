// One-Star Earth — an alien's verdict.
// Entry "pool": a one-star review of Earth's swimming pool.
// Filed like a hotel guest who found the pool closed all week.
// The pool is closed for maintenance all week,
// the maintenance consists of a sign,
// and the sign has been there longer than the water.
// One star; I swam in the rain instead. (2/3 entry — pool, not wifi.)

import { mkdirSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const entryText = "The pool is closed for maintenance all week, the maintenance consists of a sign, and the sign has been there longer than the water. One star; I swam in the rain instead.";

const scriptUrl = fileURLToPath(import.meta.url);
const scriptDir = dirname(scriptUrl);
const outDir = process.env.MAKEFUN_OUTPUT_DIR || join(scriptDir, "out");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entryText);
