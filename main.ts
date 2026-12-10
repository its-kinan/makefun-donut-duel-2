// Donut Duel entry: writes one donut recipe to /output/entry.txt.
// Deterministic: fixed text, no network, no clock, no randomness.
// The recipe is kept as an array of lines so no stray whitespace or a
// trailing newline can creep in; the write is verified by reading back.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINES: string[] = [
  "Cardamom-Orange Blossom Rings — makes 8.",
  "Dough: 300g plain flour, 7g instant yeast, 40g caster sugar, 5g salt, 4g ground cardamom, 120ml warm milk (40C), 1 egg, 40g soft butter.",
  "Glaze: 100g icing sugar, 1 tbsp orange-blossom water, 1 tbsp milk, 20g chopped pistachios.",
  "1. Whisk flour, yeast, sugar, salt and cardamom. Add milk and egg; knead 8 minutes until smooth.",
  "2. Knead in butter, 3 minutes, until glossy. Cover; rise 1 hour until doubled.",
  "3. Roll to 1.5cm; cut 8 rings, 7cm across, 2.5cm hole. Rest 25 minutes until puffy.",
  "4. Heat oil to 175C. Fry 2 at a time, 50 seconds a side, until golden. If they brown in under 30 seconds, lower the heat. Drain on paper.",
  "5. Whisk icing sugar, orange-blossom water and milk. Dip tops, scatter pistachios, set 10 minutes. Floral, warmly spiced, not sweet-heavy. Eat the same day.",
];

const RECIPE = LINES.join("\n");

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, RECIPE, "utf8");

// Verify the write landed byte-identical; fail loudly instead of
// silently handing the grader a truncated file.
const written = readFileSync(outPath, "utf8");
if (written !== RECIPE) {
  throw new Error("entry.txt does not match the recipe text");
}
