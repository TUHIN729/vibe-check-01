// Vibe Check — u-pucuys-vibe-check-d15fe71b
// Writes one sentence naming the vibe this codebase gives off to /output/entry.txt.
// Deterministic, no network, reads nothing outside the repo.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "My codebase is a utils folder with final.js, final_v2.js and final_REAL.js, and final_REAL is the only one anything actually imports.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
