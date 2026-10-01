import HideFooter from "@/components/chrome/HideFooter";
import Appear from "@/components/motion/Appear";
import Button from "@/components/ui/Button";
import { FRAMER } from "@/data/site";
import styles from "./NotFoundHero.module.css";

/**
 * The 404 screen: a peach full-height panel with the illustration scaling up
 * from 0.8, the copy rising beneath it, and a green rule along the bottom.
 */
export default function NotFoundHero() {
  return (
    <section className={styles.hero} aria-label="Page not found">
      <HideFooter />
      <div className={styles.container}>
        <Appear trigger="load" y={0} scale={0.8} duration={0.8} className={styles.image}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`${FRAMER}/6e8x7a5Fi2RcviMwpEKBg6gu9XY.svg`} alt="404" />
        </Appear>

        <Appear trigger="load" y={30} delay={0.4} className={styles.title}>
          <div className={styles.row}>
            <p className="t-h1 ta-start">Oops!</p>
            <div className={styles.text}>
              <h1 className="t-h3">Page Not Found</h1>
              <p className="t-body">
                Don&apos;t worry! The page may have been moved, deleted, or the link may be
                incorrect.
              </p>
              <Button href="/" label="Back to Home" />
            </div>
          </div>
        </Appear>
      </div>

      <div className={styles.rule} aria-hidden="true" />
    </section>
  );
}
