import type { Metadata } from "next";
import CtaSection from "@/components/sections/CtaSection";
import GallerySection from "@/components/sections/GallerySection";
import PageHero from "@/components/sections/PageHero";
import WaveDivider from "@/components/sections/WaveDivider";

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
        width={{ desktop: 680 }}
      />
      <GallerySection />
      <WaveDivider variant="hill" />
      <CtaSection />
    </>
  );
}
