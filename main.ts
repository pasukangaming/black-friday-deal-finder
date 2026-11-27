// Deal Scout — entry program for black-friday-deal-finder-01 (Node 22,
// standard library only).
//
// The site lives in app/ beside this file as plain static files: an
// index.html a browser opens, with its deals in their own files and no
// build step. This program hands the entry in: it copies app/ and
// screenshots/ into the output directory and writes /output/dossier.json,
// the summary the judge reads, using the vendored make.fun library.
// vendor/makefun-frontend.ts is the kit's copy, unchanged; the scorer
// rebuilds the dossier with its own copy and compares the two byte for
// byte, so this file must not invent its own dossier format.
//
// Local run (outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output):
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const repoRoot = fileURLToPath(new URL(".", import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const appDir = join(repoRoot, "app");
const shotsDir = join(repoRoot, "screenshots");

mkdirSync(outputDir, { recursive: true });
cpSync(appDir, join(outputDir, "app"), { recursive: true });

mkdirSync(join(outputDir, "screenshots"), { recursive: true });
if (existsSync(shotsDir)) {
  cpSync(shotsDir, join(outputDir, "screenshots"), { recursive: true });
}

// The scorer's own caps (from the kit's reference/gate.json): only
// text_max_bytes shapes the bytes; the other limits refuse an entry the
// scorer would refuse outright — more than 4 screenshots, any screenshot
// over 256 KiB, more than 993 files and directories in app/, or app/
// over 16 MiB in all.
const dossier = buildDossier(outputDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(join(outputDir, "dossier.json"), dossier);
