export const FRAMER = "https://framerusercontent.com/images";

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
  logoMark: `${FRAMER}/spzCXEzQBQECFcSHhRdDfhzaFY.svg`,
  logoWord: `${FRAMER}/5wW5dGHvVnG9DrWJs9Ex7p0FsQ.svg`,
  logoMarkLight: `${FRAMER}/6fwXWOGRpkOziZLVEDqVWeagf1c.svg`,
  logoWordLight: `${FRAMER}/5xiclRFD2LSkkWhyHqyVdVbw8.svg`,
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
  cloud: { src: `${FRAMER}/iX0LKql23jFrB8vPcaEh5Zs.png`, ratio: 9.411764705882353 },
  grass: { src: `${FRAMER}/S8wYOGhuYRrviKkszrpsZMw5Jo.png`, ratio: 11.713450292397662 },
  hill: { src: `${FRAMER}/HIBvYeGCr8v7EAaGqI8by3rcbY.png`, ratio: 11.7 },
};
