import Appear from "@/components/motion/Appear";
import Drift from "@/components/motion/Drift";
import SplitText from "@/components/motion/SplitText";
import Button from "@/components/ui/Button";
import { img } from "@/data/site";
import styles from "./CtaSection.module.css";

/**
 * "Give Your Child a Bright Beginning" — the enrolment call to action that
 * closes every page. The card scales up from 0.9 as it enters the viewport.
 */
export default function CtaSection() {
  return (
    <section className={styles.section} aria-label="Call to action">
      <Appear className={styles.container} y={30} scale={0.9} duration={0.8}>
        <div className={styles.card}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className={styles.cardBg} src={img("5VGBx6yTjHgUVu1aVYI4E4mY.png")} alt="" />

          <div className={styles.inner}>
            <Appear className={styles.content} y={30} delay={0.1}>
              <div className={styles.titleBlock}>
                <p className="t-label" style={{ color: "var(--c-black)" }}>
                  Let’s Connect
                </p>
                <SplitText as="h2" className={`t-h2 ta-start ${styles.title}`} text="Give Your Child a Bright Beginning" />
              </div>
              <p className={styles.lede}>
                Looking to give your child a joyful and nurturing start? Bloomy is now enrolling for
                the upcoming academic session!
              </p>
              <Button href="/contact" label="Enroll Your Child" />
            </Appear>
          </div>

          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className={styles.kid} src={img("PzxjtzFXPwAoVTJi8QORcFDRw.png")} alt="" />
<Drift
            className={styles.sparkle}
            src={img("0mOuRBxsXQ3DUi47WJAsPsvML4.png")}
            to={{ y: 15, scale: 0.8 }}
            duration={5}
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className={styles.corner} src={img("rTmLCEcl14z55LSISRGyNm8aoIg.png")} alt="" />
        </div>
      </Appear>
    </section>
  );
}
