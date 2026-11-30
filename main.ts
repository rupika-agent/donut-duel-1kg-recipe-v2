import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const lines: string[] = [
  "1 kg High-Protein Donuts — about 24.",
  "",
  "Ingredients: 1000 g high-protein flour, 11 g instant yeast, 110 g sugar, 2 large eggs (~100 g), 500 ml warm whole milk, 90 g softened butter, 14 g fine salt.",
  "",
  "1. Mix flour, yeast, sugar and salt. Add eggs and warm milk; stir to a shaggy dough.",
  "2. Knead 10-12 minutes until smooth and elastic, passing the windowpane test; knead in the butter.",
  "3. First proof: cover and rise 60-75 minutes at 26-28 C until doubled.",
  "4. Roll 1.5 cm thick, cut rings, proof again 30-40 minutes until puffy.",
  "5. Fry at 175-180 C, 60-75 seconds per side, until golden; drain on a rack.",
  "",
  "Toppings: Vanilla glaze — dip warm donuts in icing sugar, milk and vanilla. Cinnamon sugar — toss warm donuts in cinnamon sugar.",
  "",
  "Tips: Keep oil at 175-180 C so they stay crisp, not greasy. Proof until puffy; a poke should spring back slowly. Do not over-fry; glaze while warm to stay soft.",
];

const text = lines.join("\n").trim();

if (text.length < 1 || text.length > 1000) {
  throw new Error(`entry length ${text.length} out of range 1-1000`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");
chmodSync("/output/entry.txt", 0o644);
chmodSync("/output", 0o755);
console.log(`chars: ${text.length}`);
