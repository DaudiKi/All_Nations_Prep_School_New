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
          <div className={styles.inner}>
            {/*
              The lilac shape with its diagonal edge backs the inner 83% block,
              which the card pushes to the right — not the whole card. Putting it
              on the card stretched the diagonal across the full width.
            */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className={styles.innerBg} src={img("5VGBx6yTjHgUVu1aVYI4E4mY.png")} alt="" />

            <Appear className={styles.content} y={30} delay={0.1}>
              {/* The label, heading and lede sit together at 16px; only the
                  button is 40px away. */}
              <div className={styles.copy}>
                <div className={styles.titleBlock}>
                  <p className={`t-body-lg ${styles.label}`}>Come and see us</p>
                  <SplitText as="h2" className={`t-h2 ta-start ${styles.title}`} text="Bring your child to All Nations" />
                </div>
                <p className={`t-small ${styles.lede}`}>
                  Write to us, call us, or visit the school at Kasangati – Namugongo Road in Kira
                  Town. We would be glad to show you round and answer your questions.
                </p>
              </div>
              <Button href="/contact" label="Talk to us" variant="white" />
            </Appear>

            {/* The export anchors all three to the inner block, not the card:
                the girl's left: -142px is measured from there. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className={styles.kid} src={img("PzxjtzFXPwAoVTJi8QORcFDRw.png")} alt="" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className={styles.corner} src={img("rTmLCEcl14z55LSISRGyNm8aoIg.png")} alt="" />
            <Drift
              className={styles.sparkle}
              src={img("0mOuRBxsXQ3DUi47WJAsPsvML4.png")}
              to={{ y: 15, scale: 0.8 }}
              duration={5}
            />
          </div>

        </div>
      </Appear>
    </section>
  );
}
