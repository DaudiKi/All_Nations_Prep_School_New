<p align="center">
  <a href="https://allnationsprepschool.com">
    <img src="docs/readme/banner.jpg" alt="All Nations Prep School: Train up a child in the way to go. Daycare, Kindergarten and Primary on Kasangati Road, Kira, Kampala." width="100%">
  </a>
</p>

<h1 align="center">All Nations Prep School website</h1>

<p align="center">
  <em>“Train up a child in the way to go.”</em><br>
  The official website of All Nations Prep School: Daycare, Kindergarten and Primary on Kasangati Road, Kira, Kampala, Uganda.
</p>

<p align="center">
  <a href="https://allnationsprepschool.com"><img alt="Live site" src="https://img.shields.io/badge/live-allnationsprepschool.com-F1A719?style=for-the-badge&labelColor=023266"></a>
  <img alt="Next.js 15" src="https://img.shields.io/badge/Next.js-15-023266?style=for-the-badge&logo=nextdotjs&logoColor=white">
  <img alt="React 19" src="https://img.shields.io/badge/React-19-028593?style=for-the-badge&logo=react&logoColor=white">
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-5-023266?style=for-the-badge&logo=typescript&logoColor=white">
  <img alt="Hosted on Vercel" src="https://img.shields.io/badge/hosted%20on-Vercel-019042?style=for-the-badge&logo=vercel&logoColor=white">
</p>

<p align="center">
  <a href="https://allnationsprepschool.com"><strong>Visit the site</strong></a> ·
  <a href="#-screenshots">Screenshots</a> ·
  <a href="#-getting-started">Getting started</a> ·
  <a href="#-editing-the-content">Editing the content</a> ·
  <a href="#-project-status">Project status</a>
</p>

---

## 🏫 About the school

All Nations Prep School is a Christian Daycare, Kindergarten and Primary (P.1 to P.7) school in Kira, Kampala. Its name is its promise: children from many homes and backgrounds are taught, known and cared for together.

| | |
| --- | --- |
| **Motto** | Train up a child in the way to go |
| **Mission** | To be the school that provides holistic education to children of diverse backgrounds. |
| **Vision** | We exist to provide holistic education to children of diverse backgrounds in a safe, rich and God-fearing environment. |
| **Values** | Christian character · Innovativeness · Accountability · Teamwork · Excellence |
| **Sections** | Daycare · Kindergarten · Primary (P.1 to P.7) |

