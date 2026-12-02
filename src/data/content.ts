import { img } from "./site";

/* -------------------------------------------------------------------------- */
/*  Staff                                                                     */
/*                                                                            */
/*  PLACEHOLDERS. Staff names and roles are not in the brand package and must */
/*  come from the school (Website.md §5). The photographs already in place    */
/*  are the template's and will be replaced with the school's own.            */
/* -------------------------------------------------------------------------- */

export type Teacher = { name: string; role: string; photo: string };

const STAFF_PHOTOS = [
  img("XtK0BuwCzxgHLOlyTiMRN2LQYw.jpg"),
  img("cgUxHqnzsynfrQPy45i53uF2mrc.jpg"),
  img("CNVuhatHFZmXSdbsObzJpbrPC8.jpg"),
  img("kHBKxaPgVyX9DYLeOOzwar6kgY.jpg"),
  img("XFXk5XyRvhv4OadQ82ZWLIyzMY.jpg"),
  img("0XQujzFPB2tby8CldEX5ITajPA.jpg"),
  img("WAJCT2jSflfLDgPpW2aMQNOYQQc.jpg"),
  img("U3wZ420cAggF0drigwF9xnLfdY.jpg"),
  img("9EUgn8maGWMX5Y6zXxg6xvI.jpg"),
];

export const teachers: Teacher[] = STAFF_PHOTOS.map((photo, i) => ({
  name: `Staff name ${i + 1}`,
  role: "Name and role to be supplied",
  photo,
}));

/** The three shown in the homepage / about carousel. */
export const featuredTeachers: Teacher[] = [
  teachers[0],
  { ...teachers[1], photo: img("GUResqjjdtkvv7i4FIDMNI3Yy1Y.jpg") },
  teachers[2],
];

/* -------------------------------------------------------------------------- */
/*  Testimonials                                                              */
/*                                                                            */
/*  PLACEHOLDERS. Real testimonials must come from the school, with the       */
/*  families' consent (Website.md §5). Nothing here is a real quotation.      */
/* -------------------------------------------------------------------------- */

export type Testimonial = { quote: string; name: string; avatar: string };

const TESTIMONIAL_AVATARS = [
  img("NwQhc3b6bpClX9YaRfHjBfCk.jpg"),
  img("0NztCBS3yHRaYQYN1kDwEXYNfTs.jpg"),
  img("zOsYOt7juOctuLGwYzFJAXl2xcQ.jpg"),
  img("jM45UqCvBeTrIJjniHvp5dqk40.jpg"),
  img("PlNSKzCfy9XOYinuNkWC6RRif0.jpg"),
  img("2umzIm7iC3ZMnj8RHELhJSGpad0.jpg"),
];

export const testimonials: Testimonial[] = TESTIMONIAL_AVATARS.map((avatar, i) => ({
  quote: `“Parent testimonial ${i + 1} — to be supplied by the school, with the family’s consent.”`,
  name: "Parent name",
  avatar,
}));

/* -------------------------------------------------------------------------- */
/*  What fills a day — DRAFT copy for the school to approve.                  */
/*  Drawn from the brand package: the kindergarten assessment areas           */
/*  (Classroom Progress, Social Interaction, The Environment, Health &        */
/*  Hygiene) and the primary report subjects.                                 */
/* -------------------------------------------------------------------------- */

/** `tall` picks the 0.955 crop; the rest use the wider 1.108, which is what
 *  staggers the two columns against each other. */
export const activities = [
  { title: "Worship & Prayer", image: img("WpwksoG0YPJ6F4OxoM9lFtCaY.png"), tall: false },
  { title: "Music & Movement", image: img("v6k3cUT7PlzVaNj8E8P04cclqn4.png"), tall: true },
  { title: "Reading & Literacy", image: img("MxmZhGb3UwlXsMiEQoXteyG8xnU.png"), tall: true },
  { title: "Outdoor Play", image: img("UfpEA4VmLBwn4cI8Qqx9oXGSNA.png"), tall: false },
  { title: "Health & Hygiene", image: img("6D6m8atVpiIPYwYa4NrwjxE0.png"), tall: false },
  { title: "Numbers & Shapes", image: img("8UaQWRFgO5WyJY2n2ckllqYWu9s.png"), tall: true },
];

/* -------------------------------------------------------------------------- */
/*  Gallery                                                                   */
/* -------------------------------------------------------------------------- */

export const gallery = {
  logoLeft: img("9KYjpL0wO9cErwnjBcllZd3sEnk.svg"),
  logoRight: img("k4GGERNAG2qcCd7YuOblUKmh49c.svg"),
  title: "Life at All Nations",
  images: [
    img("DlEkyYrDcKG8y9LL9WweeXb0Ho.png"),
    img("mFvxVablMe0lhKOkfrk83uBBodI.png"),
    img("sDvqSMwvt06yyfdwC7d73bZigA.png"),
    img("FbDoJc4FMtXm9TXdEB1LFcAo.png"),
    img("FCaEORe4cnpLOpjQuQiQb3L4eAE.png"),
    img("309UjyYI3umaDK4LYUkawD8KZ1I.png"),
    img("oPozb5aoHU6k9MWji5RaofJj17M.png"),
    img("5Kg7FgcNN05PNOr6x9hRAfgTeKM.png"),
  ],
};

/* -------------------------------------------------------------------------- */
/*  The three sections of the school (About page stack)                       */
/* -------------------------------------------------------------------------- */

export const sectionCards = [
  {
    title: "Daycare",
    body: "Our youngest children, cared for and kept safe while they settle into the rhythm of school.",
    image: img("R6pqd1vNQ9qFbVd05JGeWAyNJjE.png"),
    bg: "var(--yellow-banana-20)",
    accent: "var(--yellow-banana)",
  },
  {
    title: "Kindergarten",
    body: "Early learning through play, song and story — classroom progress, social interaction, the environment, health and hygiene.",
    image: img("4XOtiKI6iCscNEmb0mGy9XI04A.png"),
    bg: "var(--blue-sky-20)",
    accent: "var(--blue-sky)",
  },
  {
    title: "Primary",
    body: "P.1 to P.7: English, Mathematics, Literacy and Religious Education, taught in a God-fearing environment.",
    image: img("u5TTfeOO4XtRxAajUQlH2ApjI.png"),
    bg: "var(--inky-blue-20)",
    accent: "var(--inky-blue)",
  },
];

/** The five values, quoted from the brand book. */
export const valuePills = [
  { label: "Christian character", tone: "brand" as const },
  { label: "Innovativeness", tone: "sky" as const },
  { label: "Accountability", tone: "green" as const },
  { label: "Teamwork", tone: "brand" as const },
  { label: "Excellence", tone: "inky" as const },
];
