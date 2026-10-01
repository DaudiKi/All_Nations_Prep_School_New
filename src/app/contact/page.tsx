import type { Metadata } from "next";
import Appear from "@/components/motion/Appear";
import SplitText from "@/components/motion/SplitText";
import ContactForm from "@/components/sections/ContactForm";
import CtaSection from "@/components/sections/CtaSection";
import PageHero from "@/components/sections/PageHero";
import WaveDivider from "@/components/sections/WaveDivider";
import Button from "@/components/ui/Button";
import { FRAMER, site } from "@/data/site";
import styles from "./contact.module.css";

export const metadata: Metadata = {
  title: "Contact Bloomy",
  description:
    "We’d love to hear from you and help you start your child’s joyful learning journey with Bloomy.",
};

const helpCards = [
  {
    title: "Admissions Support",
    body: "Need help choosing the right program? Our team is happy to guide you through admissions.",
    image: `${FRAMER}/3sNZEXpw37aMPQpGsC5MY6GDplU.png`,
    bg: "var(--c-mint)",
  },
  {
    title: "Get In Touch",
    body: "Have questions about programs, schedules, or facilities? Reach out anytime for expert guidance.",
    image: `${FRAMER}/4LBkfXTwLTZlJJkiPKZ6sG6LS4.png`,
    bg: "var(--c-sand)",
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Contact Bloomy"
        subtitle="We’d love to hear from you and help you start your child’s joyful learning journey with Bloomy."
        badge={`${FRAMER}/xarCGu0Sc24tclIratOx58Dw.svg`}
      />

      <section className={styles.formSection} aria-label="Contact form">
        <div className={styles.formInner}>
          <div className={styles.formHead}>
            <p className="t-label" style={{ color: "var(--c-black)" }}>
              Contact Bloomy
            </p>
            <SplitText as="h2" className="t-h2" text="Send Us a Message" />
          </div>

          <Appear className={styles.formWrap} y={30}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className={styles.formImage}
              src={`${FRAMER}/yvQN7Oiy0fncaHaiHapOtzqbZs.png`}
              alt="Two children building towers with colorful wooden blocks"
            />
            <div className={styles.formBody}>
              <ContactForm />
            </div>
          </Appear>

          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className={styles.formWave} src={`${FRAMER}/4XUVsQ3V5ZEJcwfUiGqFHS2fpdE.svg`} alt="" />
        </div>
      </section>

      <WaveDivider variant="grass" duration={56} />

      <section className={styles.help} aria-label="Ways to reach us">
        <div className={styles.helpInner}>
          <Appear className={styles.helpIntro} y={30}>
            <SplitText as="h2" className={`t-h2 ta-start ${styles.helpTitle}`} text="Here To Help!" />
            <p className="t-body">
              Have questions about admissions, programs, or enrollment? Our friendly team is always
              ready to assist you.
            </p>
            <Button href={`tel:${site.phone}`} label="Call Us Now" />
          </Appear>

          <div className={styles.helpCards}>
            {helpCards.map((card, i) => (
              <Appear key={card.title} y={30} delay={i * 0.1} amount={0.1}>
                <article className={styles.helpCard} style={{ backgroundColor: card.bg }}>
                  <h4 className="t-h4">{card.title}</h4>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={card.image} alt="" />
                  <p className="t-small">{card.body}</p>
                </article>
              </Appear>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.map} aria-label="Find us">
        <div className={styles.mapWaveTop}>
          <WaveDivider variant="hill" flip duration={60} />
        </div>
        <iframe
          className={styles.mapFrame}
          title="Map showing the Bloomy campus"
          src="https://maps.google.com/maps?q=123%20Sunshine%20Street%2C%20New%20York%2C%20NY&output=embed"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
        <div className={styles.mapWaveBottom}>
          <WaveDivider variant="hill" duration={60} />
        </div>
      </section>

      <CtaSection />
    </>
  );
}
