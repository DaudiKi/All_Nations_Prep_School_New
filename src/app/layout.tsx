import type { Metadata } from "next";
import { Nunito, Solway } from "next/font/google";
import Footer from "@/components/chrome/Footer";
import Header from "@/components/chrome/Header";
import PageTransition from "@/components/chrome/PageTransition";
import "@/styles/globals.css";

const nunito = Nunito({
  subsets: ["latin"],
  weight: ["400", "500", "700", "900"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-nunito",
});

const solway = Solway({
  subsets: ["latin"],
  weight: ["700", "800"],
  display: "swap",
  variable: "--font-solway",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://bloomy.example.com"),
  title: {
    default: "Bloomy – Kindergarten & Preschool",
    template: "%s – Bloomy",
  },
  description:
    "Bloomy is a warm and nurturing kindergarten dedicated to helping children grow academically, socially, and emotionally.",
  openGraph: {
    type: "website",
    title: "Bloomy – Kindergarten & Preschool",
    description:
      "Bloomy is a warm and nurturing kindergarten dedicated to helping children grow academically, socially, and emotionally.",
    images: ["https://framerusercontent.com/images/cqSWan9WnK7mc5zK9dIMBRM.png"],
  },
  icons: {
    icon: "https://framerusercontent.com/images/NIt6BYclxnJLwr2RFcpB3GykZ0.svg",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${nunito.variable} ${solway.variable}`}>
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
