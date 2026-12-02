import { img } from "./site";

/* -------------------------------------------------------------------------- */
/*  Team                                                                      */
/* -------------------------------------------------------------------------- */

export type Teacher = { name: string; role: string; photo: string };

export const teachers: Teacher[] = [
  { name: "Emma Johnson", role: "Lead Preschool Teacher", photo: img("XtK0BuwCzxgHLOlyTiMRN2LQYw.jpg") },
  { name: "Sophia Martinez", role: "Nursery Coordinator", photo: img("cgUxHqnzsynfrQPy45i53uF2mrc.jpg") },
  { name: "Daniel Lee", role: "Activity & Creative Arts Teacher", photo: img("CNVuhatHFZmXSdbsObzJpbrPC8.jpg") },
  { name: "Liam Brown", role: "Special Education Teacher", photo: img("kHBKxaPgVyX9DYLeOOzwar6kgY.jpg") },
  { name: "Olivia Wilson", role: "School Counselor", photo: img("XFXk5XyRvhv4OadQ82ZWLIyzMY.jpg") },
  { name: "Ava Smith", role: "Kindergarten Teacher", photo: img("0XQujzFPB2tby8CldEX5ITajPA.jpg") },
  { name: "Isabella Garcia", role: "Reading Specialist", photo: img("WAJCT2jSflfLDgPpW2aMQNOYQQc.jpg") },
  { name: "Noah Davis", role: "First Grade Teacher", photo: img("U3wZ420cAggF0drigwF9xnLfdY.jpg") },
  { name: "Mason Rodriguez", role: "Math Interventionist", photo: img("9EUgn8maGWMX5Y6zXxg6xvI.jpg") },
];

/** The three shown in the homepage / about carousel. */
export const featuredTeachers: Teacher[] = [
  teachers[0],
  { ...teachers[1], photo: img("GUResqjjdtkvv7i4FIDMNI3Yy1Y.jpg") },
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
    avatar: img("NwQhc3b6bpClX9YaRfHjBfCk.jpg"),
  },
  {
    quote:
      "“The play-based approach at Bloomy makes learning exciting. My child looks forward to school every day!”",
    name: "Emily Rodriguez",
    avatar: img("0NztCBS3yHRaYQYN1kDwEXYNfTs.jpg"),
  },
  {
    quote:
      "“Bloomy creates such a warm and welcoming environment. My daughter feels excited to go to school every morning.”",
    name: "Jessica Miller",
    avatar: img("zOsYOt7juOctuLGwYzFJAXl2xcQ.jpg"),
  },
  {
    quote:
      "“Bloomy has been a wonderful experience for our daughter. The teachers are caring, and the learning environment is both fun & structured.”",
    name: "Sarah Williams",
    avatar: img("jM45UqCvBeTrIJjniHvp5dqk40.jpg"),
  },
  {
    quote:
      "“The teachers truly care about each child’s growth. We’ve seen amazing improvement in our son’s social skills.”",
    name: "Sarah Johnson",
    avatar: img("PlNSKzCfy9XOYinuNkWC6RRif0.jpg"),
  },
  {
    quote:
      "“The communication between teachers and parents is excellent. We always feel involved in our child’s progress.”",
    name: "Alex Parker",
    avatar: img("2umzIm7iC3ZMnj8RHELhJSGpad0.jpg"),
  },
];

/* -------------------------------------------------------------------------- */
/*  Activities                                                                */
/* -------------------------------------------------------------------------- */

/** `tall` picks the 0.955 crop; the rest use the wider 1.108, which is what
 *  staggers the two columns against each other. */
export const activities = [
  { title: "Art & Craft", image: img("WpwksoG0YPJ6F4OxoM9lFtCaY.png"), tall: false },
  { title: "Music & Movement", image: img("v6k3cUT7PlzVaNj8E8P04cclqn4.png"), tall: true },
  { title: "Story Time", image: img("MxmZhGb3UwlXsMiEQoXteyG8xnU.png"), tall: true },
  { title: "Outdoor Play", image: img("UfpEA4VmLBwn4cI8Qqx9oXGSNA.png"), tall: false },
  { title: "Little Explorers", image: img("6D6m8atVpiIPYwYa4NrwjxE0.png"), tall: false },
  { title: "Learning Games", image: img("8UaQWRFgO5WyJY2n2ckllqYWu9s.png"), tall: true },
];

/* -------------------------------------------------------------------------- */
/*  Gallery                                                                   */
/* -------------------------------------------------------------------------- */

export const gallery = {
  logoLeft: img("9KYjpL0wO9cErwnjBcllZd3sEnk.svg"),
  logoRight: img("k4GGERNAG2qcCd7YuOblUKmh49c.svg"),
  title: "Moments of Joy & Learning",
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
/*  Facilities (about page)                                                   */
/* -------------------------------------------------------------------------- */

export const facilities = [
  {
    title: "Bright Classrooms",
    body: "Spacious, colorful classrooms designed for interactive and joyful learning.",
    image: img("R6pqd1vNQ9qFbVd05JGeWAyNJjE.png"),
    bg: "var(--c-sand)",
    accent: "var(--c-amber)",
  },
  {
    title: "Safe Playground",
    body: "A secure outdoor area where children can play, explore, and stay active.",
    image: img("4XOtiKI6iCscNEmb0mGy9XI04A.png"),
    bg: "var(--c-lilac)",
    accent: "var(--c-purple)",
  },
  {
    title: "CCTV Security",
    body: "24/7 monitored campus ensuring safety and peace of mind for parents.",
    image: img("u5TTfeOO4XtRxAajUQlH2ApjI.png"),
    bg: "var(--c-mint)",
    accent: "var(--c-green)",
  },
];

export const skills = [
  { label: "Creativity", value: 90, color: "var(--c-green)" },
  { label: "Confidence", value: 85, color: "var(--c-amber)" },
  { label: "Social Skills", value: 80, color: "var(--c-purple)" },
];
