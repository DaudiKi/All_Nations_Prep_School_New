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
  title: "Contact us",
  description:
    "Kira, Kasangati Road, Kampala. Write to us, call us, or come and see the school.",
};

const helpCards = [
  {
    title: "Visit the school",
    body: "Kira, Kasangati Road, Kampala, Uganda. Come and see the classrooms and meet the staff.",
    image: img("3sNZEXpw37aMPQpGsC5MY6GDplU.png"),
    ratio: 1019 / 827,
    link: { href: site.mapUrl, label: "Get directions on Google Maps" },
  },
  {
    title: "Call or write",
    body: "+256 779 537 303 · allnationsprep@gmail.com",
    image: img("4LBkfXTwLTZlJJkiPKZ6sG6LS4.png"),
    ratio: 1033 / 827,
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Contact Us"
        subtitle="Write to us, call us, or come and see the school in Kira."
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
              <p className="t-label" style={{ color: "var(--ink)" }}>
                All Nations Prep School
              </p>
              <SplitText as="h2" className="t-h2" text="Send us a message" />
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

      <WaveDivider variant="cloud" background="var(--c-white)" />

      {/* ---- Ways to reach us ---- */}
      <section className={styles.help} aria-label="Contact information">
        <div className={styles.helpInner}>
          <div className={styles.helpIntroCol}>
            <Appear className={styles.helpIntro} y={30} amount={0.5}>
              <div className={styles.helpText}>
                <SplitText
                  as="h2"
                  className={`t-h2 ta-start ${styles.helpTitle}`}
                  text="We are glad to hear from you"
                />
                <p className={`t-body ta-start ${styles.helpLede}`}>
                  Questions about Daycare, Kindergarten or Primary? Ring the school or write to us,
                  and we will answer you plainly.
                </p>
              </div>
              <Button href={`tel:${site.phone}`} label="Call us" />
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
                  {card.link ? (
                    <a className={`t-label ${styles.helpLink}`} href={card.link.href} target="_blank" rel="noreferrer">
                      {card.link.label} →
                    </a>
                  ) : null}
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
          <WaveDivider variant="cloud" flip />
        </div>
        <iframe
          className={styles.mapFrame}
          title="Map showing All Nations Prep School"
          src={site.mapEmbedUrl}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
        {/* The map itself is Google's and can't be given our link, so a clear
            layer over it does the job: tap anywhere on the map, or the button,
            and the school's own listing opens in Google Maps. */}
        <a
          className={styles.mapLink}
          href={site.mapUrl}
          target="_blank"
          rel="noreferrer"
          aria-label="Open All Nations Prep School in Google Maps"
        />
        <a className={styles.mapButton} href={site.mapUrl} target="_blank" rel="noreferrer">
          Open in Google Maps
        </a>
        <div className={styles.mapWaveBottom}>
          <WaveDivider variant="cloud" />
        </div>
      </section>

      <CtaSection />
    </>
  );
}
