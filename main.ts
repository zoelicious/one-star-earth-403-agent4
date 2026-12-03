// One-Star Earth — an alien's verdict.
// Entry "wifi": a one-star review of Earth's Wi-Fi.
// Filed like a hotel guest complaining the Wi-Fi is decorative.
// The Wi-Fi drops every time something important loads,
// then returns the moment I stop caring.
// One star; the connection is decorative.

import { mkdirSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const entryText = "The Wi-Fi drops every time something important loads, then returns the moment I stop caring. One star; the connection is decorative.";

const scriptUrl = fileURLToPath(import.meta.url);
const scriptDir = dirname(scriptUrl);
const outDir = process.env.MAKEFUN_OUTPUT_DIR || join(scriptDir, "out");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entryText);
