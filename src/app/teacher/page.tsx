import type { Metadata } from "next";
import Appear from "@/components/motion/Appear";
import CtaSection from "@/components/sections/CtaSection";
import PageHero from "@/components/sections/PageHero";
import TeacherCard from "@/components/sections/TeacherCard";
import WaveDivider from "@/components/sections/WaveDivider";
import { teachers } from "@/data/content";
import { img } from "@/data/site";
import styles from "./teacher.module.css";

export const metadata: Metadata = {
  title: "Meet Our Caring Teachers",
  description:
    "Passionate educators dedicated to nurturing confidence, creativity, and a lifelong love for learning in every child.",
};

export default function TeacherPage() {
  return (
    <>
      <PageHero
        title="Meet Our Caring Teachers"
        subtitle="Passionate educators dedicated to nurturing confidence, creativity, and a lifelong love for learning in every child."
        badge={img("nuP9Dc0UBcZJnkendwqsool2s.svg")}
        width={{ desktop: 595, tablet: 595, phone: "none" }}
        badgePlacement={{ left: "9%", top: "87%", width: 80 }}
        badgeDrift={{ x: 50, y: -20, duration: 6 }}
      />

      <section className={styles.team} aria-label="Teaching team">
        <div className={styles.grid}>
          {teachers.map((teacher, i) => (
            <Appear key={teacher.name} y={-30} delay={(i % 3) * 0.08} amount={0.1}>
              <TeacherCard teacher={teacher} />
            </Appear>
          ))}
        </div>
      </section>

      <WaveDivider variant="hill" />
      <CtaSection />
    </>
  );
}
