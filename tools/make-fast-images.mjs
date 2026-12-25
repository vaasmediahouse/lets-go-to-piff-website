/* Makes the small AVIF copies in assets/fast/ from the full photos in assets/.
   Run after changing a photo:  npm install --no-save sharp && node tools/make-fast-images.mjs
   Give names to redo only some:  node tools/make-fast-images.mjs hero jerome */
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const dir = fileURLToPath(new URL('../assets/', import.meta.url));
const PHOTO = 56;      // quality of photos shown at full strength
const FADED = 42;      // quality of the bg-* photos, which show at 20% opacity

const jobs = [
  { name: 'hero', widths: [1280, 1920], quality: PHOTO },
  /* Phones only ever show the middle of the hero, so they get just that part, at full height. */
  { name: 'hero', suffix: 'phone', crop: { left: 550, top: 0, width: 820, height: 1080 }, quality: PHOTO },
  { name: 'poster', widths: [640, 960, 1280], quality: PHOTO },
  ...['synopsis', 'jerome', 'filmmakers', 'families', 'world-classroom', 'world-production', 'approach']
    .map((name) => ({ name, widths: [960, 1440, 1920], quality: PHOTO })),
  ...['emanuel', 'sam', 'jorge'].map((n) => ({ name: `team-${n}`, widths: [480, 960], quality: PHOTO })),
  ...['premise', 'themes', 'stance', 'distribution', 'team', 'contact']
    .map((n) => ({ name: `bg-${n}`, widths: [1920], quality: FADED })),
];

const only = process.argv.slice(2);
for (const { name, widths, suffix, crop, quality } of jobs) {
  if (only.length && !only.includes(name)) continue;
  const save = (img, tag) => img.avif({ quality, effort: 4 }).toFile(`${dir}fast/${name}-${tag}.avif`);
  if (crop) await save(sharp(`${dir}${name}.jpg`).extract(crop), suffix);
  else for (const w of widths) await save(sharp(`${dir}${name}.jpg`).resize({ width: w }), w);
  console.log(name, 'done');
}
