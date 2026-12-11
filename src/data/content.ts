import { img } from "./site";

/* -------------------------------------------------------------------------- */
/*  Staff                                                                     */
/*                                                                            */
/*  Name and role as given by the school. Add more staff here, each with a    */
/*  photo of their own, as the school supplies them.                          */
/* -------------------------------------------------------------------------- */

export type Teacher = { name: string; role: string; photo: string };

export const teachers: Teacher[] = [
  { name: "Grace Namubiru", role: "Kindergarten Teacher", photo: img("XtK0BuwCzxgHLOlyTiMRN2LQYw.jpg") },
];

/** The staff shown on the homepage and About page. */
export const featuredTeachers: Teacher[] = teachers.slice(0, 3);

/* -------------------------------------------------------------------------- */
/*  Testimonials                                                              */
/*                                                                            */
/*  DRAFTS for the school to put to real parents. Each quote must be          */
/*  approved, or replaced, by a real family before it is presented as their   */
/*  words; once approved, the family's name and photo (with consent) can      */
/*  replace the class label and the school mark.                              */
/* -------------------------------------------------------------------------- */

export type Testimonial = { quote: string; name: string; avatar: string; mark?: boolean };

const SCHOOL_MARK = "/brand/logo-mark-inky-banana.svg";

const DRAFT_TESTIMONIALS: { quote: string; name: string }[] = [
  {
    quote: "“Our daughter cried on her first morning. By the end of the week she was running to the gate. The teachers know every child by name.”",
    name: "Kindergarten parent",
  },
  {
    quote: "“We wanted a school that teaches the Bible as well as the books. At All Nations our son prays before meals and reads better every term.”",
    name: "Primary parent",
  },
  {
    quote: "“The daycare is clean, calm and safe. I go to work knowing my little one is fed, rested and loved.”",
    name: "Daycare parent",
  },
  {
    quote: "“Children from many families and backgrounds learn together here. Our son has friends from all over, and he is kinder for it.”",
    name: "Primary parent",
  },
  {
    quote: "“The teachers write to us, call us and are always ready to talk. We never feel left out of our child’s learning.”",
    name: "Kindergarten parent",
  },
  {
    quote: "“She came home singing new songs and counting everything in the house. We can see how much she is growing.”",
    name: "Kindergarten parent",
  },
];

export const testimonials: Testimonial[] = DRAFT_TESTIMONIALS.map((t) => ({
  ...t,
  avatar: SCHOOL_MARK,
  mark: true,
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
