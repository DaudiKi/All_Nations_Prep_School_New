/** Original CDN, still used for the handful of assets not bundled locally. */
export const FRAMER = "https://framerusercontent.com/images";

/**
 * The artwork that ships with the project, served from `public/img`.
 *
 * Framer serves a file as `<id>.<ext>` but sometimes stores a re-encode as
 * `<id>-<hash>.<ext>`, so the manifest is keyed by the id and `img()` looks up
 * by id. Matching on the full file name used to miss every hashed copy and
 * send those images back to the CDN.
 *
 * Eleven of these were rebuilt from screenshots, because the CDN they live on
 * is unreachable from the build container: the girl, the cloud and the sun in
 * the call-to-action card (PzxjtzFX, rTmLCEcl, 0mOuRBxs), and the three pieces
 * of the "Welcome" stats section: the blob panel behind the cards (icqx0grm,
 * recovered as a silhouette and recoloured Blue Sky 20%), the confetti
 * squiggle (aZmSKaTD) and the school-bag mascot (qBmY3JaY), both redrawn as
 * SVG. The home page's other decorations were rebuilt the same way: the
 * butterfly (V8Ciw8C0), the orange sticks (5YYFGfzR), the books (TiniVwaP) and
 * the bee (x3JkEkyY) as SVG, and the swirl (66SBbfhk) as a recovered
 * silhouette recoloured Blue Sky 60%. The gallery's rainbow (9KYjpL0w) and
 * books (k4GGERNA), the magnifying glass on every page hero (xarCGu0S) and the
 * pencil and pen on the contact panel (4XUVsQ3V) are SVG redraws too, and the
 * About hero's butterfly (qokiwbPG) reuses the butterfly above. They carry the
 * original file names, so dropping the real exports in over them needs no
 * code change.
 *
 * Entries that point into `photos/` are the school's own photographs. Each was
 * composed into the template's old artwork (same silhouette, same frame) by
 * scripts/compose-photos.mjs from the choices in scripts/photo-map.json, so a
 * different picture for any slot is a one-line change there and a re-run.
 */
