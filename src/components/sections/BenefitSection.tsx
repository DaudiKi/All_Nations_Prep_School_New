import Appear from "@/components/motion/Appear";
import Drift from "@/components/motion/Drift";
import SplitText from "@/components/motion/SplitText";
import Accordion from "@/components/ui/Accordion";
import { img } from "@/data/site";
import styles from "./BenefitSection.module.css";

const pillars = [
  {
    title: "Early Learning Programs",
    body: "Structured activities designed to develop essential academic and social skills.",
    color: "var(--c-green)",
  },
  {
    title: "Safe & Supportive Environment",
    body: "A secure, caring campus where every child is seen, heard, and encouraged.",
    color: "var(--c-purple)",
  },
  {
    title: "Child-Centered Approach",
    body: "Learning shaped around each child’s pace, curiosity, and personality.",
    color: "var(--c-amber)",
  },
];

/**
 * Two alternating feature blocks: the illustrated promise, then the
 * accordion of the three pillars.
 */
export default function BenefitSection() {
  return (
    <section className={styles.section} aria-label="Benefits">
      <div className={styles.container}>
        <div className={styles.block}>
          <Appear className={styles.media} y={30}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={img("9HX1CNsxDla7wAvIpFX7MgAC74.png")} alt="" />
          </Appear>

          <div className={styles.text}>
            <div className={styles.textTop}>
              <SplitText
                as="h2"
                className={`t-h2 ta-start ${styles.heading}`}
                text="Building bright futures through joyful learning"
              />
              <Appear y={30} delay={0.1}>
                <p className="t-body">
                  At Bloomy, we create a safe, inspiring, and playful environment where children grow
                  with confidence. Our programs are designed to nurture creativity, &amp; emotional
                  development all while making learning fun.
                </p>
              </Appear>
            </div>

            <Appear className={styles.features} y={30} delay={0.15}>
              <div className={styles.feature}>
                <h5 className="t-h5">👩‍🏫</h5>
                <h5 className="t-h5">Experienced Educators</h5>
                <p className="t-small">Certified teachers focused on every child’s growth.</p>
              </div>
              <div className={styles.feature}>
                <h5 className="t-h5">🎨</h5>
                <h5 className="t-h5">Play-Based Learning</h5>
                <p className="t-small">Structured learning blended with creative play.</p>
              </div>
            </Appear>
          </div>
        </div>

        <div className={styles.block} data-reverse="true">
          <Appear className={styles.text} y={30}>
            <SplitText
              as="h2"
              className={`t-h2 ta-start ${styles.heading}`}
              text="A foundation built for bright beginnings"
            />
            <Accordion items={pillars} />
          </Appear>

          <Appear className={styles.media} y={30} delay={0.1}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={img("AgadltgZTI3Y65hDroldEw7rMM.png")} alt="" />
          </Appear>
        </div>

        {/* The paint blob top-left and the confetti spilling off the bottom-right. */}
        <Drift
          className={styles.blob}
          src={img("V8Ciw8C0BcGO2x1YoGeJ1H27TP8.png")}
          to={{ x: -25, y: 15, scale: 0.8 }}
        />
        <Drift
          className={styles.confetti}
          src={img("5YYFGfzRc2yeu7uuMw0Xyodz2Xg.png")}
          to={{ x: -25, y: 15, scale: 0.8 }}
        />
      </div>
    </section>
  );
}
