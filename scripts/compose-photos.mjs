/**
 * Puts the school's own photographs into the template's picture slots.
 *
 * Most slots are not plain rectangles: the template ships each photo already
 * cut into a soft blob (or a rounded card) with a coloured frame baked into
 * the artwork. Dropping a bare photo in would lose all of that. So for every
 * slot this script keeps the old artwork's silhouette and frame, and swaps
 * only what is inside the frame:
 *
 *   1. the new photo is scaled to cover the slot and cropped around the
 *      subject (`fx`, `fy` in scripts/photo-map.json);
 *   2. the photo is cut to the old artwork's silhouette;
 *   3. the old frame ring, found as pixels within `band` px of the edge that
 *      are one of the frame's colours, is put back on top.
 *
 * Usage:  PHOTOS=/path/to/full-size-jpegs node scripts/compose-photos.mjs
 *         (files named p01.jpg, p02.jpg ... in the order they were reviewed)
 * Output: public/img/photos/<slug>.webp
 *
 * Needs ImageMagick (`convert`, `identify`) built with WebP and AVIF.
 */
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const IMG = path.join(ROOT, "public/img");
const OUT = path.join(IMG, "photos");
const PHOTOS = process.env.PHOTOS;
const ONLY = process.argv[2]; // optional: compose a single slug
if (!PHOTOS) {
  console.error("Set PHOTOS to the folder holding p01.jpg, p02.jpg, ...");
  process.exit(1);
}

const run = (cmd, args) => execFileSync(cmd, args, { stdio: ["ignore", "pipe", "inherit"] }).toString();
const size = (file) => run("identify", ["-format", "%w %h", `${file}[0]`]).trim().split(" ").map(Number);
/** Lilac fill and its purple dash: the frame on most blobs. */
const DEFAULT_FRAME = ["DBC6FF", "7A35F0"];
const clamp = (v, lo, hi) => Math.min(Math.max(v, lo), hi);

const { slots } = JSON.parse(fs.readFileSync(path.join(ROOT, "scripts/photo-map.json"), "utf8"));
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "compose-"));
fs.mkdirSync(OUT, { recursive: true });

for (const slot of slots) {
  if (ONLY && slot.slug !== ONLY) continue;
  const origFile = slot.orig ? path.join(IMG, slot.orig) : null;
  if (origFile && !fs.existsSync(origFile)) throw new Error(`${slot.slug}: missing artwork ${slot.orig}`);
  const photo = path.join(PHOTOS, `${slot.photo}.jpg`);
  if (!fs.existsSync(photo)) throw new Error(`${slot.slug}: missing photo ${photo}`);

  const [W, H] = origFile ? size(origFile) : slot.size;

  // 1. Cover-fit the photo, keeping the subject in frame.
  const [ow, oh] = run("identify", ["-auto-orient", "-format", "%w %h", `${photo}[0]`]).trim().split(" ").map(Number);
  const s = Math.max(W / ow, H / oh);
  const cw = Math.round(ow * s);
  const ch = Math.round(oh * s);
  const ox = clamp(Math.round(slot.fx * cw - W / 2), 0, cw - W);
  const oy = clamp(Math.round(slot.fy * ch - H / 2), 0, ch - H);
  const fit = path.join(tmp, `${slot.slug}-fit.png`);
  run("convert", [photo, "-auto-orient", "-filter", "Lanczos", "-resize", `${cw}x${ch}!`, "-crop", `${W}x${H}+${ox}+${oy}`, "+repage", fit]);

  const out = path.join(OUT, `${slot.slug}.webp`);
  const webp = ["-define", "webp:alpha-quality=100", "-define", "webp:method=5", "-quality", "84"];

  if (!origFile) {
    run("convert", [fit, ...webp, out]);
  } else if (slot.band === 0) {
    // Frameless: the photo simply takes the old artwork's silhouette.
    const alpha = path.join(tmp, `${slot.slug}-a.png`);
    run("convert", [origFile, "-alpha", "extract", alpha]);
    run("convert", [fit, "-alpha", "off", alpha, "-compose", "CopyOpacity", "-composite", ...webp, out]);
  } else {
    // Framed. The frame is a ring of known colours hugging the silhouette, so
    // it is found by being both near the edge AND one of those colours. That
    // keeps the ring where the artwork has one and lets the photo run to the
    // edge where it does not (the blobs have no frame along their bottom).
    const frame = slot.frame ?? DEFAULT_FRAME;
    const alpha = path.join(tmp, `${slot.slug}-a.png`);
    const near = path.join(tmp, `${slot.slug}-near.png`);
    const match = path.join(tmp, `${slot.slug}-match.png`);
    const ring = path.join(tmp, `${slot.slug}-ring.png`);
    run("convert", [origFile, "-alpha", "extract", alpha]);
    // 1 along the outer `band` px of the silhouette, 0 inside.
    run("convert", [alpha, "-threshold", "50%", "(", "+clone", "-morphology", "Erode", `Disk:${slot.band}`, ")", "-compose", "Difference", "-composite", near]);
    // 1 where a pixel is (nearly) one of the frame colours.
    const masks = frame.map((hex, i) => {
      const [r, g, b] = [0, 2, 4].map((k) => parseInt(hex.slice(k, k + 2), 16) / 255);
      const file = path.join(tmp, `${slot.slug}-c${i}.png`);
      const dist = `sqrt((r-${r})*(r-${r})+(g-${g})*(g-${g})+(b-${b})*(b-${b}))`;
      run("convert", [origFile, "-alpha", "off", "-fx", `min(1,max(0,1-(${dist}-0.07)/0.10))`, "-colorspace", "Gray", file]);
      return file;
    });
    run("convert", [...masks, "-evaluate-sequence", "Max", match]);
    run("convert", [near, match, "-compose", "Multiply", "-composite", "-blur", "0x0.4", ring]);
    // The photo, cut to the whole silhouette; the old ring goes back on top.
    const full = path.join(tmp, `${slot.slug}-full.png`);
    run("convert", [fit, "-alpha", "off", alpha, "-compose", "CopyOpacity", "-composite", full]);
    const oring = path.join(tmp, `${slot.slug}-oring.png`);
    run("convert", [origFile, "-alpha", "off", ring, "-compose", "CopyOpacity", "-composite", oring]);
    run("convert", [full, oring, "-compose", "Over", "-composite", ...webp, out]);
  }
  console.log(`${slot.slug.padEnd(22)} ${W}x${H}  <- ${slot.photo}  (${(fs.statSync(out).size / 1024).toFixed(0)} KB)`);
}
fs.rmSync(tmp, { recursive: true, force: true });
