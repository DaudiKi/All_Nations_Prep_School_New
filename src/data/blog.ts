import { FRAMER } from "./site";

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  image: string;
  /** Card background colour style. */
  bg: string;
};

export const posts: Post[] = [
  {
    slug: "creative-ways-to-inspire-young-minds-through-play-and-discovery",
    title: "Creative Ways to Inspire Young Minds Through Play and Discovery",
    excerpt:
      "Simple and engaging activities that help children learn, explore, and grow with confidence.",
    date: "July 28, 2026",
    readTime: "5 min read",
    image: `${FRAMER}/tYgOKDTvIGXmZHO9cF3rQs5azI.png`,
    bg: "var(--c-peach)",
  },
  {
    slug: "creative-activities-that-spark-young-imaginations",
    title: "Creative Activities That Spark Young Imaginations",
    excerpt:
      "Playful ideas that keep curiosity alive and turn every day into a small adventure.",
    date: "July 30, 2026",
    readTime: "3 min read",
    image: `${FRAMER}/fdUAFUjMe9vxQFESqjo7PZ7ts.png`,
    bg: "var(--c-sand)",
  },
  {
    slug: "helping-children-develop-healthy-daily-routines",
    title: "Helping Children Develop Healthy Daily Routines",
    excerpt:
      "Gentle structure at home that helps little learners feel settled, safe, and ready to grow.",
    date: "July 30, 2026",
    readTime: "2 min read",
    image: `${FRAMER}/pM0U0n1cu1HatPVcykYuqwx8gk.png`,
    bg: "var(--c-lilac)",
  },
  {
    slug: "the-importance-of-creative-learning-in-early-years",
    title: "The Importance of Creative Learning in Early Years",
    excerpt:
      "Why imagination, play, and self-expression shape confident, curious young minds.",
    date: "July 30, 2026",
    readTime: "4 min read",
    image: `${FRAMER}/voodniBjfKRIHq9H7TEgxNwoZ7M.png`,
    bg: "var(--c-mint)",
  },
  {
    slug: "encouraging-confidence-through-positive-learning",
    title: "Encouraging Confidence Through Positive Learning",
    excerpt:
      "Small moments of encouragement that help every child believe in what they can do.",
    date: "July 30, 2026",
    readTime: "4 min read",
    image: `${FRAMER}/tSBtQAWHd7mOC5yo9JlRPJhkxQ.png`,
    bg: "var(--c-mint)",
  },
  {
    slug: "playful-learning-ideas-for-growing-young-minds",
    title: "Playful Learning Ideas for Growing Young Minds",
    excerpt:
      "Hands-on activities that blend discovery and joy into everyday learning.",
    date: "July 30, 2026",
    readTime: "3 min read",
    image: `${FRAMER}/TEMJqBXvQURQss9hYHtfakuYls.png`,
    bg: "var(--c-sand)",
  },
  {
    slug: "fun-classroom-moments-that-inspire-young-minds",
    title: "Fun Classroom Moments That Inspire Young Minds",
    excerpt:
      "A look at the little classroom moments that spark big smiles and bigger ideas.",
    date: "July 30, 2026",
    readTime: "2 min read",
    image: `${FRAMER}/oBaPb5l6gtn1y98zRh05fzFXUCI.png`,
    bg: "var(--c-lilac)",
  },
];

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);

/** Article body shared by every post in the original design. */
export const postBody = {
  heroLogo: `${FRAMER}/2fufwDwHkvDbub9XZuH1nakIDsA.svg`,
  heading: "Creative Learning for Curious Young Minds",
  intro: [
    "At Bloomy, we believe that children learn best through joyful experiences and meaningful exploration. Creative activities not only make learning fun but also help children build confidence, curiosity, and essential social skills during their early years.",
    "Every playful moment becomes an opportunity for growth, helping young learners develop imagination, communication, and problem-solving abilities in a nurturing environment.",
  ],
  quote: {
    text: "“Play is the foundation where creativity, confidence, and lifelong learning begin.”",
    author: "— Bloomy Kindergarten",
  },
  sections: [
    {
      heading: "Learning Creatively Through Playful Experiences",
      paragraphs: [
        "Creative play allows children to express their thoughts, emotions, and ideas freely. Activities such as painting, storytelling, and music encourage imagination while strengthening cognitive and emotional development during their important early learning years.",
        "At Bloomy, we create engaging experiences where children feel inspired to explore new ideas with confidence and joy.",
      ],
      images: [`${FRAMER}/7tRCalcnFTIO3HM3ceeJ05HeLZU.png`, `${FRAMER}/R8H3hunZXURUULL7Uq8HUzi50M.png`],
    },
    {
      heading: "Building Confidence Through Positive Learning",
      paragraphs: [
        "Positive learning experiences help children feel safe, supported, and excited to participate in everyday activities. At Bloomy, we encourage children to express themselves freely, ask questions, and explore new ideas with confidence.",
        "Through interactive lessons, creative play, and supportive guidance, young learners gradually develop communication skills, independence, and emotional growth in a joyful environment.",
      ],
      images: [],
    },
  ],
  editor: { name: "Robert Fox", avatar: `${FRAMER}/nsfIMOEqPvwiITHB8f52uEgS1w.png` },
  share: [
    { label: "Instagram", href: "https://instagram.com" },
    { label: "Linkedin", href: "https://linkedin.com" },
    { label: "Twitter", href: "https://twitter.com" },
  ],
};
