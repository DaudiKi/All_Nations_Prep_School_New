import type { Metadata } from "next";
import { Nunito } from "next/font/google";
import Footer from "@/components/chrome/Footer";
import Header from "@/components/chrome/Header";
import PageTransition from "@/components/chrome/PageTransition";
import { site } from "@/data/site";
import "@/styles/globals.css";

/* Arial Rounded MT is the school's typeface and is self-hosted in globals.css.
   Nunito is the documented fallback in the brand package's rounded stack. */
const nunito = Nunito({
  subsets: ["latin"],
  weight: ["400", "700", "800"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-nunito",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "All Nations Prep School — Daycare, Kindergarten & Primary in Kira, Kampala",
    template: "%s — All Nations Prep School",
  },
  description:
    "To be the school that provides holistic education to children of diverse backgrounds. Daycare, Kindergarten and Primary in Kira, Kampala.",
  openGraph: {
    type: "website",
    title: "All Nations Prep School — Daycare, Kindergarten & Primary in Kira, Kampala",
    description:
      "To be the school that provides holistic education to children of diverse backgrounds. Daycare, Kindergarten and Primary in Kira, Kampala.",
    siteName: "All Nations Prep School",
    locale: "en_UG",
  },
  /* The link-preview picture and the iPhone home-screen icon are the files
     opengraph-image.jpg, twitter-image.jpg and apple-icon.png in this folder. */
  icons: {
    icon: "/brand/logo-mark-inky-banana.svg",
    apple: "/apple-icon.png",
  },
};

export const viewport = {
  themeColor: "#023266",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={nunito.variable}>
      <body>
        <Header />
        <main id="main">
          <PageTransition>{children}</PageTransition>
        </main>
        <Footer />
      </body>
    </html>
  );
}
