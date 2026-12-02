import { img } from "./site";

/* --------------------------------------------------------------------------
   The school's three sections: Daycare · Kindergarten · Primary.

   PLACEHOLDER COPY — the descriptions and the "ages" line below are drafts for
   the school to approve. Age ranges per section are not in the brand package
   (see Website.md §5), so the cards show "Ages to confirm" until the school
   supplies them.
   -------------------------------------------------------------------------- */

export type Program = {
  slug: string;
  title: string;
  /** Free text so it can read "Ages to confirm" until the school tells us. */
  ages: string;
  excerpt: string;
  image: string;
  /** Card background colour style. */
  bg: string;
  /** Colour of the dashed rule running through the card. */
  accent: string;
};

export const programs: Program[] = [
  {
    slug: "daycare",
    title: "Daycare",
    ages: "Ages to confirm",
    excerpt:
      "A safe, warm and carefully watched start to the day, where our youngest children are cared for, played with and settled into school life.",
    image: img("oMW8x2Vgc3BmCK3Eb2Cr86CZVk.png"),
    bg: "var(--yellow-banana-20)",
    accent: "var(--yellow-banana)",
  },
  {
    slug: "kindergarten",
    title: "Kindergarten",
    ages: "Ages to confirm",
    excerpt:
      "Early learning through play, song and story. We watch each child's classroom progress, social interaction, care of the environment, and health and hygiene.",
    image: img("tmObnur9PDV6s8oDxeisNtwuVI.png"),
    bg: "var(--blue-sky-20)",
    accent: "var(--blue-sky)",
  },
  {
    slug: "primary",
    title: "Primary",
    ages: "P.1 – P.7",
    excerpt:
      "From P.1 to P.7, children build strong foundations in English, Mathematics, Literacy and Religious Education, in a God-fearing and encouraging environment.",
    image: img("o4kV0rjz8VUatJ3y2WKpE0oIQc.png"),
    bg: "var(--inky-blue-20)",
    accent: "var(--inky-blue)",
  },
];

export const getProgram = (slug: string) => programs.find((p) => p.slug === slug);

/** Copy shared by every section page. DRAFT — for the school to approve. */
export const programDetail = {
  heroLogo: img("DWEcQoU7ZlWatrV5Xz5SpuLe43Y.svg"),
  intro: {
    heading: "A Safe, Rich and God-Fearing Place to Grow",
    paragraphs: [
      "All Nations Prep School exists to provide holistic education to children of diverse backgrounds in a safe, rich and God-fearing environment. Every section of the school is built around that one promise.",
      "Children are known by name, cared for by teachers who pray with them, and given room to explore, ask and try. We teach the whole child — mind, body, character and faith.",
    ],
  },
  approach: {
    heading: "How We Teach",
    body: "We take children as they come and teach them as they learn. Lessons move between listening, doing and playing, so that every child finds a way in — and our teachers stay close enough to notice when one needs more time.",
    bullets: [
      "Learning through play and discovery",
      "Small steps, clearly explained",
      "Christian character woven through the day",
      "Teamwork in every classroom",
      "Steady, kind daily routines",
    ],
  },
  educators: {
    heading: "Our Teachers",
    paragraphs: [
      "Our teachers are the heart of the school. They greet each child by name, keep the classroom calm and ordered, and make it safe to get something wrong on the way to getting it right.",
      "We hold ourselves accountable for every child's progress, and we tell parents honestly how their child is doing — at reporting time and whenever you ask.",
    ],
  },
  steps: {
    heading: "Holistic Education, Every Day",
    paragraphs: [
      "A day here is more than lessons. Children sing, pray, play outside, tidy up after themselves and learn how to be good to one another.",
      "We draw children from many backgrounds and treat that as a gift: the classroom is where they learn that difference is normal and welcome.",
    ],
    bullets: [
      "Worship and Christian character",
      "Reading, writing and numbers",
      "Play, music and movement",
      "Health, hygiene and care of the environment",
    ],
    closing:
      "Train up a child in the way to go — our motto, and the measure we hold every day against.",
  },
  sideImages: [img("Yssvp3Qz4jLUicHbpAyPPWK6HiQ.png"), img("SvKZYU9yCLrZCjmce92oTEFhM.png")],
  factsBackground: img("W8hVfmKKhduFSeAGFhdKsEMhBo.png"),
  facts: {
    startDate: { label: "Term Dates", value: "To be confirmed" },
    ages: { label: "Ages" },
    duration: { label: "School Day", value: "To be confirmed" },
    style: { label: "Learning Style", value: "Holistic & Play-Based" },
  },
};
