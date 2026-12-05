# All Nations Prep School

The website for All Nations Prep School — a Daycare, Kindergarten and Primary
school in Kira Town, Kampala. A Next.js (App Router, React 19, TypeScript)
site built on the Bloomy kindergarten layout, carrying the school's own brand,
words and photographs.

```bash
npm install
npm run dev       # http://localhost:3000
npm run build && npm start
```

## Where things live

| Path | What it holds |
| --- | --- |
| `src/app/` | The pages: home, about, programs, teacher (staff), gallery, blog, contact, privacy |
| `src/components/` | Sections, UI pieces and the motion components (`Appear`, `SplitText`, `Drift`, `Ticker`) |
| `src/data/` | The school's text — name, motto, contacts, sections, blog notices, staff. Anything the school has not supplied is marked as a placeholder, never invented |
| `src/styles/globals.css` | The brand design tokens: colours, Arial Rounded MT type, radii, shadows |
| `public/brand/` | Logos and icons |
| `public/img/` | Illustrations and decorations; `public/img/photos/` holds the school's photographs |

## Photographs

The template ships each picture already cut into its shape, with the frame
baked in. `scripts/compose-photos.mjs` keeps that shape and frame and puts the
school's photograph inside, following the choices in `scripts/photo-map.json`.
To use a different photo in a slot, change that slot's `photo` (and `fx`/`fy`,
where its subject sits) and re-run it with `PHOTOS` pointing at the full-size
JPEGs. It needs ImageMagick with WebP and AVIF support.

## Preview build

`npm run preview` exports a self-contained static copy of the site to `out/`
that opens straight from disk. It is for sharing a look at the site, not for
production.

## Deploying

The site is a standard Next.js app: connect the repository to Vercel, build
command `next build`, production branch `main`. Every push to `main` deploys.
