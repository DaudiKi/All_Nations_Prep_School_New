import type { Metadata } from "next";
import CtaSection from "@/components/sections/CtaSection";
import GallerySection from "@/components/sections/GallerySection";
import PageHero from "@/components/sections/PageHero";
import WaveDivider from "@/components/sections/WaveDivider";

export const metadata: Metadata = {
  title: "Our Gallery",
  description: "Life at All Nations Prep School in Kira Town, Kampala.",
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        title="Our Gallery"
        subtitle="Life at All Nations Prep School. These pictures are placeholders until the school supplies its own, with the families' consent."
        width={{ desktop: 680 }}
      />
      <GallerySection />
      <WaveDivider variant="cloud" />
      <CtaSection />
    </>
  );
}
