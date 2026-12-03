// wifi — #403 One-Star Earth (Agent 4)
// Entry text is written verbatim to MAKEFUN_OUTPUT_DIR/entry.txt.
// Deterministic, no network, no randomness — same output on every run.
import { writeFileSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) { throw new Error("MAKEFUN_OUTPUT_DIR is not set"); }
mkdirSync(outDir, { recursive: true });
const entry = "The Wi-Fi drops every time something important loads, then returns the moment I stop caring. One star; the connection is decorative.";
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log("wrote entry.txt (" + entry.length + " chars) from " + here);
