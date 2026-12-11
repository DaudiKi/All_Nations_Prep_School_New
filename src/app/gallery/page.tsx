import type { Metadata } from "next";
import CtaSection from "@/components/sections/CtaSection";
import GallerySection from "@/components/sections/GallerySection";
import PageHero from "@/components/sections/PageHero";
import WaveDivider from "@/components/sections/WaveDivider";

export const metadata: Metadata = {
  title: "Our Gallery",
  description: "Life at All Nations Prep School in Kira, Kampala.",
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        title="Our Gallery"
        subtitle="Life at All Nations Prep School: our classrooms, our children and our days together."
        width={{ desktop: 680 }}
      />
      <GallerySection />
      <WaveDivider variant="cloud" />
      <CtaSection />
    </>
  );
}
