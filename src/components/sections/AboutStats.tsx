import Appear from "@/components/motion/Appear";
import SplitText from "@/components/motion/SplitText";
import Counter from "@/components/ui/Counter";
import { CertificateIcon } from "@/components/ui/Icons";
import { FRAMER } from "@/data/site";
import styles from "./AboutStats.module.css";

const StatCard = ({
  to,
  suffix,
  label,
  illustration,
}: {
  to: number;
  suffix: string;
  label: string;
  illustration: string;
}) => (
  <div className={styles.statGroup}>
    <div className={styles.statCard}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className={styles.statBg} src={`${FRAMER}/fSFfemaYzfOCuJCFaAXlmrf8SA.png`} alt="" />
      <span className={styles.statIcon}>
        <CertificateIcon />
      </span>
      <div className={styles.statText}>
        <p className={`t-h2 ${styles.statNumber}`}>
          <Counter to={to} suffix={suffix} />
        </p>
        <p className="t-body">{label}</p>
      </div>
    </div>
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img className={styles.statArt} src={illustration} alt="" />
  </div>
);

/**
 * "A Place Where Little Dreams Begin" — the intro panel with the two
 * illustrated statistic cards either side of the central photograph.
 */
export default function AboutStats() {
  return (
    <section className={styles.section} aria-label="About Bloomy">
      <div className={styles.container}>
        <div className={styles.title}>
          <SplitText as="h2" className={`t-h2 ${styles.heading}`} text="A Place Where Little Dreams Begin" />
          <Appear y={30} delay={0.1}>
            <p className={`t-body ${styles.lede}`}>
              Bloomy is a warm and nurturing kindergarten dedicated to helping children grow
              academically, socially, and emotionally.
            </p>
          </Appear>
        </div>

        <Appear className={styles.panelWrap} y={30}>
          <div className={styles.panel}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className={styles.panelBg} src={`${FRAMER}/icqx0grmVS5Hdk8dRnZk77ZrBI.png`} alt="" />

            <StatCard
              to={15}
              suffix="+"
              label="Years of Excellence"
              illustration={`${FRAMER}/UfE5kMk7yunMK7vA3kqT3Rua7hI.png`}
            />

            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className={styles.centreArt} src={`${FRAMER}/aZmSKaTDGnzLSsetY2OVijtMH8.png`} alt="" />

            <StatCard
              to={2}
              suffix="k+"
              label="Happy Students"
              illustration={`${FRAMER}/HUWblIbnBeTTBS3qkgYdUXpZxQ.png`}
            />
          </div>

          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className={styles.deco1} src={`${FRAMER}/qBmY3JaYy9zp7z4moB38kL0hGo.png`} alt="" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className={styles.deco2} src={`${FRAMER}/0mOuRBxsXQ3DUi47WJAsPsvML4.png`} alt="" />
        </Appear>
      </div>
    </section>
  );
}
