import Appear from "@/components/motion/Appear";
import Drift from "@/components/motion/Drift";
import SplitText from "@/components/motion/SplitText";
import { gallery } from "@/data/content";
import styles from "./GallerySection.module.css";

/**
 * "Moments of Joy & Learning" — the mosaic of photographs. Every tile rises
 * 30px into place as the section scrolls into view.
 */
export default function GallerySection() {
  const [a, b, c, d, e, f, g, h] = gallery.images;

  const tile = (src: string, className: string, delay: number) => (
    <Appear className={`${styles.tile} ${className}`} y={30} delay={delay} amount={0.05}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt="Children learning and playing at All Nations Prep School" />
    </Appear>
  );

  return (
    <section className={styles.section} aria-label="Image gallery">
      <div className={styles.container}>
<Drift
          className={styles.markLeft}
          src={gallery.logoLeft}
          to={{ y: -50, scale: 0.8 }}
          duration={5}
        />
        <Drift
          className={styles.markRight}
          src={gallery.logoRight}
          to={{ y: 50 }}
          duration={5}
        />

        <SplitText as="h2" className={`t-h2 ${styles.title}`} text={gallery.title} />

        <div className={styles.group}>
          <div className={styles.left}>
            <div className={styles.leftTop}>
              <div className={styles.quad}>
                {tile(a, styles.span2, 0)}
                {tile(b, "", 0.06)}
                {tile(c, "", 0.12)}
              </div>
              {tile(d, styles.tall, 0.18)}
            </div>
            {tile(e, styles.wide, 0.24)}
          </div>

          <div className={styles.right}>
            {tile(f, styles.rightTall, 0.3)}
            {tile(g, "", 0.36)}
            {tile(h, styles.span2, 0.42)}
          </div>
        </div>
      </div>
    </section>
  );
}
