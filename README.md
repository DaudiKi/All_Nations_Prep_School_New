# Bloomy — Kindergarten & Preschool

A Next.js (App Router) rebuild of the Bloomy kindergarten site, reproducing the
original design's text styles, colour styles, components, scroll behaviour and
page transitions in code rather than in a page builder.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build && npm start
```

## Stack

- **Next.js 15** (App Router, React 19, TypeScript)
- **CSS Modules** per component, plus one global sheet for the design tokens
- **Framer Motion** for the appear/scroll/page animations
- **next/font** for Solway and Nunito (self-hosted, no render-blocking request)

Photography and illustrations are referenced straight from their original
`framerusercontent.com` URLs, as requested — nothing is re-hosted.

## Design system

`src/styles/globals.css` holds the whole system.

### Colour styles

| Token | Value | Used for |
| --- | --- | --- |
| `--c-black` | `#000` | headings |
| `--c-grey` | `#3b3b3b` | body copy |
| `--c-white` | `#fff` | page background |
| `--c-cream` | `#fffdf5` | alternating section background |
| `--c-offwhite` | `#f6f7f9` | copy on coloured bars |
| `--c-coral` | `#fe5c45` | primary action |
| `--c-green` | `#158b5b` | announcement bar, progress fill |
| `--c-mint` | `#c5fde6` | card background |
| `--c-peach` | `#ffe5dd` | card background |
| `--c-sand` | `#ffeed0` | card background |
| `--c-amber` | `#fcb736` | accent |
| `--c-lilac` | `#dbc6ff` | card background |
| `--c-purple` | `#ba3bf4` | accent |

### Text styles

Every preset from the original, including its three responsive steps
(≥1200px / 810–1199px / ≤809px):

| Class | Font | Size | Tracking | Leading |
| --- | --- | --- | --- | --- |
| `.t-h1` | Solway 700 | 80 / 64 / 42 | −4px | 115% |
| `.t-h2` | Solway 700 | 56 / 40 / 32 | −2px | 120% |
| `.t-h3` | Solway 700 | 32 / 26 / 20 | −1px | 130% |
| `.t-h4` | Solway 700 | 36 / 30 / 24 | −0.5px | 140% |
| `.t-h5` | Solway 700 | 24 / 22 / 20 | 0 | 140% |
| `.t-body-lg` | Nunito 500 | 20 / 16 | 0 | 170% |
| `.t-body` | Nunito 400 | 18 | 0 | 170% |
| `.t-body-med` | Nunito 500 | 18 | 0 | 170% |
| `.t-small` | Nunito 400 | 16 | −0.3px | 170% |
| `.t-small-med` | Nunito 500 | 16 | −0.03em | 170% |
| `.t-label` | Nunito 700 | 16 | −0.3px | 170% |
| `.t-announce` | Nunito 700 | 18 | 0 | 170% |
| `.t-tiny` | Nunito 500 | 14 / 10 | −0.3px | 170% |

`.t-h2` is centred by default, as in the original. `.ta-start` / `.ta-center`
override it where a particular heading is aligned differently; they are
declared after the type scale so they win without extra specificity tricks.

Layout constants: container `1236px`, page gutter `30px` (`20px` on phones),
section rhythm `120 / 80 / 60px`, breakpoints at `1200px` and `810px`.

### Motion

One signature curve — `cubic-bezier(0.44, 0, 0.56, 1)` — drives everything
(`src/components/motion/easing.ts`).

| Component | Behaviour |
| --- | --- |
| `SplitText` | The headline effect. Each character becomes an inline-block span starting at `opacity: 0.001` and `rotateY(90deg)` — edge-on — then swings flat, 20ms apart, under a `perspective: 1200px` parent. Words stay on `white-space: nowrap` spans so the split never breaks a line. `trigger="load"` for heroes, `trigger="scroll"` for section titles. |
| `Appear` | The reveal used everywhere else: `opacity: 0.001 → 1` plus a translate (`y: 30`, or `y: -30` for the cards that drop in, or `y: 30 + scale: 0.9` for the enrolment card), 0.6s. |
| `RollText` | Button labels. Each letter sits in a 1em window over two stacked copies; alternate letters rest on the opposite copy, so on hover the word rolls with neighbouring letters travelling in opposite directions, 380ms, 18ms apart. |
| `PageTransition` | Route changes cross-fade with a small rise. `AnimatePresence` deliberately keeps its default `initial` — `initial={false}` would also suppress the mount animation of every descendant, which is the headline cascade. |
| `Ticker` | Seamless marquee, horizontal or vertical. Drives the illustrated wave dividers between sections, the dashed rule inside each programme card, and the drifting testimonial columns. |
| `Counter` | Statistics count up over 2s once scrolled into view. |

The header drops in from `-160px` over one second on every page load; the hero
copy follows at 0.6s and the buttons at 0.8s.

### Signature components

- **`StackedPrograms`** — the stacked cards. Each card sits in its own sticky
  wrapper with a larger `top` offset than the one before (180px then +85 on the
  home page, 200px then +50 on the programmes page), so cards pin one after
  another and pile up with a sliver of the card beneath still visible. The last
  card stays in normal flow so the stack releases. Pinning is disabled on
  phones, where the stack would be taller than the screen.
- **`DashedGrid`** — the dashed blueprint grid behind card content. A column of
  rows split into cells, with the rule on interior edges only so the card's
  outer edge stays clean. Used on programme cards (radius 16), facility cards
  (12), progress tracks (12) and form fields (8).
- **`WaveDivider`** — the illustrated strip that scrolls between sections,
  rendered as a seamless horizontal marquee of one wide artwork; some
  instances are flipped so the wave hangs from above.

## Structure

```
src/
  app/                      route segments, one CSS module each
    page.tsx                home
    about/ programs/ gallery/ blog/ contact/ teacher/ legal/ 404/
    programs/[slug]/        six programme detail pages (SSG)
    blog/[slug]/            seven article pages (SSG)
  components/
    chrome/                 Header, Footer, PageTransition
    motion/                 Appear, SplitText, RollText, easing
    sections/               page sections and cards
    ui/                     Button, DashedGrid, Ticker, Accordion, SkillBar, Counter, Icons
  data/                     content: site, programs, blog, content
  styles/globals.css        tokens, type scale, layout helpers
```

## Notes

- **Statistics targets.** The original ships the counters as a client-side
  component, so the server-rendered markup only contains their starting value
  (`1+`, `1k+`). The targets here are set to `15+` years and `2k+` students in
  `AboutStats.tsx`; change them there if the real figures differ.
- **Contact form.** The field set, labels, placeholders and dashed-grid
  treatment match the original. Submission is handled locally with a
  confirmation message — wire `ContactForm.tsx` to a real endpoint when one
  exists.
- **Template chrome omitted.** The original export carries the Framer badge and
  a floating "Grab Bloomy" button linking to the template author's checkout.
  Both are marketplace artefacts rather than parts of the school site, so they
  are not reproduced.
