<p align="center">
  <a href="https://allnationsprepschool.com">
    <img src="docs/readme/banner.jpg" alt="All Nations Prep School: Train up a child in the way to go. Daycare, Kindergarten and Primary on Kasangati Road, Kira, Kampala." width="100%">
  </a>
</p>

<h1 align="center">All Nations Prep School</h1>

<p align="center">
  The official website of All Nations Prep School, a Daycare, Kindergarten and Primary school<br>
  on Kasangati Road, Kira, Kampala, Uganda.
</p>

<p align="center">
  <a href="https://allnationsprepschool.com"><img alt="Live site" src="https://img.shields.io/badge/live-allnationsprepschool.com-F1A719?style=for-the-badge&labelColor=023266"></a>
  <img alt="Next.js 15" src="https://img.shields.io/badge/Next.js-15-023266?style=for-the-badge&logo=nextdotjs&logoColor=white">
  <img alt="React 19" src="https://img.shields.io/badge/React-19-028593?style=for-the-badge&logo=react&logoColor=white">
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-5-023266?style=for-the-badge&logo=typescript&logoColor=white">
  <img alt="Hosted on Vercel" src="https://img.shields.io/badge/hosted%20on-Vercel-019042?style=for-the-badge&logo=vercel&logoColor=white">
</p>

<p align="center">
  <a href="https://allnationsprepschool.com"><strong>allnationsprepschool.com</strong></a>
</p>

---

## Contents

