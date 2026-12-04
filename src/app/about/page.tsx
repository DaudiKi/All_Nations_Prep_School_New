import type { Metadata } from "next";
import Appear from "@/components/motion/Appear";
import SplitText from "@/components/motion/SplitText";
import CtaSection from "@/components/sections/CtaSection";
import GallerySection from "@/components/sections/GallerySection";
import PageHero from "@/components/sections/PageHero";
import TeacherSection from "@/components/sections/TeacherSection";
import WaveDivider from "@/components/sections/WaveDivider";
import DashedBorderOverlay from "@/components/ui/DashedBorderOverlay";
import Ticker from "@/components/ui/Ticker";
import { sectionCards, valuePills } from "@/data/content";
import { img, logoStory, site } from "@/data/site";
import styles from "./about.module.css";

export const metadata: Metadata = {
  title: "About us",
  description: site.vision,
};

/* Mission and vision, quoted from the brand book. */
const statements = [
  { title: "Mission", body: site.mission, icon: "/brand/icons/children-inky-banana.svg" },
  { title: "Vision", body: site.vision, icon: "/brand/icons/lightbulb-inky-banana.svg" },
];

/** Section cards step left, centre, right as they pin one after another. */
const FACILITY_ROWS = [styles.rowStart, styles.rowCentre, styles.rowEnd];

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="About Us"
        subtitle={site.vision}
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
                  text="A school for children of every background"
                />
                <p className="t-body">
                  All Nations Prep School is a Daycare, Kindergarten and Primary school in Kira
                  Town, Kampala. Our name is our promise: children come to us from many homes and
                  many backgrounds, and every one of them is taught, known and cared for here.
                </p>
              </div>

              <div className={styles.values5}>
                <p className="t-tiny">Our values</p>
                <ul className={styles.pills}>
                  {valuePills.map((value) => (
                    <li className={styles.pill} key={value.label} data-tone={value.tone}>
                      {value.label}
                    </li>
                  ))}
                </ul>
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
              borderColor="var(--blue-sky)"
              borderRadius={16}
              borderWidth={2}
              speed={0.4}
            />
            <div className={styles.value}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className={styles.valueIcon} src={statements[0].icon} alt="" />
              <div className={styles.valueText}>
                <h2 className="t-h2 ta-start">{statements[0].title}</h2>
                <p className="t-body">{statements[0].body}</p>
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
              <img className={styles.valueIcon} src={statements[1].icon} alt="" />
              <div className={styles.valueText}>
                <h2 className="t-h2 ta-start">{statements[1].title}</h2>
                <p className="t-body">{statements[1].body}</p>
              </div>
            </div>
          </Appear>
        </div>
      </section>

      <WaveDivider variant="cloudWhite" />

      <section className={styles.facilities} aria-label="Our sections">
        <div className={styles.facilitiesInner}>
          <SplitText as="h2" className="t-h2" text="Daycare, Kindergarten & Primary" />

          <div className={styles.facilityStack}>
            {sectionCards.map((item, i) => (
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

      <section className={styles.logoStory} aria-label="Our logo">
        <div className={styles.logoStoryInner}>
          <Appear className={styles.logoStoryMedia} y={30}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/secondary-logo-inky-banana.svg" alt="The All Nations Prep School logo" />
          </Appear>
          <Appear className={styles.logoStoryText} y={30} delay={0.1}>
            <SplitText as="h2" className={`t-h2 ta-start`} text="The story in our logo" />
            <ul className={styles.logoStoryList}>
              {logoStory.map((line) => (
                <li className="t-body" key={line}>
                  {line}
                </li>
              ))}
            </ul>
          </Appear>
        </div>
      </section>

      <TeacherSection />
      <WaveDivider variant="cloudWhite" background="var(--c-cream)" />

      <GallerySection />
      <WaveDivider variant="cloud" />

      <CtaSection />
    </>
  );
}
