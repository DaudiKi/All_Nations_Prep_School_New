import Appear from "@/components/motion/Appear";
import Drift from "@/components/motion/Drift";
import SplitText from "@/components/motion/SplitText";
import Accordion from "@/components/ui/Accordion";
import { img } from "@/data/site";
import styles from "./BenefitSection.module.css";

/* The school's own values, in its own words. */
const pillars = [
  {
    title: "Christian character",
    body: "Worship, prayer and plain honesty are part of the ordinary school day — never an add-on.",
    color: "var(--fruity-green-20)",
  },
  {
    title: "Teamwork & diversity",
    body: "Children come to us from many homes and backgrounds. Here they learn to work together, and that difference is welcome.",
    color: "var(--blue-sky-20)",
  },
  {
    title: "Accountability & excellence",
    body: "We hold ourselves to every child's progress, and we tell you honestly how your child is doing.",
    color: "var(--yellow-banana-20)",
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
            {/* The butterfly perches on the photo's top-left corner. */}
            <Drift
              className={styles.blob}
              src={img("V8Ciw8C0BcGO2x1YoGeJ1H27TP8.png")}
              to={{ x: -25, y: 15, scale: 0.8 }}
            />
          </Appear>

          <div className={styles.text}>
            <div className={styles.textTop}>
              <SplitText
                as="h2"
                className={`t-h2 ta-start ${styles.heading}`}
                text="Holistic education, in a safe and God-fearing place"
              />
              <Appear y={30} delay={0.1}>
                <p className="t-body">
                  We teach the whole child — mind, body, character and faith. From Daycare through
                  Kindergarten to Primary, children are known by name, kept safe, and given room to
                  explore, ask and try.
                </p>
              </Appear>
            </div>

            <Appear className={styles.features} y={30} delay={0.15}>
              <div className={styles.feature}>
                <span className={styles.featureIcon}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/brand/icons/children-inky-banana.svg" alt="" />
                </span>
                <h5 className="t-h5">Children of every background</h5>
                <p className="t-small">
                  Diversity and teamwork are in our name, and in the way every class is run.
                </p>
              </div>
              <div className={styles.feature}>
                <span className={styles.featureIcon}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/brand/icons/puzzle-inky-banana.svg" alt="" />
                </span>
                <h5 className="t-h5">Innovativeness</h5>
                <p className="t-small">
                  We look for the way in that works for each child, not the one that suits us.
                </p>
              </div>
            </Appear>
          </div>
        </div>

        <div className={styles.block} data-reverse="true">
          <Appear className={styles.text} y={30}>
            <SplitText
              as="h2"
              className={`t-h2 ta-start ${styles.heading}`}
              text="What we hold ourselves to"
            />
            <Accordion items={pillars} />
          </Appear>

          <Appear className={styles.media} y={30} delay={0.1}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={img("AgadltgZTI3Y65hDroldEw7rMM.png")} alt="" />
            {/* The sticks sit just under the photo's bottom-right corner. */}
            <Drift
              className={styles.confetti}
              src={img("5YYFGfzRc2yeu7uuMw0Xyodz2Xg.png")}
              to={{ x: -25, y: 15, scale: 0.8 }}
            />
          </Appear>
        </div>

      </div>
    </section>
  );
}
