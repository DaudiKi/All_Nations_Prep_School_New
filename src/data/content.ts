import { FRAMER } from "./site";

/* -------------------------------------------------------------------------- */
/*  Team                                                                      */
/* -------------------------------------------------------------------------- */

export type Teacher = { name: string; role: string; photo: string };

export const teachers: Teacher[] = [
  { name: "Emma Johnson", role: "Lead Preschool Teacher", photo: `${FRAMER}/XtK0BuwCzxgHLOlyTiMRN2LQYw.jpg` },
  { name: "Sophia Martinez", role: "Nursery Coordinator", photo: `${FRAMER}/cgUxHqnzsynfrQPy45i53uF2mrc.jpg` },
  { name: "Daniel Lee", role: "Activity & Creative Arts Teacher", photo: `${FRAMER}/CNVuhatHFZmXSdbsObzJpbrPC8.jpg` },
  { name: "Liam Brown", role: "Special Education Teacher", photo: `${FRAMER}/kHBKxaPgVyX9DYLeOOzwar6kgY.jpg` },
  { name: "Olivia Wilson", role: "School Counselor", photo: `${FRAMER}/XFXk5XyRvhv4OadQ82ZWLIyzMY.jpg` },
  { name: "Ava Smith", role: "Kindergarten Teacher", photo: `${FRAMER}/0XQujzFPB2tby8CldEX5ITajPA.jpg` },
  { name: "Isabella Garcia", role: "Reading Specialist", photo: `${FRAMER}/WAJCT2jSflfLDgPpW2aMQNOYQQc.jpg` },
  { name: "Noah Davis", role: "First Grade Teacher", photo: `${FRAMER}/U3wZ420cAggF0drigwF9xnLfdY.jpg` },
  { name: "Mason Rodriguez", role: "Math Interventionist", photo: `${FRAMER}/9EUgn8maGWMX5Y6zXxg6xvI.jpg` },
];

/** The three shown in the homepage / about carousel. */
export const featuredTeachers: Teacher[] = [
  teachers[0],
  { ...teachers[1], photo: `${FRAMER}/GUResqjjdtkvv7i4FIDMNI3Yy1Y.jpg` },
  teachers[2],
];

/* -------------------------------------------------------------------------- */
/*  Testimonials                                                              */
/* -------------------------------------------------------------------------- */

export type Testimonial = { quote: string; name: string; avatar: string };

export const testimonials: Testimonial[] = [
  {
    quote:
      "“My son has grown so much in confidence and communication since joining Bloomy. We truly appreciate the supportive staff.”",
    name: "Michael Thompson",
    avatar: `${FRAMER}/NwQhc3b6bpClX9YaRfHjBfCk.jpg`,
  },
  {
    quote:
      "“The play-based approach at Bloomy makes learning exciting. My child looks forward to school every day!”",
    name: "Emily Rodriguez",
    avatar: `${FRAMER}/0NztCBS3yHRaYQYN1kDwEXYNfTs.jpg`,
  },
  {
    quote:
      "“Bloomy creates such a warm and welcoming environment. My daughter feels excited to go to school every morning.”",
    name: "Jessica Miller",
    avatar: `${FRAMER}/zOsYOt7juOctuLGwYzFJAXl2xcQ.jpg`,
  },
  {
    quote:
      "“Bloomy has been a wonderful experience for our daughter. The teachers are caring, and the learning environment is both fun & structured.”",
    name: "Sarah Williams",
    avatar: `${FRAMER}/jM45UqCvBeTrIJjniHvp5dqk40.jpg`,
  },
  {
    quote:
      "“The teachers truly care about each child’s growth. We’ve seen amazing improvement in our son’s social skills.”",
    name: "Sarah Johnson",
    avatar: `${FRAMER}/PlNSKzCfy9XOYinuNkWC6RRif0.jpg`,
  },
  {
    quote:
      "“The communication between teachers and parents is excellent. We always feel involved in our child’s progress.”",
    name: "Alex Parker",
    avatar: `${FRAMER}/2umzIm7iC3ZMnj8RHELhJSGpad0.jpg`,
  },
];

/* -------------------------------------------------------------------------- */
/*  Activities                                                                */
/* -------------------------------------------------------------------------- */

export const activities = [
  { title: "Art & Craft", image: `${FRAMER}/WpwksoG0YPJ6F4OxoM9lFtCaY.png`, bg: "var(--c-peach)" },
  { title: "Music & Movement", image: `${FRAMER}/v6k3cUT7PlzVaNj8E8P04cclqn4.png`, bg: "var(--c-mint)" },
  { title: "Story Time", image: `${FRAMER}/MxmZhGb3UwlXsMiEQoXteyG8xnU.png`, bg: "var(--c-sand)" },
  { title: "Outdoor Play", image: `${FRAMER}/UfpEA4VmLBwn4cI8Qqx9oXGSNA.png`, bg: "var(--c-lilac)" },
  { title: "Little Explorers", image: `${FRAMER}/6D6m8atVpiIPYwYa4NrwjxE0.png`, bg: "var(--c-peach)" },
  { title: "Learning Games", image: `${FRAMER}/8UaQWRFgO5WyJY2n2ckllqYWu9s.png`, bg: "var(--c-mint)" },
];

/* -------------------------------------------------------------------------- */
/*  Gallery                                                                   */
/* -------------------------------------------------------------------------- */

export const gallery = {
  logoLeft: `${FRAMER}/9KYjpL0wO9cErwnjBcllZd3sEnk.svg`,
  logoRight: `${FRAMER}/k4GGERNAG2qcCd7YuOblUKmh49c.svg`,
  title: "Moments of Joy & Learning",
  images: [
    `${FRAMER}/DlEkyYrDcKG8y9LL9WweeXb0Ho.png`,
    `${FRAMER}/mFvxVablMe0lhKOkfrk83uBBodI.png`,
    `${FRAMER}/sDvqSMwvt06yyfdwC7d73bZigA.png`,
    `${FRAMER}/FbDoJc4FMtXm9TXdEB1LFcAo.png`,
    `${FRAMER}/FCaEORe4cnpLOpjQuQiQb3L4eAE.png`,
    `${FRAMER}/309UjyYI3umaDK4LYUkawD8KZ1I.png`,
    `${FRAMER}/oPozb5aoHU6k9MWji5RaofJj17M.png`,
    `${FRAMER}/5Kg7FgcNN05PNOr6x9hRAfgTeKM.png`,
  ],
};

/* -------------------------------------------------------------------------- */
/*  Facilities (about page)                                                   */
/* -------------------------------------------------------------------------- */

export const facilities = [
  {
    title: "Bright Classrooms",
    body: "Spacious, colorful classrooms designed for interactive and joyful learning.",
    image: `${FRAMER}/R6pqd1vNQ9qFbVd05JGeWAyNJjE.png`,
    bg: "var(--c-sand)",
  },
  {
    title: "Safe Playground",
    body: "A secure outdoor area where children can play, explore, and stay active.",
    image: `${FRAMER}/4XOtiKI6iCscNEmb0mGy9XI04A.png`,
    bg: "var(--c-mint)",
  },
  {
    title: "CCTV Security",
    body: "24/7 monitored campus ensuring safety and peace of mind for parents.",
    image: `${FRAMER}/u5TTfeOO4XtRxAajUQlH2ApjI.png`,
    bg: "var(--c-lilac)",
  },
];

export const skills = [
  { label: "Creativity", value: 90 },
  { label: "Confidence", value: 85 },
  { label: "Social Skills", value: 80 },
];