const LOCAL_IMAGES: Record<string, string> = {
  "0NztCBS3yHRaYQYN1kDwEXYNfTs": "0NztCBS3yHRaYQYN1kDwEXYNfTs.jpg",
  "0XQujzFPB2tby8CldEX5ITajPA": "0XQujzFPB2tby8CldEX5ITajPA.jpg",
  "0mOuRBxsXQ3DUi47WJAsPsvML4": "0mOuRBxsXQ3DUi47WJAsPsvML4.png",
  "2umzIm7iC3ZMnj8RHELhJSGpad0": "2umzIm7iC3ZMnj8RHELhJSGpad0.jpg",
  "309UjyYI3umaDK4LYUkawD8KZ1I": "photos/gallery-f.webp",
  "3sNZEXpw37aMPQpGsC5MY6GDplU": "3sNZEXpw37aMPQpGsC5MY6GDplU.png",
  "4LBkfXTwLTZlJJkiPKZ6sG6LS4": "4LBkfXTwLTZlJJkiPKZ6sG6LS4.png",
  "4XOtiKI6iCscNEmb0mGy9XI04A": "photos/about-kindergarten.webp",
  "4XUVsQ3V5ZEJcwfUiGqFHS2fpdE": "4XUVsQ3V5ZEJcwfUiGqFHS2fpdE.svg",
  "5Kg7FgcNN05PNOr6x9hRAfgTeKM": "photos/gallery-h.webp",
  "5VGBx6yTjHgUVu1aVYI4E4mY": "5VGBx6yTjHgUVu1aVYI4E4mY-f83ea15f754c78.png",
  "5YYFGfzRc2yeu7uuMw0Xyodz2Xg": "5YYFGfzRc2yeu7uuMw0Xyodz2Xg.svg",
  "5wW5dGHvVnG9DrWJs9Ex7p0FsQ": "5wW5dGHvVnG9DrWJs9Ex7p0FsQ.svg",
  "5xiclRFD2LSkkWhyHqyVdVbw8": "5xiclRFD2LSkkWhyHqyVdVbw8.svg",
  "66SBbfhkjy7ZkfTmknxtUP9Bck": "66SBbfhkjy7ZkfTmknxtUP9Bck.png",
  "6D6m8atVpiIPYwYa4NrwjxE0": "photos/activity-health.webp",
  "6fwXWOGRpkOziZLVEDqVWeagf1c": "6fwXWOGRpkOziZLVEDqVWeagf1c.svg",
  "7tRCalcnFTIO3HM3ceeJ05HeLZU": "photos/blog-extra-1.webp",
  "8UaQWRFgO5WyJY2n2ckllqYWu9s": "photos/activity-numbers.webp",
  "9EUgn8maGWMX5Y6zXxg6xvI": "9EUgn8maGWMX5Y6zXxg6xvI.jpg",
  "9GF0Y7zzNo3bcLjbpeY9YnNnOE": "9GF0Y7zzNo3bcLjbpeY9YnNnOE.png",
  "9HX1CNsxDla7wAvIpFX7MgAC74": "photos/benefit-holistic.webp",
  "9KYjpL0wO9cErwnjBcllZd3sEnk": "9KYjpL0wO9cErwnjBcllZd3sEnk.svg",
  "AgadltgZTI3Y65hDroldEw7rMM": "photos/benefit-excellence.webp",
  "B0kvQQIlK5XgY1Uw9rt6dIclw": "B0kvQQIlK5XgY1Uw9rt6dIclw.png",
  "CNVuhatHFZmXSdbsObzJpbrPC8": "CNVuhatHFZmXSdbsObzJpbrPC8.jpg",
  "CvDzuxWtH6tnYbXnnGRctJK3h4": "CvDzuxWtH6tnYbXnnGRctJK3h4.png",
  "DlEkyYrDcKG8y9LL9WweeXb0Ho": "photos/gallery-a.webp",
  "FCaEORe4cnpLOpjQuQiQb3L4eAE": "photos/gallery-e.webp",
  "FbDoJc4FMtXm9TXdEB1LFcAo": "photos/gallery-d.webp",
  "GUResqjjdtkvv7i4FIDMNI3Yy1Y": "GUResqjjdtkvv7i4FIDMNI3Yy1Y.jpg",
  "HIBvYeGCr8v7EAaGqI8by3rcbY": "HIBvYeGCr8v7EAaGqI8by3rcbY-f8f23c448a65f8.png",
  "HUWblIbnBeTTBS3qkgYdUXpZxQ": "photos/stats-right.webp",
  "MxmZhGb3UwlXsMiEQoXteyG8xnU": "photos/activity-reading.webp",
  "NIt6BYclxnJLwr2RFcpB3GykZ0": "NIt6BYclxnJLwr2RFcpB3GykZ0.svg",
  "NwQhc3b6bpClX9YaRfHjBfCk": "NwQhc3b6bpClX9YaRfHjBfCk.jpg",
  "PlNSKzCfy9XOYinuNkWC6RRif0": "PlNSKzCfy9XOYinuNkWC6RRif0.jpg",
  "PzxjtzFXPwAoVTJi8QORcFDRw": "photos/cta-photo.webp",
  "R1k7Vfbt9pB7oES03zFmWRM9tmQ": "R1k7Vfbt9pB7oES03zFmWRM9tmQ.svg",
  "R6pqd1vNQ9qFbVd05JGeWAyNJjE": "photos/about-daycare.webp",
  "R8H3hunZXURUULL7Uq8HUzi50M": "photos/blog-extra-2.webp",
  "S8wYOGhuYRrviKkszrpsZMw5Jo": "S8wYOGhuYRrviKkszrpsZMw5Jo.png",
  "SvKZYU9yCLrZCjmce92oTEFhM": "photos/program-side-tall.webp",
  "SxXeSWAQZZK1wRlyzuHtRFBg3mE": "SxXeSWAQZZK1wRlyzuHtRFBg3mE.png",
  "TEMJqBXvQURQss9hYHtfakuYls": "photos/blog-reports.webp",
  "TiniVwaPaojpxp4972rfpZ3qQ": "TiniVwaPaojpxp4972rfpZ3qQ.svg",
  "U3wZ420cAggF0drigwF9xnLfdY": "U3wZ420cAggF0drigwF9xnLfdY.jpg",
  "UDdfush8xUxfsjTrukqKN5gVKU": "photos/about-story.webp",
  "UfE5kMk7yunMK7vA3kqT3Rua7hI": "photos/stats-left.webp",
  "UfpEA4VmLBwn4cI8Qqx9oXGSNA": "photos/activity-outdoor.webp",
  "V8Ciw8C0BcGO2x1YoGeJ1H27TP8": "V8Ciw8C0BcGO2x1YoGeJ1H27TP8.svg",
  "W8hVfmKKhduFSeAGFhdKsEMhBo": "photos/program-facts.webp",
  "WAJCT2jSflfLDgPpW2aMQNOYQQc": "WAJCT2jSflfLDgPpW2aMQNOYQQc.jpg",
  "Wmr16h3rPWHdQ7Fcwa3iDJ5WK4": "Wmr16h3rPWHdQ7Fcwa3iDJ5WK4.png",
  "WpwksoG0YPJ6F4OxoM9lFtCaY": "photos/activity-worship.webp",
  "XFXk5XyRvhv4OadQ82ZWLIyzMY": "XFXk5XyRvhv4OadQ82ZWLIyzMY.jpg",
  "XtK0BuwCzxgHLOlyTiMRN2LQYw": "photos/staff-1.webp",
  "Yssvp3Qz4jLUicHbpAyPPWK6HiQ": "photos/program-side-wide.webp",
  "ZaLMDgN6k7kTVB54H7bLOLF0": "ZaLMDgN6k7kTVB54H7bLOLF0.png",
  "aZmSKaTDGnzLSsetY2OVijtMH8": "aZmSKaTDGnzLSsetY2OVijtMH8.svg",
  "cgUxHqnzsynfrQPy45i53uF2mrc": "cgUxHqnzsynfrQPy45i53uF2mrc.jpg",
  "deco": "deco-scribble.svg",
  "dz6Ml4S5L8BHYhKzmPHcFBp0": "photos/hero-wave.webp",
  "fSFfemaYzfOCuJCFaAXlmrf8SA": "fSFfemaYzfOCuJCFaAXlmrf8SA-e5646b4209de18.png",
  "fdUAFUjMe9vxQFESqjo7PZ7ts": "photos/blog-term-dates.webp",
  "h6mmvtSlJFwqYKRtfyLf1mn24": "h6mmvtSlJFwqYKRtfyLf1mn24.png",
  "iX0LKql23jFrB8vPcaEh5Zs": "iX0LKql23jFrB8vPcaEh5Zs.png",
  "icqx0grmVS5Hdk8dRnZk77ZrBI": "icqx0grmVS5Hdk8dRnZk77ZrBI.png",
  "jM45UqCvBeTrIJjniHvp5dqk40": "jM45UqCvBeTrIJjniHvp5dqk40.jpg",
  "k1aIviXPJTFgIol5ErwJHE2OSfs": "k1aIviXPJTFgIol5ErwJHE2OSfs.png",
  "k4GGERNAG2qcCd7YuOblUKmh49c": "k4GGERNAG2qcCd7YuOblUKmh49c.svg",
  "kHBKxaPgVyX9DYLeOOzwar6kgY": "kHBKxaPgVyX9DYLeOOzwar6kgY.jpg",
  "mFvxVablMe0lhKOkfrk83uBBodI": "photos/gallery-b.webp",
  "nbtUr5ftMaQkhNIhh10G8zIoN8": "photos/home-hero.webp",
  "njN9iFmR8sA4mEWH8y4g56xfhoQ": "njN9iFmR8sA4mEWH8y4g56xfhoQ.png",
  "nsfIMOEqPvwiITHB8f52uEgS1w": "nsfIMOEqPvwiITHB8f52uEgS1w.png",
  "o4kV0rjz8VUatJ3y2WKpE0oIQc": "photos/service-primary.webp",
  "oBaPb5l6gtn1y98zRh05fzFXUCI": "photos/blog-trip.webp",
  "oMW8x2Vgc3BmCK3Eb2Cr86CZVk": "photos/service-daycare.webp",
  "oPozb5aoHU6k9MWji5RaofJj17M": "photos/gallery-g.webp",
  "pM0U0n1cu1HatPVcykYuqwx8gk": "photos/blog-admissions.webp",
  "qBmY3JaYy9zp7z4moB38kL0hGo": "qBmY3JaYy9zp7z4moB38kL0hGo.svg",
  "qokiwbPGcxB1StRVyzlM78958g": "V8Ciw8C0BcGO2x1YoGeJ1H27TP8.svg",
  "rTmLCEcl14z55LSISRGyNm8aoIg": "rTmLCEcl14z55LSISRGyNm8aoIg.png",
  "sDvqSMwvt06yyfdwC7d73bZigA": "photos/gallery-c.webp",
  "spzCXEzQBQECFcSHhRdDfhzaFY": "spzCXEzQBQECFcSHhRdDfhzaFY.svg",
  "tSBtQAWHd7mOC5yo9JlRPJhkxQ": "photos/blog-parents.webp",
  "tYgOKDTvIGXmZHO9cF3rQs5azI": "photos/blog-end-of-term.webp",
  "tmObnur9PDV6s8oDxeisNtwuVI": "photos/service-kindergarten.webp",
  "u5TTfeOO4XtRxAajUQlH2ApjI": "photos/about-primary.webp",
  "v6k3cUT7PlzVaNj8E8P04cclqn4": "photos/activity-music.webp",
  "voodniBjfKRIHq9H7TEgxNwoZ7M": "photos/blog-uniform.webp",
  "w7XnwO5gj3TTVffhkPzCJGT5OM": "w7XnwO5gj3TTVffhkPzCJGT5OM.png",
  "x3JkEkyYHvtICH3RtnrkKM9fj0g": "x3JkEkyYHvtICH3RtnrkKM9fj0g.svg",
  "xarCGu0Sc24tclIratOx58Dw": "xarCGu0Sc24tclIratOx58Dw.svg",
  "yvQN7Oiy0fncaHaiHapOtzqbZs": "photos/contact-form.webp",
  "zJw4bot23FjzxfmsFS0QymU9dnA": "zJw4bot23FjzxfmsFS0QymU9dnA.svg",
  "zOsYOt7juOctuLGwYzFJAXl2xcQ": "zOsYOt7juOctuLGwYzFJAXl2xcQ.jpg",
};

