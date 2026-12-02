import Appear from "@/components/motion/Appear";
import Drift from "@/components/motion/Drift";
import SplitText from "@/components/motion/SplitText";
import Button from "@/components/ui/Button";
import { img, site } from "@/data/site";
import styles from "./HomeHero.module.css";

/**
 * The landing hero.
 *
 * On load: the headline flips in letter by letter from rotateY(90deg), the
 * supporting line rises at 0.6s, the buttons at 0.8s — the same cascade as the
 * header dropping in above them.
 */
export default function HomeHero() {
  return (
    <section className={styles.hero} aria-label="Welcome">
      <div className={styles.container}>
        <div className={styles.content}>
          <div className={styles.titleWrap}>
            <SplitText
              as="h1"
              className={`t-h1 ta-start ${styles.title}`}
              text="Train up a child in the way to go"
              trigger="load"
            />
            <Appear trigger="load" y={30} delay={0.6}>
              <p className={`t-body ${styles.lede}`}>{site.vision}</p>
            </Appear>
          </div>

          <Appear trigger="load" y={30} delay={0.8} className={styles.buttons}>
            <Button href="/contact" label="Talk to us" />
            <Button href="/programs" label="Our sections" variant="outline" />
          </Appear>

          {/* The pencil and the sparkle bob around the headline forever. */}
          <Drift
            className={styles.float1}
            src={img("ZaLMDgN6k7kTVB54H7bLOLF0.png")}
            to={{ x: -25, y: 15, scale: 1 }}
          />
          <Drift
            className={styles.float2}
            src={img("B0kvQQIlK5XgY1Uw9rt6dIclw.png")}
            to={{ x: 0, y: 15, scale: 0.8 }}
          />
        </div>

        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className={styles.art} src={img("nbtUr5ftMaQkhNIhh10G8zIoN8.png")} alt="" />

        {/* The starburst and the blue flower spin; the scribble pulses. */}
        <Drift
          className={styles.float3}
          src={img("R1k7Vfbt9pB7oES03zFmWRM9tmQ.svg")}
          to={{ rotate: 360 }}
          mode="loop"
        />
        <Drift
          className={styles.scribble}
          src="/img/deco-scribble.svg"
          from={{ rotate: -4, scale: 1 }}
          to={{ rotate: 0, scale: 1.1 }}
          duration={1.5}
        />
        <Drift
          className={styles.badge}
          src="/img/deco-badge.svg"
          to={{ rotate: 360 }}
          mode="loop"
        />
      </div>
    </section>
  );
}
