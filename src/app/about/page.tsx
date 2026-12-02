import type { Metadata } from "next";
import Appear from "@/components/motion/Appear";
import SplitText from "@/components/motion/SplitText";
import CtaSection from "@/components/sections/CtaSection";
import GallerySection from "@/components/sections/GallerySection";
import PageHero from "@/components/sections/PageHero";
import TeacherSection from "@/components/sections/TeacherSection";
import WaveDivider from "@/components/sections/WaveDivider";
import DashedBorderOverlay from "@/components/ui/DashedBorderOverlay";
import SkillBar from "@/components/ui/SkillBar";
import Ticker from "@/components/ui/Ticker";
import { facilities, skills } from "@/data/content";
import { img } from "@/data/site";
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
    icon: img("zJw4bot23FjzxfmsFS0QymU9dnA.svg"),
  },
  {
    title: "Vision",
    body: "To inspire young learners to grow into confident, curious, compassionate, and capable individuals ready for the future.",
    icon: img("k1aIviXPJTFgIol5ErwJHE2OSfs.png"),
  },
];

/** Facility cards step left, centre, right as they pin one after another. */
const FACILITY_ROWS = [styles.rowStart, styles.rowCentre, styles.rowEnd];

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="About Bloomy"
        subtitle="A place where little minds grow, explore, and shine in a safe, nurturing environment filled with creativity, joy, and endless learning opportunities."
        badge={img("qokiwbPGcxB1StRVyzlM78958g.png")}
        width={{ desktop: 680, tablet: 680, phone: 301 }}
        badgePlacement={{ left: "89%", bottom: "0px", width: 80, anchor: "bottom" }}
        badgeDrift={{ x: 25, y: -25, duration: 5 }}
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
                  <SkillBar
                    key={skill.label}
                    label={skill.label}
                    value={skill.value}
                    color={skill.color}
                  />
                ))}
              </div>
            </Appear>

            <Appear className={styles.storyMedia} y={30} delay={0.1}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={img("UDdfush8xUxfsjTrukqKN5gVKU.png")} alt="" />
            </Appear>
          </div>

          {/* Mission and Vision share one lilac card, split by a dashed rule. */}
          <Appear className={styles.values} y={30} amount={0.3}>
            <DashedBorderOverlay
              borderColor="var(--c-purple)"
              borderRadius={16}
              borderWidth={2}
              speed={0.4}
            />
            <div className={styles.value}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className={styles.valueIcon} src={values[0].icon} alt="" />
              <div className={styles.valueText}>
                <h2 className="t-h2 ta-start">{values[0].title}</h2>
                <p className="t-body">{values[0].body}</p>
              </div>
            </div>

            <div className={styles.valueRuleV}>
              <Ticker direction="vertical" velocity={20} gap={4} repeat={48}>
                <span className={styles.dashV} />
              </Ticker>
            </div>
            <div className={styles.valueRuleH}>
              <Ticker direction="horizontal" velocity={20} gap={4} repeat={48}>
                <span className={styles.dashH} />
              </Ticker>
            </div>

            <div className={styles.value}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className={styles.valueIcon} src={values[1].icon} alt="" />
              <div className={styles.valueText}>
                <h2 className="t-h2 ta-start">{values[1].title}</h2>
                <p className="t-body">{values[1].body}</p>
              </div>
            </div>
          </Appear>
        </div>
      </section>

      <WaveDivider variant="grass" />

      <section className={styles.facilities} aria-label="Our values">
        <div className={styles.facilitiesInner}>
          <SplitText as="h2" className="t-h2" text="A Safe & Happy Learning Environment" />

          <div className={styles.facilityStack}>
            {facilities.map((item, i) => (
              <div className={`${styles.facilityRow} ${FACILITY_ROWS[i]}`} key={item.title}>
                <Appear className={styles.facilitySlot} y={30} delay={i * 0.08} amount={0.1}>
                  <article className={styles.facility} style={{ backgroundColor: item.bg }}>
                    <DashedBorderOverlay
                      borderColor={item.accent}
                      borderRadius={12}
                      borderWidth={2}
                      speed={0.4}
                    />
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
              </div>
            ))}
          </div>
        </div>
      </section>

      <TeacherSection />
      <WaveDivider variant="cloud" background="var(--c-cream)" />

      <GallerySection />
      <WaveDivider variant="hill" />

      <CtaSection />
    </>
  );
}