/** Resolve an image file name to a local path, or to the CDN if we lack it. */
export const img = (file: string) => {
  const local = LOCAL_IMAGES[file.split(".")[0].split("-")[0]];
  return local ? `/img/${local}` : `${FRAMER}/${file}`;
};

export const site = {
  name: "All Nations Prep School",
  /* The live address. Link previews, the sitemap and share links build on it. */
  url: "https://allnationsprepschool.com",
  shortName: "All Nations",

  /* Quoted exactly from the brand book — do not paraphrase. */
  motto: "Train up a child in the way to go",
  vision:
    "We exist to provide holistic education to children of diverse backgrounds in a safe, rich and God-fearing environment.",
  mission:
    "To be the school that provides holistic education to children of diverse backgrounds.",
  values: [
    "Christian character",
    "Innovativeness",
    "Accountability",
    "Teamwork",
    "Excellence",
  ],
  sections: ["Daycare", "Kindergarten", "Primary"],

  tagline:
    "We exist to provide holistic education to children of diverse backgrounds in a safe, rich and God-fearing environment.",
  announcement: "Train up a child in the way to go",

  /* Contact block, as supplied by the school. */
  phone: "+256 779 537 303",
  phones: ["+256 779 537 303"],
  email: "allnationsprep@gmail.com",
  address: "Kira, Kasangati Road, Kampala, Uganda",
  /* The school's own Google Maps listing ("All Nations Preparatory School"),
     shared from Maps by the school. Every "open in Maps" link uses it. */
  mapUrl: "https://maps.app.goo.gl/jtxApHsr6i3fjyqM7",
  /* The map on the contact page: the same listing, found by its name, and
     centred on it (a fixed centre point left the pin off to one side). */
  mapEmbedUrl:
    "https://maps.google.com/maps?q=All%20Nations%20Preparatory%20School%2C%20Kasangati%20-%20Kira%20Rd%2C%20Kira&z=16&output=embed",
  copyright: "© 2026 All Nations Prep School. All Rights Reserved.",

  logoMark: "/brand/logo-mark-inky-banana.svg",
  logoWord: "/brand/school-name-inky.svg",
  logoMarkLight: "/brand/logo-mark-white-banana.svg",
  logoWordLight: "/brand/school-name-white.svg",
};

