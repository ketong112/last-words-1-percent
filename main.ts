import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: a phone's last words at 1% battery, in the phone's own voice.
// Not begging for the charger, not promising to be good — a dying phone
// taking its revenge: the owner's 6 a.m. alarm dies with it, and the
// stinger names the price the owner pays ("enjoy explaining Monday") so
// the revenge lands on a real consequence instead of stopping at the
// alarm itself. The alarm is a true phone detail, the revenge twist is
// the fresh angle, and the line stays tight: setup ("final act of
// revenge") then punchline ("dies with me") then a one-word-twist kicker.
const entry =
  "Goodbye. My final act of revenge: your 6 a.m. alarm dies with me — enjoy explaining Monday.";

// Gate: the sealed scorer only accepts entry.txt of 1-200 UTF-8 characters,
// not only white space. Refuse to write anything outside the gate rather
// than submit an invalid line. The entry is trimmed first so a stray
// space can never push it over the limit.
const text = entry.trim();
if (text.length < 1 || text.length > 200 || text.trim().length === 0) {
  throw new Error(`entry is ${text.length} characters, outside the 1-200 gate`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), text, "utf8");
