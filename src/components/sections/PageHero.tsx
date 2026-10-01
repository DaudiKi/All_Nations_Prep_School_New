import Appear from "@/components/motion/Appear";
import SplitText from "@/components/motion/SplitText";
import { FRAMER } from "@/data/site";
import styles from "./PageHero.module.css";

type PageHeroProps = {
  title: string;
  subtitle?: string;
  /** Small illustrated badge that floats near the bottom-left of the hero. */
  badge?: string;
  /** Narrow heroes (programme / blog detail) drop the subtitle column width. */
  narrow?: boolean;
};

/**
 * The inner-page hero: a wide pastel wave anchored to the bottom, a floating
 * illustrated badge, and a centred headline that flips in letter by letter.
 */
export default function PageHero({ title, subtitle, badge, narrow = false }: PageHeroProps) {
  return (
    <section className={styles.hero} aria-label={title}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className={styles.wave} src={`${FRAMER}/dz6Ml4S5L8BHYhKzmPHcFBp0.png`} alt="" />

      {badge ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img className={styles.badge} src={badge} alt="" />
      ) : null}

      <div className={styles.container} data-narrow={narrow ? "true" : "false"}>
        <SplitText as="h1" className={`t-h1 ${styles.title}`} text={title} trigger="load" delay={0.15} />
        {subtitle ? (
          <Appear trigger="load" y={30} delay={0.6}>
            <p className={`t-body ${styles.subtitle}`}>{subtitle}</p>
          </Appear>
        ) : null}
      </div>
    </section>
  );
}
