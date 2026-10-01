import type { Metadata } from "next";
import CtaSection from "@/components/sections/CtaSection";
import PageHero from "@/components/sections/PageHero";
import StackedPrograms from "@/components/sections/StackedPrograms";
import WaveDivider from "@/components/sections/WaveDivider";
import { programs } from "@/data/programs";
import { FRAMER } from "@/data/site";
import styles from "./programs.module.css";

export const metadata: Metadata = {
  title: "Our Programs",
  description:
    "Thoughtfully designed programs that support creativity, confidence, and joyful learning at every stage of early childhood.",
};

export default function ProgramsPage() {
  return (
    <>
      <PageHero
        title="Our Programs"
        subtitle="Thoughtfully designed programs that support creativity, confidence, and joyful learning at every stage of early childhood."
        badge={`${FRAMER}/xarCGu0Sc24tclIratOx58Dw.svg`}
      />

      <section className={styles.service} aria-label="Programs">
        <div className={styles.inner}>
          <StackedPrograms items={programs} topStart={200} step={50} />
        </div>
      </section>

      <WaveDivider variant="hill" duration={60} />
      <CtaSection />
    </>
  );
}
