// Black Friday Deal Finder — hand-in program (Node 22, standard library only).
//
// What it does: takes this repository's app/ (the static deal-finder site) and
// screenshots/ (real browser renders of it) and lays them out under /output, then
// writes /output/dossier.json with the vendored make.fun library so the judge can
// read the entry. vendor/makefun-frontend.ts is used exactly as shipped in the kit
// — the scorer requires dossier.json to be byte for byte what that library writes.
//
// The output directory itself is never removed: in the grader /output is a volume
// mount, and removing a mount point fails. We only ensure the directory exists and
// copy into it.
//
// Run it locally with:
//   MAKEFUN_OUTPUT_DIR=/tmp/bf-out node main.ts
// Run it twice and the two dossier.json files must be byte-identical.

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const repoRoot = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Ensure the output directory exists. Never delete it: in the grader it is a
// mounted volume, and deleting a mount point throws EBUSY and fails the run.
mkdirSync(outputDir, { recursive: true });

const appSource = join(repoRoot, 'app');
const appTarget = join(outputDir, 'app');
cpSync(appSource, appTarget, { recursive: true });

const shotsSource = join(repoRoot, 'screenshots');
const shotsTarget = join(outputDir, 'screenshots');
mkdirSync(shotsTarget, { recursive: true });
if (existsSync(shotsSource)) cpSync(shotsSource, shotsTarget, { recursive: true });

// Caps from the competition's own gate: at most 4 screenshots, each at most
// 256 KiB; app/ at most 993 files and directories and 16 MiB in all. The text
// budget (163840 bytes) is the only one that shapes dossier bytes; the rest
// refuse an entry the scorer would refuse.
const dossier = buildDossier(outputDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(join(outputDir, 'dossier.json'), dossier);
console.log(`wrote ${join(outputDir, 'dossier.json')} (${dossier.length} bytes)`);
