import type { Metadata } from "next";
import NotFoundHero from "@/components/sections/NotFoundHero";

export const metadata: Metadata = {
  title: "Page Not Found",
  robots: { index: false },
};

/** Linked from the footer so the 404 design can be previewed directly. */
export default function NotFoundPreviewPage() {
  return <NotFoundHero />;
}
