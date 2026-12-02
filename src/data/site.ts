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
 * Three of these were rebuilt from a screenshot, because the CDN they live on
 * is unreachable from the build container: the girl, the cloud and the sun in
 * the call-to-action card (PzxjtzFX, rTmLCEcl, 0mOuRBxs). They carry the
 * original file names, so dropping the real exports in over them needs no
 * code change.
 */
const LOCAL_IMAGES: Record<string, string> = {
  "0NztCBS3yHRaYQYN1kDwEXYNfTs": "0NztCBS3yHRaYQYN1kDwEXYNfTs.jpg",
  "0XQujzFPB2tby8CldEX5ITajPA": "0XQujzFPB2tby8CldEX5ITajPA.jpg",
  "0mOuRBxsXQ3DUi47WJAsPsvML4": "0mOuRBxsXQ3DUi47WJAsPsvML4.png",
  "2umzIm7iC3ZMnj8RHELhJSGpad0": "2umzIm7iC3ZMnj8RHELhJSGpad0.jpg",
  "309UjyYI3umaDK4LYUkawD8KZ1I": "309UjyYI3umaDK4LYUkawD8KZ1I.png",
  "3sNZEXpw37aMPQpGsC5MY6GDplU": "3sNZEXpw37aMPQpGsC5MY6GDplU.png",
  "4LBkfXTwLTZlJJkiPKZ6sG6LS4": "4LBkfXTwLTZlJJkiPKZ6sG6LS4.png",
  "4XOtiKI6iCscNEmb0mGy9XI04A": "4XOtiKI6iCscNEmb0mGy9XI04A.png",
  "5Kg7FgcNN05PNOr6x9hRAfgTeKM": "5Kg7FgcNN05PNOr6x9hRAfgTeKM.png",
  "5VGBx6yTjHgUVu1aVYI4E4mY": "5VGBx6yTjHgUVu1aVYI4E4mY-f83ea15f754c78.png",
  "5wW5dGHvVnG9DrWJs9Ex7p0FsQ": "5wW5dGHvVnG9DrWJs9Ex7p0FsQ.svg",
  "5xiclRFD2LSkkWhyHqyVdVbw8": "5xiclRFD2LSkkWhyHqyVdVbw8.svg",
  "6D6m8atVpiIPYwYa4NrwjxE0": "6D6m8atVpiIPYwYa4NrwjxE0.png",
  "6fwXWOGRpkOziZLVEDqVWeagf1c": "6fwXWOGRpkOziZLVEDqVWeagf1c.svg",
  "7tRCalcnFTIO3HM3ceeJ05HeLZU": "7tRCalcnFTIO3HM3ceeJ05HeLZU.png",
  "8UaQWRFgO5WyJY2n2ckllqYWu9s": "8UaQWRFgO5WyJY2n2ckllqYWu9s.png",
  "9EUgn8maGWMX5Y6zXxg6xvI": "9EUgn8maGWMX5Y6zXxg6xvI.jpg",
  "9GF0Y7zzNo3bcLjbpeY9YnNnOE": "9GF0Y7zzNo3bcLjbpeY9YnNnOE.png",
  "9HX1CNsxDla7wAvIpFX7MgAC74": "9HX1CNsxDla7wAvIpFX7MgAC74-943be7dc54951.png",
  "AgadltgZTI3Y65hDroldEw7rMM": "AgadltgZTI3Y65hDroldEw7rMM.png",
  "B0kvQQIlK5XgY1Uw9rt6dIclw": "B0kvQQIlK5XgY1Uw9rt6dIclw.png",
  "CNVuhatHFZmXSdbsObzJpbrPC8": "CNVuhatHFZmXSdbsObzJpbrPC8.jpg",
  "CvDzuxWtH6tnYbXnnGRctJK3h4": "CvDzuxWtH6tnYbXnnGRctJK3h4.png",
  "DlEkyYrDcKG8y9LL9WweeXb0Ho": "DlEkyYrDcKG8y9LL9WweeXb0Ho.png",
  "FCaEORe4cnpLOpjQuQiQb3L4eAE": "FCaEORe4cnpLOpjQuQiQb3L4eAE.png",
  "GUResqjjdtkvv7i4FIDMNI3Yy1Y": "GUResqjjdtkvv7i4FIDMNI3Yy1Y.jpg",
  "HIBvYeGCr8v7EAaGqI8by3rcbY": "HIBvYeGCr8v7EAaGqI8by3rcbY-f8f23c448a65f8.png",
  "HUWblIbnBeTTBS3qkgYdUXpZxQ": "HUWblIbnBeTTBS3qkgYdUXpZxQ-1c1552ffcf8b38.png",
  "MxmZhGb3UwlXsMiEQoXteyG8xnU": "MxmZhGb3UwlXsMiEQoXteyG8xnU.png",
  "NIt6BYclxnJLwr2RFcpB3GykZ0": "NIt6BYclxnJLwr2RFcpB3GykZ0.svg",
  "NwQhc3b6bpClX9YaRfHjBfCk": "NwQhc3b6bpClX9YaRfHjBfCk.jpg",
  "PlNSKzCfy9XOYinuNkWC6RRif0": "PlNSKzCfy9XOYinuNkWC6RRif0.jpg",
  "PzxjtzFXPwAoVTJi8QORcFDRw": "PzxjtzFXPwAoVTJi8QORcFDRw.png",
  "R1k7Vfbt9pB7oES03zFmWRM9tmQ": "R1k7Vfbt9pB7oES03zFmWRM9tmQ.svg",
  "R6pqd1vNQ9qFbVd05JGeWAyNJjE": "R6pqd1vNQ9qFbVd05JGeWAyNJjE.png",
  "R8H3hunZXURUULL7Uq8HUzi50M": "R8H3hunZXURUULL7Uq8HUzi50M.png",
  "S8wYOGhuYRrviKkszrpsZMw5Jo": "S8wYOGhuYRrviKkszrpsZMw5Jo.png",
  "SvKZYU9yCLrZCjmce92oTEFhM": "SvKZYU9yCLrZCjmce92oTEFhM.png",
  "SxXeSWAQZZK1wRlyzuHtRFBg3mE": "SxXeSWAQZZK1wRlyzuHtRFBg3mE.png",
  "TEMJqBXvQURQss9hYHtfakuYls": "TEMJqBXvQURQss9hYHtfakuYls.png",
  "U3wZ420cAggF0drigwF9xnLfdY": "U3wZ420cAggF0drigwF9xnLfdY.jpg",
  "UDdfush8xUxfsjTrukqKN5gVKU": "UDdfush8xUxfsjTrukqKN5gVKU.png",
  "UfE5kMk7yunMK7vA3kqT3Rua7hI": "UfE5kMk7yunMK7vA3kqT3Rua7hI-575b10610bf618.png",
  "UfpEA4VmLBwn4cI8Qqx9oXGSNA": "UfpEA4VmLBwn4cI8Qqx9oXGSNA.png",
  "W8hVfmKKhduFSeAGFhdKsEMhBo": "W8hVfmKKhduFSeAGFhdKsEMhBo.png",
  "WAJCT2jSflfLDgPpW2aMQNOYQQc": "WAJCT2jSflfLDgPpW2aMQNOYQQc.jpg",
  "Wmr16h3rPWHdQ7Fcwa3iDJ5WK4": "Wmr16h3rPWHdQ7Fcwa3iDJ5WK4.png",
  "WpwksoG0YPJ6F4OxoM9lFtCaY": "WpwksoG0YPJ6F4OxoM9lFtCaY.png",
  "XFXk5XyRvhv4OadQ82ZWLIyzMY": "XFXk5XyRvhv4OadQ82ZWLIyzMY.jpg",
  "XtK0BuwCzxgHLOlyTiMRN2LQYw": "XtK0BuwCzxgHLOlyTiMRN2LQYw.jpg",
  "Yssvp3Qz4jLUicHbpAyPPWK6HiQ": "Yssvp3Qz4jLUicHbpAyPPWK6HiQ.png",
  "ZaLMDgN6k7kTVB54H7bLOLF0": "ZaLMDgN6k7kTVB54H7bLOLF0.png",
  "cgUxHqnzsynfrQPy45i53uF2mrc": "cgUxHqnzsynfrQPy45i53uF2mrc.jpg",
  "deco": "deco-scribble.svg",
  "dz6Ml4S5L8BHYhKzmPHcFBp0": "dz6Ml4S5L8BHYhKzmPHcFBp0.png",
  "fSFfemaYzfOCuJCFaAXlmrf8SA": "fSFfemaYzfOCuJCFaAXlmrf8SA-e5646b4209de18.png",
  "fdUAFUjMe9vxQFESqjo7PZ7ts": "fdUAFUjMe9vxQFESqjo7PZ7ts.png",
  "h6mmvtSlJFwqYKRtfyLf1mn24": "h6mmvtSlJFwqYKRtfyLf1mn24.png",
  "iX0LKql23jFrB8vPcaEh5Zs": "iX0LKql23jFrB8vPcaEh5Zs.png",
  "jM45UqCvBeTrIJjniHvp5dqk40": "jM45UqCvBeTrIJjniHvp5dqk40.jpg",
  "k1aIviXPJTFgIol5ErwJHE2OSfs": "k1aIviXPJTFgIol5ErwJHE2OSfs.png",
  "kHBKxaPgVyX9DYLeOOzwar6kgY": "kHBKxaPgVyX9DYLeOOzwar6kgY.jpg",
  "mFvxVablMe0lhKOkfrk83uBBodI": "mFvxVablMe0lhKOkfrk83uBBodI.png",
  "nbtUr5ftMaQkhNIhh10G8zIoN8": "nbtUr5ftMaQkhNIhh10G8zIoN8-748474307b2aa8.png",
  "njN9iFmR8sA4mEWH8y4g56xfhoQ": "njN9iFmR8sA4mEWH8y4g56xfhoQ.png",
  "nsfIMOEqPvwiITHB8f52uEgS1w": "nsfIMOEqPvwiITHB8f52uEgS1w.png",
  "o4kV0rjz8VUatJ3y2WKpE0oIQc": "o4kV0rjz8VUatJ3y2WKpE0oIQc.png",
  "oBaPb5l6gtn1y98zRh05fzFXUCI": "oBaPb5l6gtn1y98zRh05fzFXUCI.png",
  "oMW8x2Vgc3BmCK3Eb2Cr86CZVk": "oMW8x2Vgc3BmCK3Eb2Cr86CZVk.png",
  "oPozb5aoHU6k9MWji5RaofJj17M": "oPozb5aoHU6k9MWji5RaofJj17M.png",
  "pM0U0n1cu1HatPVcykYuqwx8gk": "pM0U0n1cu1HatPVcykYuqwx8gk.png",
  "rTmLCEcl14z55LSISRGyNm8aoIg": "rTmLCEcl14z55LSISRGyNm8aoIg.png",
  "sDvqSMwvt06yyfdwC7d73bZigA": "sDvqSMwvt06yyfdwC7d73bZigA.png",
  "spzCXEzQBQECFcSHhRdDfhzaFY": "spzCXEzQBQECFcSHhRdDfhzaFY.svg",
  "tSBtQAWHd7mOC5yo9JlRPJhkxQ": "tSBtQAWHd7mOC5yo9JlRPJhkxQ.png",
  "tYgOKDTvIGXmZHO9cF3rQs5azI": "tYgOKDTvIGXmZHO9cF3rQs5azI.png",
  "tmObnur9PDV6s8oDxeisNtwuVI": "tmObnur9PDV6s8oDxeisNtwuVI.png",
  "u5TTfeOO4XtRxAajUQlH2ApjI": "u5TTfeOO4XtRxAajUQlH2ApjI.png",
  "v6k3cUT7PlzVaNj8E8P04cclqn4": "v6k3cUT7PlzVaNj8E8P04cclqn4.png",
  "voodniBjfKRIHq9H7TEgxNwoZ7M": "voodniBjfKRIHq9H7TEgxNwoZ7M.png",
  "w7XnwO5gj3TTVffhkPzCJGT5OM": "w7XnwO5gj3TTVffhkPzCJGT5OM.png",
  "yvQN7Oiy0fncaHaiHapOtzqbZs": "yvQN7Oiy0fncaHaiHapOtzqbZs.png",
  "zJw4bot23FjzxfmsFS0QymU9dnA": "zJw4bot23FjzxfmsFS0QymU9dnA.svg",
  "zOsYOt7juOctuLGwYzFJAXl2xcQ": "zOsYOt7juOctuLGwYzFJAXl2xcQ.jpg",
};

