import HideFooter from "@/components/chrome/HideFooter";
import Appear from "@/components/motion/Appear";
import Button from "@/components/ui/Button";
import { img } from "@/data/site";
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
          <img src={img("6e8x7a5Fi2RcviMwpEKBg6gu9XY.svg")} alt="404" />
        </Appear>

        <Appear trigger="load" y={30} delay={0.4} className={styles.title}>
          <div className={styles.row}>
            <p className="t-h1 ta-start">Oops!</p>
            <div className={styles.text}>
              <h1 className="t-h3">Page Not Found</h1>
              <p className="t-body">
                This page may have been moved or removed, or the link may be wrong. Head back to
                the home page, or ring the school on +256 779 537 303.
              </p>
              <Button href="/" label="Back to home" />
            </div>
          </div>
        </Appear>
      </div>

      <div className={styles.rule} aria-hidden="true" />
    </section>
  );
}
