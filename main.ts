// One-Star Earth — "television" (3/3)
// An alien visitor rates Earth one star out of five.
// The complaint: the television has four hundred channels, three of
// which work, and all three show the same weather forecast.
// The verdict is deadpan: no shouting, no exclamation, just one star.
import { mkdirSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join, resolve } from "node:path";

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here);
const rawOut = process.env.MAKEFUN_OUTPUT_DIR || join(root, "out");
const outDir = resolve(rawOut);
const entry =
  "The television has four hundred channels, three of which work, and all three show the same weather forecast. One star; the weather has not changed since Tuesday.";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry);
