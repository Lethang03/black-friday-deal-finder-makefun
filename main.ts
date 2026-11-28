// Price Lantern v2 — Black Friday Deal Finder, a make.fun bounty entry.
//
// What this version is: the v1 board (44 deals checked on Black Friday
// itself, 27 November 2026) plus 29 more deals found and price-checked on
// the morning of 28 November, three new categories (Monitors, PC Parts,
// Tools), and two features v1 lacked — a verdict filter that shows only
// the NEW LOW deals (or only strong-or-better ones), and a same-product
// price comparison: every deal that was checked at more than one store
// carries an `alsoAt` list, shown as a one-line note on its card and as a
// full comparison table on its deal page, cheapest store marked. Four
// store links are now direct product pages (the Sony XM5 at Best Buy, the
// Samsung 9100 PRO SSD at Amazon, the iPhone Air and the KitchenAid mixer
// at Best Buy) instead of store search links. One v1 price moved on
// re-check: the Ring Battery Doorbell 2K fell from $40 to $38.99.
//
// The site itself is this directory's app/ folder: plain static files
// (HTML, CSS, ES modules, the deals as data in data.js) that a browser
// opens with no build step and no network request. Every deal names its
// store, a link to the product at that store, the sale and usual prices
// in US dollars, when the price was checked, where the price was read,
// and an honest verdict (new low / strong deal / routine sale) with one
// line of evidence. 73 deals, 22 new lows, 15 categories, 9 stores,
// $17,822 of total savings.
//
// This program hands the site in. It copies app/ and screenshots/ from
// beside this file into /output (or MAKEFUN_OUTPUT_DIR outside the
// grader) and writes /output/dossier.json with the vendored make.fun
// library — the summary the judge reads: the screenshots, the first
// load's files and bytes, and the source. vendor/makefun-frontend.ts is
// the kit's copy, unchanged: the scorer rebuilds the dossier with its
// own copy and compares the two byte for byte, so the vendor file must
// not be edited.
//
// Deterministic by construction: the copy is a plain file copy and the
// dossier is a pure function of the copied files, so running this
// program twice produces byte-identical output. Run it with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Serve the site locally with `node serve.ts`, then open
// http://localhost:8080 — try #/?v=new-low for the new-lows view, and
// #/deal/dualsense-white for a deal page with a price comparison table.

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const here = fileURLToPath(new URL(".", import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The four screenshots this entry hands in, in order — the first by name
// is the cover. 1-deals is the full board (73 deals, 22 new lows, 30 new
// today), 2-deal is a deal page with its price comparison table (the
// KitchenAid mixer, checked 28 Nov, also at Target and KitchenAid),
// 3-newlow is the board filtered to NEW LOW deals only, 4-phone is the
// board at a phone's size. Each must exist before the dossier is built,
// or the program refuses to run rather than handing in a half-finished
// entry.
const SITE_NAME = "Price Lantern";
const SHOT_NAMES = ["1-deals.jpg", "2-deal.jpg", "3-newlow.jpg", "4-phone.jpg"];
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
