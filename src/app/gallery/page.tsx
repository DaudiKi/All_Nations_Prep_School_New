import type { Metadata } from "next";
import CtaSection from "@/components/sections/CtaSection";
import GallerySection from "@/components/sections/GallerySection";
import PageHero from "@/components/sections/PageHero";
import WaveDivider from "@/components/sections/WaveDivider";
import { FRAMER } from "@/data/site";

export const metadata: Metadata = {
  title: "Our Gallery",
  description: "Capturing joyful moments, creativity, and learning at Bloomy.",
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        title="Our Gallery"
        subtitle="Capturing joyful moments, creativity, and learning at Bloomy."
        badge={`${FRAMER}/xarCGu0Sc24tclIratOx58Dw.svg`}
      />
      <GallerySection />
      <WaveDivider variant="hill" duration={60} />
      <CtaSection />
    </>
  );
}
