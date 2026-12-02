import type { Metadata } from "next";
import Appear from "@/components/motion/Appear";
import Drift from "@/components/motion/Drift";
import SplitText from "@/components/motion/SplitText";
import ContactForm from "@/components/sections/ContactForm";
import CtaSection from "@/components/sections/CtaSection";
import PageHero from "@/components/sections/PageHero";
import WaveDivider from "@/components/sections/WaveDivider";
import Button from "@/components/ui/Button";
import { img, site } from "@/data/site";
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
    image: img("3sNZEXpw37aMPQpGsC5MY6GDplU.png"),
    ratio: 1019 / 827,
  },
  {
    title: "Get In Touch",
    body: "Have questions about programs, schedules, or facilities? Reach out anytime for expert guidance.",
    image: img("4LBkfXTwLTZlJJkiPKZ6sG6LS4.png"),
    ratio: 1033 / 827,
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Contact Bloomy"
        subtitle="We’d love to hear from you and help you start your child’s joyful learning journey with Bloomy."
        badge={img("xarCGu0Sc24tclIratOx58Dw.svg")}
        width={{ desktop: "none" }}
        subtitleWidth={415}
        badgeDrift={{ x: 50, y: -20, duration: 6 }}
      />

      {/* ---- The enquiry form, inside its peach panel ---- */}
      <section className={styles.formSection} aria-label="Contact form">
        <div className={styles.panel}>
          <div className={styles.panelInner}>
            <Appear className={styles.formHead} y={30} amount={0}>
              <p className="t-label" style={{ color: "var(--c-black)" }}>
                Contact Bloomy
              </p>
              <SplitText as="h2" className="t-h2" text="Send Us a Message" />
            </Appear>

            <Appear className={styles.formCard} y={30} amount={0}>
              <div className={styles.formRow}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  className={styles.formImage}
                  src={img("yvQN7Oiy0fncaHaiHapOtzqbZs.png")}
                  alt="Two children building towers with colorful wooden blocks"
                />
                <div className={styles.formFrame}>
                  <ContactForm />
                </div>
              </div>
            </Appear>
          </div>

          {/* The paper plane drifting across the top-right of the panel. */}
          <Drift
            className={styles.plane}
            src={img("4XUVsQ3V5ZEJcwfUiGqFHS2fpdE.svg")}
            to={{ x: -50, y: -20 }}
            duration={6}
            mode="loop"
          />
        </div>
      </section>

      <WaveDivider variant="grass" background="var(--c-white)" />

      {/* ---- Ways to reach us ---- */}
      <section className={styles.help} aria-label="Contact information">
        <div className={styles.helpInner}>
          <div className={styles.helpIntroCol}>
            <Appear className={styles.helpIntro} y={30} amount={0.5}>
              <div className={styles.helpText}>
                <SplitText
                  as="h2"
                  className={`t-h2 ta-start ${styles.helpTitle}`}
                  text="Here To Help!"
                />
                <p className={`t-body ta-start ${styles.helpLede}`}>
                  Have questions about admissions, programs, or enrollment? Our friendly team is
                  always ready to assist you.
                </p>
              </div>
              <Button href={`tel:${site.phone}`} label="Call Us Now" />
            </Appear>
          </div>

          <div className={styles.helpCards}>
            {helpCards.map((card) => (
              <Appear key={card.title} className={styles.helpSlot} y={30} amount={0.5}>
                <article className={styles.helpCard}>
                  <h5 className="t-h5">{card.title}</h5>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={card.image} alt="" style={{ aspectRatio: String(card.ratio) }} />
                  <p className="t-body">{card.body}</p>
                </article>
              </Appear>
            ))}
          </div>

          {/* The paper plane trailing a dashed line under the intro column. */}
          <Drift
            className={styles.plane2}
            src={img("EhlV56RPMW3JkOlg6BA08XodJ0.svg")}
            to={{ x: 40, y: -20 }}
            mode="loop"
          />
        </div>
      </section>

      {/* ---- Where to find us ---- */}
      <section className={styles.map} aria-label="Map and location">
        <div className={styles.mapWaveTop}>
          <WaveDivider variant="hill" flip />
        </div>
        <iframe
          className={styles.mapFrame}
          title="Map showing the Bloomy campus"
          src="https://maps.google.com/maps?q=123%20Sunshine%20Street%2C%20New%20York%2C%20NY&z=15&output=embed"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
        <div className={styles.mapWaveBottom}>
          <WaveDivider variant="hill" />
        </div>
      </section>

      <CtaSection />
    </>
  );
}
