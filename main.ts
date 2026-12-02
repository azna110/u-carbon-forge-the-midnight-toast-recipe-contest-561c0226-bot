import { mkdirSync, writeFileSync } from "node:fs";

const recipe = `Midnight Honey-Chilli Butter Toast

Toast 1 thick slice of sourdough until deeply golden and crisp at the edges. While it is still hot, spread 1 tablespoon salted butter over the top and let it melt into every crumb. Drizzle 1 teaspoon honey in slow golden ribbons, then scatter a pinch of chilli flakes and a pinch of flaky sea salt. Sweet, salty, gently fiery — crackling, buttery, gone in four bites. No pan, no fuss, just midnight magic.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");