/** Resolve an image file name to a local path, or to the CDN if we lack it. */
export const img = (file: string) => {
  const local = LOCAL_IMAGES[file.split(".")[0].split("-")[0]];
  return local ? `/img/${local}` : `${FRAMER}/${file}`;
};

export const site = {
  name: "Bloomy",
  tagline: "Where little minds bloom and grow in a safe, joyful, and nurturing environment.",
  announcement: "📚 Admissions Now Open – Limited Seats Available!",
  phone: "+1 (555) 247-8391",
  email: "hello@bloomyedu.com",
  address: "123 Sunshine Street, New York, NY",
  mapUrl:
    "https://www.google.com/maps/search/123+Sunshine+Street,+New+York,+NY/@40.7957336,-74.11513,12z",
  copyright: "© 2026 Bloomy Kindergarten. All Rights Reserved.",
  logoMark: img("spzCXEzQBQECFcSHhRdDfhzaFY.svg"),
  logoWord: img("5wW5dGHvVnG9DrWJs9Ex7p0FsQ.svg"),
  logoMarkLight: img("6fwXWOGRpkOziZLVEDqVWeagf1c.svg"),
  logoWordLight: img("5xiclRFD2LSkkWhyHqyVdVbw8.svg"),
};

export const nav = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Programs", href: "/programs" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