**Contact:** 📞 [+256 779 537 303](tel:+256779537303) · ✉️ [allnationsprep@gmail.com](mailto:allnationsprep@gmail.com) · 📍 [Kira, Kasangati Road, Kampala](https://maps.app.goo.gl/jtxApHsr6i3fjyqM7)

---

## 📸 Screenshots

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
    <td width="50%"><img src="docs/readme/home-cta.jpg" alt="The 'Bring your child to All Nations' card"></td>
    <td width="50%"><img src="docs/readme/home-testimonials.jpg" alt="What families say"></td>
  </tr>
</table>

---

## ✨ What the site does

- **Eleven kinds of page:** Home, About, Our sections (with a page each for Daycare, Kindergarten and Primary), Gallery, Our staff, News & circulars (with a page per notice), Contact, Privacy policy and a friendly 404.
- **Admissions enquiries straight to Gmail.** The contact form sends a branded email to `allnationsprep@gmail.com` with one-tap **Reply**, **Call** and **WhatsApp** buttons. Pressing Reply in Gmail answers the parent directly.
- **The school's own photographs** throughout, set into the playful shapes and frames of the design.
- **Works on every screen,** checked page by page from small phones (320 px) and folding phones to wide desktops (1920 px).
- **Google Maps:** the address, the contact-page map and a directions link all open the school's own Maps listing.
- **Gentle motion:** headings, cards and illustrations animate in as you scroll. It switches off for visitors who have asked their device for reduced motion.
- **Found and shared well:** page titles and descriptions, a sitemap, a robots file, and a branded preview picture when a link is shared on WhatsApp, Facebook or X.
- **Accessible:** checked with axe. There are no serious or critical issues, every image has alt text, and the colours pass contrast checks.
- **Staff email signature:** a ready-made Gmail signature at [`/email-signature.html`](https://allnationsprepschool.com/email-signature.html), hidden from search engines.

<details>
<summary><strong>See the enquiry email the school receives</strong></summary>
<br>
<p align="center"><img src="docs/readme/enquiry-email.jpg" alt="A sample enquiry email from the website, with Reply, Call and WhatsApp buttons" width="520"></p>
<p align="center"><sub>Sample only. The parent's details are made up.</sub></p>
</details>

---

## 🎨 Brand

The site follows the All Nations brand book.

<p align="center"><img src="docs/readme/palette.svg" alt="Brand colours: Inky Blue #023266, Yellow Banana #F1A719, Blue Sky #028593, Fruity Green #019042" width="100%"></p>

| Token | Colour | Used for |
| --- | --- | --- |
| `--inky-blue` | `#023266` | Headings, text, the footer |
| `--yellow-banana` | `#F1A719` | Buttons, the top bar, highlights |
| `--blue-sky` | `#028593` | Links and accents |
| `--fruity-green` | `#019042` | Accents |

Each colour also comes in 80 / 60 / 40 / 20 % tints (for example `--yellow-banana-20`, the warm cream behind many sections). They are all defined in [`src/styles/globals.css`](src/styles/globals.css).

- **Typeface:** Arial Rounded MT (self-hosted in [`public/fonts`](public/fonts)), with Nunito as the fallback.
- **Logo:** [`public/brand`](public/brand) holds the primary, secondary and mark versions for light and dark backgrounds, and [`public/brand/icons`](public/brand/icons) holds the brand icon set.
- **The story in the logo:** the A and N interlock like a puzzle (solutions and creative thinking). Two differently shaped children share hands (diversity and teamwork). The raised hands are worship, and the smile is welcome, care and safety.

<p align="center">
  <img src="public/brand/icons/children-inky-banana.svg" alt="" width="44">&nbsp;&nbsp;
  <img src="public/brand/icons/puzzle-inky-banana.svg" alt="" width="44">&nbsp;&nbsp;
  <img src="public/brand/icons/raised-hand-inky-banana.svg" alt="" width="44">&nbsp;&nbsp;
  <img src="public/brand/icons/lightbulb-inky-banana.svg" alt="" width="44">&nbsp;&nbsp;
  <img src="public/brand/icons/letters-inky-banana.svg" alt="" width="44">&nbsp;&nbsp;
  <img src="public/brand/icons/numbers-inky-banana.svg" alt="" width="44">&nbsp;&nbsp;
  <img src="public/brand/icons/smile-inky-banana.svg" alt="" width="44">
</p>

---

## 🧰 Built with

| | |
| --- | --- |
| Framework | [Next.js 15](https://nextjs.org) (App Router) with [React 19](https://react.dev) |
| Language | TypeScript |
| Styling | CSS Modules with the brand design tokens in `globals.css` (no CSS framework) |
| Motion | [Framer Motion](https://motion.dev) |
| Email | [Nodemailer](https://nodemailer.com) over Gmail SMTP |
| Hosting | [Vercel](https://vercel.com). Every push to `main` goes live. |
| Domain | `allnationsprepschool.com`, registered with Host Africa |

---

## 🚀 Getting started

You need **Node.js 20 or newer** and npm.

```bash
git clone https://github.com/DaudiKi/All_Nations_Prep_School_New.git
cd All_Nations_Prep_School_New
npm install
cp .env.example .env.local     # then fill in the Gmail details (see below)
npm run dev                    # http://localhost:3000
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Runs the site locally, reloading as you edit |
| `npm run build` | Builds the production site |
| `npm start` | Serves the production build (after `npm run build`) |
| `npm run preview` | Exports a self-contained static copy to `out/` that opens straight from disk, for sharing a look at the site. The contact form does not send from it. |

### Environment variables

The contact form needs a Gmail account to send from. Set these in `.env.local` when working locally, and in **Vercel → Project → Settings → Environment Variables** for the live site.

| Variable | Required | What it is |
| --- | --- | --- |
| `GMAIL_USER` | Yes | The Gmail address that sends the enquiries, `allnationsprep@gmail.com` |
| `GMAIL_APP_PASSWORD` | Yes | A Google **App Password** for that account, not its normal password. Create one at [myaccount.google.com/apppasswords](https://myaccount.google.com/apppasswords) (2-Step Verification must be on). In Vercel, mark it **Sensitive**. |
| `CONTACT_TO` | No | Send enquiries to a different inbox. Defaults to `GMAIL_USER`. |
| `SITE_URL` | No | The address used for links inside the enquiry email. Defaults to `https://allnationsprepschool.com`. |

> [!CAUTION]
> Never commit a real password or paste it into an issue or chat. `.env.local` is ignored by git for this reason. If a password is ever exposed, delete it in your Google account and create a new one.

Without these variables, the site still runs. The form just answers *“Our message service is not available right now”* and gives the school's phone number and email instead.

---

## 🗂️ How the project is laid out

```text
├── src/
│   ├── app/                      # One folder per page (Next.js App Router)
│   │   ├── page.tsx              # Home
│   │   ├── about/                # About us
│   │   ├── programs/             # Our sections, plus /programs/daycare, /kindergarten, /primary
│   │   ├── gallery/              # Gallery
│   │   ├── teacher/              # Our staff
│   │   ├── blog/                 # News & circulars, plus one page per notice
│   │   ├── contact/              # Contact page with the form and map
│   │   ├── legal/privacy-policy/ # Privacy policy
│   │   ├── api/contact/          # Receives the form and emails the school
│   │   │   ├── route.ts          #   validation, spam trap, sending
│   │   │   └── emailTemplate.ts  #   the branded enquiry email
│   │   ├── layout.tsx            # Header, footer, page titles and link previews
│   │   ├── sitemap.ts · robots.ts
│   │   └── opengraph-image.jpg · apple-icon.png
│   ├── components/
│   │   ├── chrome/               # Header, footer, page transitions
│   │   ├── sections/             # Page sections: hero, stats, staff, testimonials, CTA…
│   │   ├── motion/               # Appear, SplitText, Drift, RollText
│   │   └── ui/                   # Buttons, accordion, ticker, icons
│   ├── data/                     # ← All the words on the site live here
│   └── styles/globals.css        # Brand colours, type, radii and shadows
├── public/
│   ├── brand/                    # Logos and brand icons
│   ├── fonts/                    # Arial Rounded MT
│   ├── img/                      # Illustrations; img/photos/ holds the school's photographs
│   ├── email/                    # PNG logos used inside emails
│   └── email-signature.html      # The staff Gmail signature page
├── scripts/                      # Photo composing and the static preview export
└── docs/readme/                  # Images used in this README
```

---

## ✏️ Editing the content

Nearly every word on the site comes from four files in [`src/data`](src/data). Change the text there, push to `main`, and the live site updates in about a minute.

| To change… | Edit | Look for |
| --- | --- | --- |
| Phone, email, address, Maps link, motto, mission, vision, values | [`src/data/site.ts`](src/data/site.ts) | `export const site` |
| Menu and footer links | [`src/data/site.ts`](src/data/site.ts) | `nav`, `footerMenus` |
| Social media links (Facebook, Instagram…) | [`src/data/site.ts`](src/data/site.ts) | `socials`: replace `href: "#"` and set `placeholder: false` |
| Staff names, roles and photos | [`src/data/content.ts`](src/data/content.ts) | `teachers` |
| Parent quotes (*What families say*) | [`src/data/content.ts`](src/data/content.ts) | `DRAFT_TESTIMONIALS` |
| Daycare, Kindergarten and Primary text and ages | [`src/data/programs.ts`](src/data/programs.ts) | `programs` |
| News, circulars, term dates | [`src/data/blog.ts`](src/data/blog.ts) | `posts` and `postBody` |
| Privacy policy | [`src/app/legal/privacy-policy/page.tsx`](src/app/legal/privacy-policy/page.tsx) | |

**Adding a teacher:** add a line to `teachers` with their name, role and photo. Their card appears on the Home, About and Our staff pages, centred, up to three to a row.

```ts
export const teachers: Teacher[] = [
  { name: "Grace Namubiru", role: "Kindergarten Teacher", photo: img("XtK0BuwCzxgHLOlyTiMRN2LQYw.jpg") },
  { name: "New Teacher", role: "Primary Teacher", photo: "/img/photos/staff-2.webp" },
];
```

### Photographs

The design shows photos inside illustrated shapes with coloured frames. [`scripts/compose-photos.mjs`](scripts/compose-photos.mjs) keeps each shape and frame and places the school's photograph inside, following [`scripts/photo-map.json`](scripts/photo-map.json). There, each slot names its `photo` and where the subject sits (`fx`, `fy`), so faces stay in view.

To use a different picture in a slot, change its entry and run:

```bash
PHOTOS=/path/to/full-size-jpegs node scripts/compose-photos.mjs
```

It needs ImageMagick with WebP support and writes to `public/img/photos/`. Only use photographs of children whose families have agreed to them appearing online.

---

## ✉️ How the contact form works

1. A parent fills in the form on `/contact`: their name, phone, email, child's name and age, section and message, and agrees to the privacy policy.
2. The browser sends it to `/api/contact`. The server checks every field, caps its length and rejects bad emails. A hidden *website* field catches spam bots, which are told the message was sent while nothing is actually sent.
3. Nodemailer signs in to Gmail with the App Password and emails the enquiry to the school. The **Reply-To** is the parent, so replying in Gmail answers them directly.
4. The parent sees a thank-you message, or a plain explanation and the school's phone number if anything goes wrong.

To try it locally, run `npm run dev` with `.env.local` filled in, then:

```bash
curl -X POST http://localhost:3000/api/contact \
  -H "Content-Type: application/json" \
  -d '{"name":"Test Parent","phone":"+256700000000","email":"you@example.com","child":"Test","age":"4","section":"Kindergarten","message":"Testing the form","terms":true}'
```

---

## 🌍 Deployment and domain

The site is hosted on **Vercel** and connected to this repository:

- **Production branch:** `main`. Every push builds and goes live automatically, usually within two minutes.
- **Build command:** `next build` (the Vercel default), run from the project root.
- **Environment variables:** `GMAIL_USER` and `GMAIL_APP_PASSWORD`, set in the Vercel project (see above). After changing them, redeploy for them to take effect.

The domain **allnationsprepschool.com** is registered with **Host Africa**, and its DNS points to Vercel:

| Type | Name | Value |
| --- | --- | --- |
| `A` | `@` | `216.198.79.1` |
| `CNAME` | `www` | `af095e8840636177.vercel-dns-017.com` |

`www.allnationsprepschool.com` redirects to `allnationsprepschool.com`. Vercel provides and renews the HTTPS certificate automatically.

---

## ✅ Project status

**The website is live and working.** Every page loads, the contact form delivers to Gmail, the domain and HTTPS work, and the layout holds on every screen size checked. What remains is content that only the school can supply:

**Done**

- [x] All pages built in the school's brand, with the school's own photographs
- [x] Contact form delivering branded enquiries to `allnationsprep@gmail.com`
- [x] Live on `allnationsprepschool.com` with HTTPS and the `www` redirect
- [x] Responsive from 320 px phones to 1920 px desktops, including folding phones
- [x] Google Maps listing linked from the address, the map and the directions link
- [x] Search and sharing: page titles, descriptions, sitemap, robots file and a branded link-preview picture
- [x] Accessibility check (axe) with no serious or critical issues
- [x] Staff Gmail signature

**Waiting on the school**

- [ ] **News & circulars:** the seven notices (term dates, admissions, uniform…) are outlines with *“Date to be confirmed”*. They need the office's real text and dates.
- [ ] **Ages for Daycare and Kindergarten:** the cards show *“Ages to confirm”*. Section descriptions are drafts for the school to approve.
- [ ] **Parent quotes:** the six quotes in *What families say* are drafts. Each should be approved, or replaced, by a real family before it stands as their words. Names and photos can be added once families agree.
- [ ] **Staff:** more teachers, with names, roles and photos, as the school supplies them.
- [ ] **Social media:** the footer icons are inactive until the school's Facebook, Instagram and other accounts are added.
- [ ] **Privacy policy:** draft wording. It should be reviewed by the school against Uganda's Data Protection and Privacy Act, 2019.

**Recommended improvements**

- [ ] Four small decorations (on the Contact, Staff, section and notice pages) still load from the original template's image server. Copy them into `public/img` so the site does not depend on it.
- [ ] Speed on slow mobile data: the home page scores about 74/100 in Lighthouse's mobile test. The headline waits for its entrance animation, and phones are sent full-size images. Showing the hero text immediately and serving smaller images to phones would help most.
- [ ] Upgrade to Next.js 16 and Nodemailer 10 when convenient. These clear the remaining `npm audit` advisories, which are low risk for this site because the form caps and checks every field.
- [ ] Add a limit on how often one visitor can send the form, if spam ever gets through the hidden trap.

---

## 🙏 Credits

- Layout adapted from the **Bloomy** kindergarten template for Framer, rebuilt in Next.js and restyled in the All Nations brand.
- Photographs: All Nations Prep School.
- Brand identity: the All Nations Prep School brand book.

---

<p align="center">
  <img src="public/brand/logo-mark-inky-banana.svg" alt="All Nations Prep School logo" width="64"><br>
  <strong>All Nations Prep School</strong><br>
  <sub>Kira, Kasangati Road, Kampala, Uganda · +256 779 537 303 · allnationsprep@gmail.com</sub><br>
  <sub>© 2026 All Nations Prep School. All rights reserved. The school's name, logo and photographs may not be reused without permission.</sub>
</p>
