// Baccarat Rouge 540 home recipe — make.fun entry.
// Writes the recipe text to entry.txt in $MAKEFUN_OUTPUT_DIR when set,
// otherwise to an output/ folder beside this file.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const entry = `Original inspired-by blend, not the commercial formula. Buy from DIY perfume suppliers: ambroxan 10% in DPG, Iso E Super, hedione, ethyl maltol 10% in alcohol, jasmine absolute 10%, saffron tincture, fir balsam absolute 20%, cedarwood oil, oakmoss absolute 10%, woody-amber accord 10%.

Concentrate, 100 drops (about 5 ml): ambroxan 30, Iso E Super 20, hedione 15, ethyl maltol 12, jasmine 6, fir balsam 5, saffron 4, cedarwood 4, oakmoss 2, woody amber 2. Mix base first, heart next, saffron and jasmine last; rest 48 hours.

Dilute the 5 ml into 20 ml perfumer's alcohol (or 190-proof ethanol): 25 ml at about 20%. Dark glass bottle, macerate 4-6 weeks cool and dark, shake weekly. Settled when the raw alcohol edge fades and saffron sparkle sits inside the amber sweetness, not on top.

Wear 2-3 sprays on pulse points; do not rub. Store cool, dark, away from flame. Patch-test first: oakmoss and saffron can irritate sensitive skin; keep off broken skin.`;

const here = dirname(fileURLToPath(import.meta.url));

// Local gate guard, mirroring the scorer: UTF-8 text of 1 to 1000
// characters, not only white space, no surrounding whitespace.
if (
  entry.length < 1 ||
  entry.length > 1000 ||
  entry.trim() === "" ||
  entry !== entry.trim()
) {
  throw new Error(`entry fails the gate: ${entry.length} characters`);
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(here, "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
