// Hearth & Ledger — hand-in program (Node 22, standard library only).
//
// The entry is a plain static site: the files under app/ open in any browser
// with no build step and no network at run time. This program hands it in: it
// copies app/ and screenshots/ from beside this file into the grader's
// output directory and writes /output/dossier.json, the summary the judge
// reads (the screenshots, the first load's files and bytes, and the source),
// using the vendored make.fun library. vendor/makefun-frontend.ts stays
// exactly as the kit ships it: the scorer rebuilds the dossier with its own
// copy and compares the two byte for byte.
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const repoRoot = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The grader mounts the output directory writable and the repo read-only, so
// make the directory first and fill it. Never remove it: deleting it fails
// under the read-only mount the grader uses.
mkdirSync(outputDir, { recursive: true });

// Fail fast with a plain error if the site itself is missing, rather than
// handing in an empty output directory.
if (!existsSync(join(repoRoot, 'app', 'index.html'))) {
  throw new Error('main.ts: app/index.html is missing — nothing to hand in');
}

// Copy the whole site, then the screenshots beside it.
cpSync(join(repoRoot, 'app'), join(outputDir, 'app'), { recursive: true });
mkdirSync(join(outputDir, 'screenshots'), { recursive: true });
if (existsSync(join(repoRoot, 'screenshots'))) {
  cpSync(join(repoRoot, 'screenshots'), join(outputDir, 'screenshots'), { recursive: true });
}

// The scorer's own caps: only text_max_bytes shapes the bytes; the others
// refuse an entry the scorer would refuse (more than 4 screenshots or one
// over 256 KiB; more than 993 files and directories in app/ or 16 MiB of
// app files, counted beside /output's own 1000-entry cap).
const dossier = buildDossier(outputDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(join(outputDir, 'dossier.json'), dossier);

// One line on stdout, so a run's result is visible without opening the file.
console.log(
  `Hearth & Ledger handed in: ${outputDir} holds app/, screenshots/ and dossier.json (${Buffer.byteLength(dossier, 'utf8')} bytes).`,
);
