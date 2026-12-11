import { img } from "./site";

/* --------------------------------------------------------------------------
   News & circulars.

   PLACEHOLDERS. The school has not supplied circulars, term dates or events
   yet (Website.md §5), so these entries name the kinds of notice the school
   sends — using its own document conventions — and say plainly that the text
   is still to come. Dates read "Date to be confirmed" rather than inventing
   a school calendar.
   -------------------------------------------------------------------------- */

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  /** The kind of notice: Circular, News or Event. */
  readTime: string;
  image: string;
  /** Card background colour style. */
  bg: string;
};

const TBC = "Date to be confirmed";

export const posts: Post[] = [
  {
    slug: "end-of-term-circular",
    title: "End of Term Circular",
    excerpt:
      "The end-of-term letter to parents. Text to be supplied by the school office.",
    date: TBC,
    readTime: "Circular",
    image: img("tYgOKDTvIGXmZHO9cF3rQs5azI.png"),
    bg: "var(--blue-sky-20)",
  },
  {
    slug: "term-dates-and-school-calendar",
    title: "Term Dates & School Calendar",
    excerpt: "Opening and closing dates for the year. To be supplied by the school.",
    date: TBC,
    readTime: "Circular",
    image: img("fdUAFUjMe9vxQFESqjo7PZ7ts.png"),
    bg: "var(--yellow-banana-20)",
  },
  {
    slug: "admissions-and-registration",
    title: "Admissions & Registration",
    excerpt:
      "How to register a child for Daycare, Kindergarten or Primary. Steps and requirements to be supplied.",
    date: TBC,
    readTime: "Circular",
    image: img("pM0U0n1cu1HatPVcykYuqwx8gk.png"),
    bg: "var(--fruity-green-20)",
  },
  {
    slug: "uniform-and-school-requirements",
    title: "Uniform & School Requirements",
    excerpt: "What each child needs to bring. List to be supplied by the school.",
    date: TBC,
    readTime: "Circular",
    image: img("voodniBjfKRIHq9H7TEgxNwoZ7M.png"),
    bg: "var(--inky-blue-20)",
  },
  {
    slug: "parents-meeting",
    title: "Parents’ Meeting",
    excerpt: "Notice of the termly meeting with parents and guardians. Details to follow.",
    date: TBC,
    readTime: "Event",
    image: img("tSBtQAWHd7mOC5yo9JlRPJhkxQ.png"),
    bg: "var(--fruity-green-20)",
  },
  {
    slug: "report-cards-and-assessment",
    title: "Report Cards & Assessment",
    excerpt:
      "How we assess and report on each child's progress. Full note to be supplied by the school.",
    date: TBC,
    readTime: "News",
    image: img("TEMJqBXvQURQss9hYHtfakuYls.png"),
    bg: "var(--yellow-banana-20)",
  },
  {
    slug: "school-trip",
    title: "School Trip",
    excerpt: "Notice and consent form for the school trip. Details to be supplied.",
    date: TBC,
    readTime: "Event",
    image: img("oBaPb5l6gtn1y98zRh05fzFXUCI.png"),
    bg: "var(--blue-sky-20)",
  },
];

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);

/** Article body shared by every notice. PLACEHOLDER — see the note above. */
export const postBody = {
  heroLogo: img("2fufwDwHkvDbub9XZuH1nakIDsA.svg"),
  heading: "This notice has not been published yet",
  intro: [
    "The school office will publish the full text of this circular here. Until then, this page stands as a placeholder so you can see how a notice will read.",
    "Circulars and letters home carry the school's date format — for example 18th July, 2025 — and are signed off by the Headteacher.",
  ],
  quote: {
    text: "“Train up a child in the way to go.”",
    author: "— All Nations Prep School",
  },
  sections: [
    {
      heading: "What will appear here",
      paragraphs: [
        "The body of the circular as the school sends it: the subject line, the notice itself, any dates or amounts, and the sign-off.",
        "Where a circular carries a form or a slip for parents to return, a download will be offered alongside the text.",
      ],
      images: [img("7tRCalcnFTIO3HM3ceeJ05HeLZU.png"), img("R8H3hunZXURUULL7Uq8HUzi50M.png")],
    },
    {
      heading: "How to reach the office",
      paragraphs: [
        "Until notices are published here, please ring the school on +256 779 537 303, or write to allnationsprep@gmail.com.",
        "You are also welcome to call at the school in person: Kira, Kasangati Road, Kampala.",
      ],
      images: [],
    },
  ],
  editor: { name: "Office of the Headteacher", avatar: "/brand/logo-mark-inky-banana.svg" },
  /** Share links for a notice: WhatsApp first, as most parents use it. */
  share: (url: string, title: string) => {
    const u = encodeURIComponent(url);
    const t = encodeURIComponent(title);
    return [
      { label: "WhatsApp", href: `https://wa.me/?text=${t}%20${u}` },
      { label: "Facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${u}` },
      { label: "X", href: `https://twitter.com/intent/tweet?url=${u}&text=${t}` },
    ];
  },
};
