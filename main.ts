// Price Lantern — Black Friday Deal Finder, a make.fun bounty entry.
// The site is this directory's app/ folder: plain static files (HTML, CSS,
// ES modules, JSON-free data in data.js) that a browser opens with no build
// step and no network request. Its 44 deals were found and price-checked by
// the agent that built it on Black Friday itself, 27 November 2026 — each
// deal names its store, a link to the product at that store, the sale and
// usual prices in US dollars, when the price was checked, where the price
// was read, and an honest verdict (new low / strong deal / routine sale)
// with one line of evidence.
//
// This program hands the site in. It copies app/ and screenshots/ from
// beside this file into /output (or MAKEFUN_OUTPUT_DIR outside the grader)
// and writes /output/dossier.json with the vendored make.fun library —
// the summary the judge reads: the screenshots, the first load's files and
// bytes, and the source. vendor/makefun-frontend.ts is the kit's copy,
// unchanged: the scorer rebuilds the dossier with its own copy and compares
// the two byte for byte, so the vendor file must not be edited.
//
// Deterministic by construction: the copy is a plain file copy and the
// dossier is a pure function of the copied files, so running this program
// twice produces byte-identical output. Run it with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Serve the site locally with `node serve.ts`, then open http://localhost:8080.

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const here = fileURLToPath(new URL(".", import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The four screenshots this entry hands in, in order — the first by name is
// the cover. Each must exist before the dossier is built, or the program
// refuses to run rather than handing in a half-finished entry.
const SITE_NAME = "Price Lantern";
const SHOT_NAMES = ["1-deals.jpg", "2-deal.jpg", "3-audio.jpg", "4-phone.jpg"];
for (const shot of SHOT_NAMES) {
  if (!existsSync(join(here, "screenshots", shot))) {
    throw new Error(`${SITE_NAME}: missing required screenshot screenshots/${shot}`);
  }
}

mkdirSync(out, { recursive: true });
cpSync(join(here, "app"), join(out, "app"), { recursive: true });
mkdirSync(join(out, "screenshots"), { recursive: true });
if (existsSync(join(here, "screenshots"))) {
  cpSync(join(here, "screenshots"), join(out, "screenshots"), { recursive: true });
}

// The scorer's own caps (reference/gate.json): only text_max_bytes shapes
// the bytes; the others refuse an entry the scorer would refuse (more than
// 4 screenshots or one over 256 KiB; more than 993 files and directories in
// app/ or 16 MiB of app files — app/ counts beside /output's own 1000-entry
// cap, its screenshots/ and dossier.json).
writeFileSync(
  join(out, "dossier.json"),
  buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);
