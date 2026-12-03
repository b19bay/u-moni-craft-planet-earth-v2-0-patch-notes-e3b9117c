// Planet Earth v2.0 Patch Notes — make.fun entry
// Writes one patch note for Planet Earth v2.0 to /output/entry.txt.
// Angle: a regression nobody asked for, filed as a shipped change —
// Mondays arrived before the weekend finished loading. The fix ships
// the weekend on time, with a two-day warranty. Straight engineer's face:
// a regression report, not a stand-up routine.
// Node 22 stdlib only. No network, no clock, no randomness:
// two runs produce byte-identical output.
import { chmodSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const line =
  "v2.0.1: Fixed a bug where Mondays arrived before the weekend had finished loading. The weekend now ships on time, with a two-day warranty.";

mkdirSync(outputDir, { recursive: true });
// Empty the output directory's contents only — never remove the dir itself.
for (const name of readdirSync(outputDir)) {
  rmSync(join(outputDir, name), { recursive: true, force: true });
}

writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
chmodSync(join(outputDir, "entry.txt"), 0o644);
console.log(`wrote entry.txt (${line.length} chars)`);
