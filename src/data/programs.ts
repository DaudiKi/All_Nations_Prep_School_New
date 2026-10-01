import { FRAMER } from "./site";

export type Program = {
  slug: string;
  title: string;
  ageFrom: number;
  ageTo: number;
  excerpt: string;
  image: string;
  /** Card background colour style. */
  bg: string;
  /** Colour of the dashed rule running through the card. */
  accent: string;
};

export const programs: Program[] = [
  {
    slug: "playgroup",
    title: "Playgroup",
    ageFrom: 2,
    ageTo: 3,
    excerpt:
      "A gentle introduction to structured learning through sensory play, music, storytelling, and social interaction.",
    image: `${FRAMER}/oMW8x2Vgc3BmCK3Eb2Cr86CZVk.png`,
    bg: "var(--c-lilac)",
    accent: "var(--c-purple)",
  },
  {
    slug: "nursery",
    title: "Nursery",
    ageFrom: 3,
    ageTo: 4,
    excerpt:
      "Building early literacy, numeracy, and communication skills through interactive activities and guided play.",
    image: `${FRAMER}/tmObnur9PDV6s8oDxeisNtwuVI.png`,
    bg: "var(--c-mint)",
    accent: "var(--c-green)",
  },
  {
    slug: "kg-1",
    title: "KG-1",
    ageFrom: 4,
    ageTo: 5,
    excerpt:
      "Developing foundational academic skills, creativity, and teamwork in a fun and supportive environment.",
    image: `${FRAMER}/o4kV0rjz8VUatJ3y2WKpE0oIQc.png`,
    bg: "var(--c-sand)",
    accent: "var(--c-amber)",
  },
  {
    slug: "kg-2",
    title: "KG-2",
    ageFrom: 5,
    ageTo: 6,
    excerpt:
      "Preparing children for primary school through structured learning, creativity, and confidence-building activities.",
    image: `${FRAMER}/h6mmvtSlJFwqYKRtfyLf1mn24.png`,
    bg: "var(--c-peach)",
    accent: "var(--c-coral)",
  },
  {
    slug: "creative-arts",
    title: "Creative Arts",
    ageFrom: 4,
    ageTo: 5,
    excerpt:
      "A creative program focused on art, music, storytelling, and self-expression to inspire imagination and confidence.",
    image: `${FRAMER}/SxXeSWAQZZK1wRlyzuHtRFBg3mE.png`,
    bg: "var(--c-lilac)",
    accent: "var(--c-purple)",
  },
  {
    slug: "little-explorers",
    title: "Little Explorers",
    ageFrom: 3,
    ageTo: 4,
    excerpt:
      "Hands-on discovery activities that encourage curiosity, creativity, and problem-solving through playful exploration.",
    image: `${FRAMER}/CvDzuxWtH6tnYbXnnGRctJK3h4.png`,
    bg: "var(--c-mint)",
    accent: "var(--c-green)",
  },
];

export const getProgram = (slug: string) => programs.find((p) => p.slug === slug);

/** Copy shared by every programme detail page. */
export const programDetail = {
  heroLogo: `${FRAMER}/DWEcQoU7ZlWatrV5Xz5SpuLe43Y.svg`,
  intro: {
    heading: "Gentle Beginnings for Curious Little Minds",
    paragraphs: [
      "Our Playgroup program is thoughtfully designed for children aged 2 to 3 years, creating a safe and joyful environment where little learners can explore, play, and grow with confidence.",
      "Through sensory activities, music, storytelling, and guided interaction, children begin developing essential communication, creativity, and social skills in a warm and nurturing space.",
    ],
  },
  approach: {
    heading: "Learning Approach",
    body: "We believe young children learn best through playful experiences and meaningful exploration. Our educators provide gentle guidance, encouraging every child to express themselves freely while building confidence and curiosity.",
    bullets: [
      "Play-based learning",
      "Learning through play",
      "Sensory exploration",
      "Creative activities",
      "Gentle daily routines",
    ],
  },
  educators: {
    heading: "Caring Educators",
    paragraphs: [
      "Our experienced teachers create a loving and supportive atmosphere where children feel comfortable, valued, and encouraged every day.",
      "Through personalized attention and interactive learning experiences, we help children build strong emotional, social, and developmental foundations during their early years.",
    ],
  },
  steps: {
    heading: "Joyful First Learning Steps",
    paragraphs: [
      "The Playgroup program at Bloomy is designed to nurture creativity, confidence, and joyful learning from the very beginning.",
      "Children participate in engaging activities that encourage imagination, communication, and early problem-solving skills in a safe and caring environment.",
    ],
    bullets: [
      "Creative play sessions",
      "Storytelling & music",
      "Group learning activities",
      "Indoor & outdoor fun",
    ],
    closing:
      "Every moment at Bloomy is thoughtfully designed to help little minds grow, explore, and shine with confidence, creativity, curiosity, and joyful learning experiences.",
  },
  sideImages: [`${FRAMER}/Yssvp3Qz4jLUicHbpAyPPWK6HiQ.png`, `${FRAMER}/SvKZYU9yCLrZCjmce92oTEFhM.png`],
  factsBackground: `${FRAMER}/W8hVfmKKhduFSeAGFhdKsEMhBo.png`,
  facts: {
    startDate: { label: "Start Date", value: "Flexible Enrollment" },
    ages: { label: "Students Ages" },
    duration: { label: "Program Duration", value: "Half Day Program" },
    style: { label: "Learning Style", value: "Play-Based & Interactive" },
  },
};