- [About the school](#about-the-school)
- [Screenshots](#screenshots)
- [Features](#features)
- [Brand](#brand)
- [Technology](#technology)
- [Getting started](#getting-started)
- [Project structure](#project-structure)
- [Managing content](#managing-content)
- [Contact form](#contact-form)
- [Deployment](#deployment)
- [Credits](#credits)

---

## About the school

All Nations Prep School is a Christian Daycare, Kindergarten and Primary (P.1 to P.7) school in Kira, Kampala. Its name is its promise: children from many homes and backgrounds are taught, known and cared for together.

| | |
| --- | --- |
| **Motto** | Train up a child in the way to go |
| **Mission** | To be the school that provides holistic education to children of diverse backgrounds. |
| **Vision** | We exist to provide holistic education to children of diverse backgrounds in a safe, rich and God-fearing environment. |
| **Values** | Christian character, Innovativeness, Accountability, Teamwork, Excellence |
| **Sections** | Daycare, Kindergarten, Primary (P.1 to P.7) |
| **Telephone** | [+256 779 537 303](tel:+256779537303) |
| **Email** | [allnationsprep@gmail.com](mailto:allnationsprep@gmail.com) |
| **Address** | [Kira, Kasangati Road, Kampala, Uganda](https://maps.app.goo.gl/jtxApHsr6i3fjyqM7) |

---

## Screenshots

<p align="center">
  <img src="docs/readme/home-desktop.jpg" alt="Home page on a desktop computer" width="100%">
</p>

<table>
  <tr>
    <td width="33%"><img src="docs/readme/home-phone.jpg" alt="Home page on a phone"></td>
    <td width="33%"><img src="docs/readme/section-phone.jpg" alt="Kindergarten page on a phone"></td>
    <td width="33%"><img src="docs/readme/contact-phone.jpg" alt="Contact page on a phone"></td>
  </tr>
  <tr>
    <td align="center"><sub>Home</sub></td>
    <td align="center"><sub>Kindergarten</sub></td>
    <td align="center"><sub>Contact</sub></td>
  </tr>
</table>

<table>
  <tr>
    <td width="50%"><img src="docs/readme/about-desktop.jpg" alt="About page"></td>
    <td width="50%"><img src="docs/readme/sections-desktop.jpg" alt="Our sections page"></td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/readme/gallery-desktop.jpg" alt="Gallery page"></td>
    <td width="50%"><img src="docs/readme/contact-form.jpg" alt="The contact form"></td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/readme/home-cta.jpg" alt="Call to action on the home page"></td>
    <td width="50%"><img src="docs/readme/home-testimonials.jpg" alt="What families say"></td>
  </tr>
</table>

---

## Features

**Pages.** Home, About, Our sections (with a page each for Daycare, Kindergarten and Primary), Gallery, Our staff, News and circulars (with a page for each notice), Contact, Privacy policy and a custom 404 page.

**Admissions enquiries.** The contact form sends each enquiry to the school's Gmail inbox as a branded email, with one-click Reply, Call and WhatsApp actions. Replying in Gmail answers the parent directly.

**Responsive layout.** Built and tested for every screen from 320 px phones, through tablets and folding phones, to 1920 px desktops.

**Location.** The address, the map on the contact page and the directions link all open the school's Google Maps listing.

**Motion.** Headings, cards and illustrations animate as they scroll into view. Animation is reduced for visitors whose devices request reduced motion.

**Search and sharing.** Page titles and descriptions, an XML sitemap, a robots file, and a branded preview image when a page is shared on WhatsApp, Facebook or X.

**Accessibility.** Audited with axe against WCAG 2 A and AA: no serious or critical issues. All images carry alternative text, and colour contrast meets AA.

**Staff email signature.** A branded Gmail signature for school staff, served at `/email-signature.html` and excluded from search engines.

<details>
<summary><strong>Sample enquiry email</strong></summary>
<br>
<p align="center"><img src="docs/readme/enquiry-email.jpg" alt="A sample enquiry email with Reply, Call and WhatsApp actions" width="520"></p>
<p align="center"><sub>Illustrative only. The parent's details are fictitious.</sub></p>
</details>

---

## Brand

The site follows the All Nations Prep School brand guidelines.

<p align="center"><img src="docs/readme/palette.svg" alt="Brand colours: Inky Blue #023266, Yellow Banana #F1A719, Blue Sky #028593, Fruity Green #019042" width="100%"></p>

| Token | Value | Usage |
| --- | --- | --- |
| `--inky-blue` | `#023266` | Headings, body text, footer |
| `--yellow-banana` | `#F1A719` | Primary buttons, announcement bar, highlights |
| `--blue-sky` | `#028593` | Links and accents |
| `--fruity-green` | `#019042` | Secondary accents |

Each colour is also available in 80, 60, 40 and 20 per cent tints (for example `--yellow-banana-20`, the cream background used across many sections). All tokens are defined in [`src/styles/globals.css`](src/styles/globals.css).

| Element | Specification |
| --- | --- |
| Typeface | Arial Rounded MT, self-hosted, with Nunito as the fallback |
| Logos | [`public/brand`](public/brand): primary, secondary and mark, for light and dark backgrounds |
| Icons | [`public/brand/icons`](public/brand/icons): the brand icon set |

The logo carries the school's story. The interlocking A and N form a puzzle, for solutions and creative thinking. Two differently shaped children share hands, for diversity and teamwork. The raised hands are worship, and the smile stands for welcome, care and safety.

---

## Technology

| Area | Choice |
| --- | --- |
| Framework | [Next.js 15](https://nextjs.org) (App Router), [React 19](https://react.dev) |
| Language | TypeScript |
| Styling | CSS Modules and design tokens; no CSS framework |
| Animation | [Framer Motion](https://motion.dev) |
| Email | [Nodemailer](https://nodemailer.com) over Gmail SMTP |
| Hosting | [Vercel](https://vercel.com), with continuous deployment from `main` |

---

## Getting started

### Requirements

- Node.js 20 or later
- npm

### Installation

```bash
git clone https://github.com/DaudiKi/All_Nations_Prep_School_New.git
cd All_Nations_Prep_School_New
npm install
cp .env.example .env.local
npm run dev
```

The site runs at `http://localhost:3000`.

### Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server with hot reloading |
| `npm run build` | Create a production build |
| `npm start` | Serve the production build |
| `npm run preview` | Export a self-contained static copy to `out/` for offline review. The contact form is disabled in this copy. |

### Environment variables

The contact form sends mail through a Gmail account. Set these variables in `.env.local` for local development, and in the Vercel project settings for production.

| Variable | Required | Description |
| --- | --- | --- |
| `GMAIL_USER` | Yes | The Gmail address that sends enquiries |
| `GMAIL_APP_PASSWORD` | Yes | A Google App Password for that account, not the account password. Created at [myaccount.google.com/apppasswords](https://myaccount.google.com/apppasswords) with 2-Step Verification enabled. Store it as a Sensitive variable in Vercel. |
| `CONTACT_TO` | No | Deliver enquiries to a different address. Defaults to `GMAIL_USER`. |
| `SITE_URL` | No | Base URL for links inside enquiry emails. Defaults to `https://allnationsprepschool.com`. |

> **Security:** never commit credentials. `.env.local` is excluded from version control. If a password is exposed, revoke it in the Google account and issue a new one.

If the variables are absent, the site still runs. The contact form then shows a service-unavailable message with the school's telephone number and email address.

---

## Project structure

```text
├── src/
│   ├── app/                       Routes (Next.js App Router)
│   │   ├── page.tsx               Home
│   │   ├── about/                 About
│   │   ├── programs/              Our sections, and /programs/[slug] for each section
│   │   ├── gallery/               Gallery
│   │   ├── teacher/               Our staff
│   │   ├── blog/                  News and circulars, and /blog/[slug] for each notice
│   │   ├── contact/               Contact page, form and map
│   │   ├── legal/privacy-policy/  Privacy policy
│   │   ├── api/contact/           Contact form endpoint and email template
│   │   ├── layout.tsx             Site shell and metadata
│   │   ├── sitemap.ts, robots.ts  Search engine files
│   │   └── opengraph-image.jpg    Link preview image
│   ├── components/
│   │   ├── chrome/                Header, footer, page transitions
│   │   ├── sections/              Page sections
│   │   ├── motion/                Animation components
│   │   └── ui/                    Buttons, accordion, ticker, icons
│   ├── data/                      Site content
│   └── styles/globals.css         Design tokens
├── public/
│   ├── brand/                     Logos and icons
│   ├── fonts/                     Typeface files
│   ├── img/                       Illustrations; img/photos holds the school's photographs
│   ├── email/                     Logos used in emails
│   └── email-signature.html       Staff email signature
├── scripts/                       Photo composition and static export
└── docs/readme/                   Images used in this document
```

---

## Managing content

Site content lives in [`src/data`](src/data). Changes pushed to `main` are deployed automatically.

| Content | File | Export |
| --- | --- | --- |
| Contact details, motto, mission, vision, values, map link | [`src/data/site.ts`](src/data/site.ts) | `site` |
| Navigation and footer links | [`src/data/site.ts`](src/data/site.ts) | `nav`, `footerMenus` |
| Social media accounts | [`src/data/site.ts`](src/data/site.ts) | `socials` |
| Staff | [`src/data/content.ts`](src/data/content.ts) | `teachers` |
| Testimonials | [`src/data/content.ts`](src/data/content.ts) | `testimonials` |
| Daycare, Kindergarten and Primary | [`src/data/programs.ts`](src/data/programs.ts) | `programs` |
| News and circulars | [`src/data/blog.ts`](src/data/blog.ts) | `posts`, `postBody` |
| Privacy policy | [`src/app/legal/privacy-policy/page.tsx`](src/app/legal/privacy-policy/page.tsx) | |

### Adding a member of staff

Add an entry to `teachers`. The card appears on the Home, About and Our staff pages, laid out up to three per row.

```ts
export const teachers: Teacher[] = [
  { name: "Full Name", role: "Primary Teacher", photo: "/img/photos/staff-2.webp" },
];
```

### Photographs

Photographs are set into illustrated shapes with coloured frames. [`scripts/compose-photos.mjs`](scripts/compose-photos.mjs) keeps each shape and frame and places a photograph inside it, as configured in [`scripts/photo-map.json`](scripts/photo-map.json). Each slot there names its `photo` and the focal point of the subject (`fx`, `fy`).

```bash
PHOTOS=/path/to/full-size-jpegs node scripts/compose-photos.mjs
```

The script requires ImageMagick with WebP support and writes to `public/img/photos/`. Publish photographs of children only with their families' consent.

---

## Contact form

1. The parent completes the form at `/contact` and accepts the privacy policy.
2. The form posts to `/api/contact`, which validates and length-limits every field. A hidden honeypot field filters automated submissions.
3. Nodemailer authenticates with Gmail and delivers the enquiry. The Reply-To header is set to the parent's address.
4. The parent sees a confirmation, or a clear fallback with the school's telephone number if delivery fails.

To test locally with `.env.local` configured:

```bash
curl -X POST http://localhost:3000/api/contact \
  -H "Content-Type: application/json" \
  -d '{"name":"Test Parent","phone":"+256700000000","email":"you@example.com","child":"Test","age":"4","section":"Kindergarten","message":"Testing the form","terms":true}'
```

---

## Deployment

The site is deployed on Vercel from this repository.

| Setting | Value |
| --- | --- |
| Production branch | `main` |
| Build command | `next build` |
| Root directory | Repository root |
| Environment variables | `GMAIL_USER`, `GMAIL_APP_PASSWORD` (see [Environment variables](#environment-variables)) |

Every push to `main` triggers a production deployment. Environment variable changes take effect on the next deployment.

The domain `allnationsprepschool.com` points to Vercel, which issues and renews the TLS certificate. `www.allnationsprepschool.com` redirects to the apex domain.

---

## Credits

- Layout adapted from the Bloomy kindergarten template for Framer, rebuilt in Next.js and restyled to the All Nations Prep School brand.
- Photography: All Nations Prep School.
- Brand identity: All Nations Prep School brand guidelines.

---

<p align="center">
  <img src="public/brand/logo-mark-inky-banana.svg" alt="All Nations Prep School logo" width="64"><br>
  <strong>All Nations Prep School</strong><br>
  <sub>Kira, Kasangati Road, Kampala, Uganda</sub><br>
  <sub>© 2026 All Nations Prep School. All rights reserved. The school's name, logo and photographs may not be reused without permission.</sub>
</p>