/** The logo story, for the About page. Quoted from the brand book. */
export const logoStory = [
  "The A and N interlock as a puzzle — solutions, innovation and creative thinking.",
  "Two differently shaped children share hands — diversity and teamwork.",
  "The raised hands are worship to God.",
  "The smile is welcome, care and safety.",
  "The rounded type is soft and nurturing.",
];

export const nav = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Sections", href: "/programs" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

export const footerMenus = [
  {
    title: "School",
    links: [
      { label: "About us", href: "/about" },
      { label: "Our sections", href: "/programs" },
      { label: "Gallery", href: "/gallery" },
      { label: "News & circulars", href: "/blog" },
    ],
  },
  {
    title: "Sections",
    links: [
      { label: "Daycare", href: "/programs/daycare" },
      { label: "Kindergarten", href: "/programs/kindergarten" },
      { label: "Primary", href: "/programs/primary" },
      { label: "Contact us", href: "/contact" },
    ],
  },
  {
    title: "More",
    links: [
      { label: "Our staff", href: "/teacher" },
      { label: "Privacy policy", href: "/legal/privacy-policy" },
    ],
  },
];

/* The school has not supplied social-media accounts yet. These stay as
   clearly marked placeholders until it does — see Website.md §5. */
export const socials = [
  { label: "Facebook", href: "#", icon: "facebook" as const, placeholder: true },
  { label: "LinkedIn", href: "#", icon: "linkedin" as const, placeholder: true },
  { label: "Instagram", href: "#", icon: "instagram" as const, placeholder: true },
  { label: "Telegram", href: "#", icon: "telegram" as const, placeholder: true },
];

/** The scrolling wave strips that separate the sections. */
export const waves = {
  cloud: { src: img("iX0LKql23jFrB8vPcaEh5Zs.png"), ratio: 9.411764705882353 },
  /* The same cloud with a near-white base, for the places where it meets a white
     section. The cream-based one above blends into the cream sections; this one
     blends into white. Both use the same sky-blue back. */
  cloudWhite: { src: "/img/cloud-sky-white.png", ratio: 9.411764705882353 },
};
