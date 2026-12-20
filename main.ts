import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `Inspired-by Black Opium (beginner ~50ml spray; from public notes, not a replica)

Concentrate 10.0g (0.01g scale): vanilla absolute/vanillin 2.6g, coffee CO2/absolute 2.0g, jasmine sambac abs. 10% 1.4g, orange blossom/neroli 10% 1.2g, pear accord 1.0g, patchouli EO 0.8g, cedarwood EO 0.6g, pink pepper EO 0.4g (EO = essential oil). Add 40g perfumer's alcohol (~20%; 45g = softer).

Method: in glass, weigh base (vanilla/patchouli/cedar), then coffee/flowers/pear, pink pepper last. Stir, add alcohol slowly, cap. Rest 24h, test on strip, tweak 0.1-0.2g max and log it. Macerate dark/cool 2-4 weeks, shake every few days (coffee/vanilla soften after week 2); filter if cloudy, bottle in dark glass.

Safety: patch-test inner elbow 24h; stop if itchy/red. Don't exceed amounts above; check supplier IFRA leave-on limits. Avoid eyes, broken/sun-exposed skin. Flammable — keep from flames, kids, pets. Label date/ingredients.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry);