export const footerMenus = [
  {
    title: "Info",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Programs", href: "/programs" },
      { label: "Gallery", href: "/gallery" },
      { label: "Blog", href: "/blog" },
    ],
  },
  {
    title: "Resources",
    links: [
      {
        label: "Blog Details",
        href: "/blog/creative-ways-to-inspire-young-minds-through-play-and-discovery",
      },
      { label: "Program Details", href: "/programs/playgroup" },
      { label: "Contact Us", href: "/contact" },
      { label: "404", href: "/404" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Teacher", href: "/teacher" },
      { label: "Privacy policy", href: "/legal/privacy-policy" },
    ],
  },
];

export const socials = [
  { label: "Facebook", href: "https://www.facebook.com/alevweb/", icon: "facebook" as const },
  { label: "LinkedIn", href: "https://www.linkedin.com/", icon: "linkedin" as const },
  { label: "Instagram", href: "https://www.instagram.com/alevweb1/", icon: "instagram" as const },
  { label: "Telegram", href: "https://web.telegram.org/k/", icon: "telegram" as const },
];

/** The scrolling wave strips that separate the sections. */
export const waves = {
  cloud: { src: img("iX0LKql23jFrB8vPcaEh5Zs.png"), ratio: 9.411764705882353 },
  grass: { src: img("S8wYOGhuYRrviKkszrpsZMw5Jo.png"), ratio: 11.713450292397662 },
  hill: { src: img("HIBvYeGCr8v7EAaGqI8by3rcbY.png"), ratio: 11.7 },
};
