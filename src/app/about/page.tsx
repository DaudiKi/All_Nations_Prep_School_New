import type { Metadata } from "next";
import Appear from "@/components/motion/Appear";
import SplitText from "@/components/motion/SplitText";
import CtaSection from "@/components/sections/CtaSection";
import GallerySection from "@/components/sections/GallerySection";
import PageHero from "@/components/sections/PageHero";
import TeacherSection from "@/components/sections/TeacherSection";
import WaveDivider from "@/components/sections/WaveDivider";
import DashedGrid from "@/components/ui/DashedGrid";
import SkillBar from "@/components/ui/SkillBar";
import { facilities, skills } from "@/data/content";
import { FRAMER } from "@/data/site";
import styles from "./about.module.css";

export const metadata: Metadata = {
  title: "About Bloomy",
  description:
    "A place where little minds grow, explore, and shine in a safe, nurturing environment filled with creativity, joy, and endless learning opportunities.",
};

const values = [
  {
    title: "Mission",
    body: "To provide a nurturing environment where every child develops confidence, creativity, and a lifelong love for learning.",
    icon: `${FRAMER}/zJw4bot23FjzxfmsFS0QymU9dnA.svg`,
  },
  {
    title: "Vision",
    body: "To inspire young learners to grow into confident, curious, compassionate, and capable individuals ready for the future.",
    icon: `${FRAMER}/k1aIviXPJTFgIol5ErwJHE2OSfs.png`,
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="About Bloomy"
        subtitle="A place where little minds grow, explore, and shine in a safe, nurturing environment filled with creativity, joy, and endless learning opportunities."
        badge={`${FRAMER}/qokiwbPGcxB1StRVyzlM78958g.png`}
      />

      <section className={styles.story} aria-label="Our story">
        <div className={styles.storyInner}>
          <div className={styles.storyTop}>
            <Appear className={styles.storyContent} y={30}>
              <div className={styles.storyText}>
                <SplitText
                  as="h2"
                  className={`t-h2 ta-start ${styles.storyHeading}`}
                  text="CONFIDENT BEGINNINGS FOR EVERY CHILD"
                />
                <p className="t-body">
                  We provide a safe, nurturing environment where children build confidence, explore
                  their curiosity, and develop essential skills during their most important early
                  years.
                </p>
              </div>

              <div className={styles.skills}>
                {skills.map((skill) => (
                  <SkillBar key={skill.label} label={skill.label} value={skill.value} />
                ))}
              </div>
            </Appear>

            <Appear className={styles.storyMedia} y={30} delay={0.1}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`${FRAMER}/UDdfush8xUxfsjTrukqKN5gVKU.png`} alt="" />
            </Appear>
          </div>

          <div className={styles.values}>
            {values.map((value, i) => (
              <Appear className={styles.value} key={value.title} y={30} delay={i * 0.1}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className={styles.valueIcon} src={value.icon} alt="" />
                <div className={styles.valueText}>
                  <h2 className="t-h2 ta-start">{value.title}</h2>
                  <p className="t-body">{value.body}</p>
                </div>
                <span className={styles.valueRule} aria-hidden="true" />
              </Appear>
            ))}
          </div>
        </div>
      </section>

      <WaveDivider variant="grass" duration={56} />

      <section className={styles.facilities} aria-label="Our values">
        <div className={styles.facilitiesInner}>
          <SplitText as="h2" className="t-h2" text="A Safe & Happy Learning Environment" />
          <div className={styles.facilityGrid}>
            {facilities.map((item, i) => (
              <Appear key={item.title} y={30} delay={i * 0.08} amount={0.1}>
                <article className={styles.facility} style={{ backgroundColor: item.bg }}>
                  <DashedGrid radius={12} rows={3} columns={5} color="rgba(0, 0, 0, 0.07)" />
                  <div className={styles.facilityMedia}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={item.image} alt={item.title} />
                  </div>
                  <div className={styles.facilityText}>
                    <h5 className="t-h5">{item.title}</h5>
                    <p className="t-small">{item.body}</p>
                  </div>
                </article>
              </Appear>
            ))}
          </div>
        </div>
      </section>

      <TeacherSection />
      <WaveDivider variant="cloud" duration={48} background="var(--c-cream)" />

      <GallerySection />
      <WaveDivider variant="hill" duration={60} />

      <CtaSection />
    </>
  );
}
