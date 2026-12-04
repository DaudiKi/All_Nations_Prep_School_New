import Appear from "@/components/motion/Appear";
import Drift from "@/components/motion/Drift";
import SplitText from "@/components/motion/SplitText";
import Counter from "@/components/ui/Counter";
import { CertificateIcon } from "@/components/ui/Icons";
import { img, site } from "@/data/site";
import styles from "./AboutStats.module.css";

/**
 * One statistic: a card whose dashed-outlined artwork is its background,
 * overlapping the left edge of the photograph beside it.
 */
const Stat = ({
  to,
  suffix,
  label,
  photo,
  gap = false,
}: {
  to: number;
  suffix: string;
  label: string;
  photo: string;
  gap?: boolean;
}) => (
  <div className={styles.half} data-gap={gap ? "true" : "false"}>
    <div className={styles.card}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className={styles.cardBg} src={img("fSFfemaYzfOCuJCFaAXlmrf8SA.png")} alt="" />
      <span className={styles.icon}>
        <CertificateIcon />
      </span>
      <div className={styles.text}>
        <p className={`t-h2 ${styles.number}`}>
          <Counter to={to} suffix={suffix} />
        </p>
        <p className="t-body">{label}</p>
      </div>
    </div>
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img className={styles.photo} src={photo} alt="" />
  </div>
);

/**
 * The welcome, the vision, then the illustrated panel
 * carrying the two statistics.
 */
export default function AboutStats() {
  return (
    <section className={styles.section} aria-label="About the school">
      <div className={styles.container}>
        <div className={styles.title}>
          <SplitText as="h2" className={`t-h2 ${styles.heading}`} text="Welcome to All Nations Prep School" />
          <Appear y={30} delay={0.1}>
            <p className={`t-body ${styles.lede}`}>{site.vision}</p>
          </Appear>
        </div>

        <Appear className={styles.panelWrap} y={30}>
          <div className={styles.panel}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className={styles.panelBg} src={img("icqx0grmVS5Hdk8dRnZk77ZrBI.png")} alt="" />
            <Stat
              to={3}
              suffix=""
              label="Sections of the school"
              photo={img("UfE5kMk7yunMK7vA3kqT3Rua7hI.png")}
            />
            <Stat
              to={5}
              suffix=""
              label="Values we live by"
              photo={img("HUWblIbnBeTTBS3qkgYdUXpZxQ.png")}
              gap
            />

            {/* The confetti is anchored to the blob's top-left corner, so it lives
                inside the panel: its offsets are measured from there. */}
            <Drift
              className={styles.confetti}
              src={img("aZmSKaTDGnzLSsetY2OVijtMH8.png")}
              to={{ x: 0, y: 15, scale: 0.8 }}
            />
          </div>
        </Appear>

        {/* The bird and the sun, each bobbing on its own ten-second loop. */}
        <span className={styles.birdSlot}>
          <Drift
            className={styles.deco}
            src={img("qBmY3JaYy9zp7z4moB38kL0hGo.png")}
            to={{ x: 25, y: 15, scale: 0.8 }}
          />
        </span>
        <Drift
          className={styles.sun}
          src={img("0mOuRBxsXQ3DUi47WJAsPsvML4.png")}
          to={{ x: 0, y: 15, scale: 0.8 }}
        />
      </div>
    </section>
  );
}
