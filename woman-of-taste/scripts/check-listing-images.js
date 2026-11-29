/**
 * Build-time rule for every data-driven listing: no two listings may share the same image.
 * Stand-in photos count too, so a placeholder has to be chosen deliberately per listing.
 */
import { readFileSync } from "node:fs";

const sources = [
  { kind: "Experience category", file: "src/data/experiences.ts" },
  { kind: "Experience provider", file: "src/data/experienceProviders.ts" },
  { kind: "Food market", file: "src/data/foodMarkets.ts" },
];

const seen = new Map();
let checked = 0;

for (const { kind, file } of sources) {
  const source = readFileSync(new URL(`../${file}`, import.meta.url), "utf8");
  const blocks = source.split(/\n  \{\n/).slice(1);

  for (const block of blocks) {
    const slug = block.match(/^    slug: "([^"]+)"/m)?.[1];
    const image = block.match(/^    image: "([^"]+)"/m)?.[1];
    if (!slug || !image) continue;

    checked += 1;
    const key = image.trim();
    const label = `${kind}: ${slug}`;
    const existing = seen.get(key);
    if (existing) {
      existing.push(label);
    } else {
      seen.set(key, [label]);
    }
  }
}

const duplicates = [...seen.entries()].filter(([, labels]) => labels.length > 1);

if (duplicates.length > 0) {
  console.error("Duplicate listing images found:");
  for (const [image, labels] of duplicates) {
    console.error(`  ${image}\n    ${labels.join("\n    ")}`);
  }
  process.exit(1);
}

console.log(`Checked ${checked} listing images: all unique.`);
