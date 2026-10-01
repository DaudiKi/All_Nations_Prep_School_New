import Appear from "@/components/motion/Appear";
import SplitText from "@/components/motion/SplitText";
import Button from "@/components/ui/Button";
import { FRAMER } from "@/data/site";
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
              text="Where Little Minds Bloom & Grow"
              trigger="load"
              delay={0.15}
              stagger={0.02}
            />
            <Appear trigger="load" y={30} delay={0.6}>
              <p className={`t-body ${styles.lede}`}>
                A joyful and nurturing environment where children learn, play, and build a strong
                foundation for their future.
              </p>
            </Appear>
          </div>

          <Appear trigger="load" y={30} delay={0.8} className={styles.buttons}>
            <Button href="/contact" label="Reserve A Seat" />
            <Button href="/programs" label="Explore Our Programs" variant="outline" />
          </Appear>

          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className={styles.float1} src={`${FRAMER}/ZaLMDgN6k7kTVB54H7bLOLF0.png`} alt="" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className={styles.float2} src={`${FRAMER}/B0kvQQIlK5XgY1Uw9rt6dIclw.png`} alt="" />
        </div>

        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className={styles.art} src={`${FRAMER}/nbtUr5ftMaQkhNIhh10G8zIoN8.png`} alt="" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className={styles.float3} src={`${FRAMER}/R1k7Vfbt9pB7oES03zFmWRM9tmQ.svg`} alt="" />
      </div>
    </section>
  );
}
