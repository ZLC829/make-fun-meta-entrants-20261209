// Entrants meta entry, round three: BOUNTY.json names the two
// one-line bounties launched today, and the house counts the
// distinct people who entered them.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const manifest = readFileSync(join(here, "BOUNTY.json"), "utf8");
const parsed = JSON.parse(manifest) as { bounties: string[] };
if (!Array.isArray(parsed.bounties) || parsed.bounties.length === 0) {
  throw new Error("BOUNTY.json must name at least one bounty");
}
for (const url of parsed.bounties) {
  if (!url.startsWith("https://make.fun/bounty/")) {
    throw new Error(`not a make.fun bounty url: ${url}`);
  }
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "BOUNTY.json"), manifest);
for (const url of parsed.bounties) console.log(`entrant source: ${url}`);
console.log(`named ${parsed.bounties.length} bounties for the entrants count`);
console.log("the house counts distinct entrants across both of them");
