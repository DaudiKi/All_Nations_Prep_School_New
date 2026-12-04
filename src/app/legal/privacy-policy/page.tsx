import type { Metadata } from "next";
import Appear from "@/components/motion/Appear";
import CtaSection from "@/components/sections/CtaSection";
import PageHero from "@/components/sections/PageHero";
import WaveDivider from "@/components/sections/WaveDivider";
import { img } from "@/data/site";
import styles from "./privacy.module.css";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How All Nations Prep School collects, uses, and protects personal information.",
};

/* DRAFT. This policy is the template's general wording with the school's name
   and contact details in place. The school should have it reviewed before the
   site goes live. */
const sections: { heading: string; body: string[]; bullets?: string[]; tail?: string }[] = [
  {
    heading: "Information We Collect",
    body: [
      "At All Nations Prep School, we may collect personal information that you voluntarily provide when contacting us, submitting an inquiry, enrolling your child, or subscribing to updates. This information may include your name, email address, phone number, child's age, and any additional details you choose to share with us. We may also collect limited technical information such as browser type, device information, and website usage data to improve the overall user experience.",
    ],
  },
  {
    heading: "How We Use Your Information",
    body: [
      "The information we collect helps us provide better services and support to families interested in our sections. We may use your information to respond to inquiries, process admissions requests, share updates about the school and its events, improve our website functionality, and enhance communication with parents and guardians. Our goal is to ensure a smooth, informative, and personalized experience for every family interacting with All Nations Prep School.",
    ],
  },
  {
    heading: "Information Protection",
    body: [
      "Protecting your privacy is important to us. We maintain appropriate administrative, technical, and physical safeguards to help protect personal information from unauthorized access, disclosure, alteration, or misuse. While no online platform can guarantee complete security, All Nations Prep School takes reasonable steps to ensure that all information is handled responsibly and securely.",
    ],
  },
  {
    heading: "Children's Privacy",
    body: [
      "All Nations Prep School is committed to protecting the privacy of children. Our website is designed for parents, guardians, and caregivers. We do not knowingly collect personal information directly from children through our website. Any information related to a child must be provided by a parent or legal guardian as part of an inquiry, registration, or communication process.",
    ],
  },
  {
    heading: "Your Privacy Rights",
    body: [
      "We respect your rights regarding your personal information. You may request access to the information we hold about you, ask us to correct inaccurate information, request deletion of your data where appropriate, or opt out of receiving future communications. We are committed to responding to such requests in a timely and transparent manner.",
    ],
  },
  {
    heading: "Your Data Rights",
    body: ["You have complete control over your personal information. At any moment, you can:"],
    bullets: [
      "Request a copy of your data we store",
      "Ask us to correct any inaccuracies",
      "Request deletion of your data where allowed by law",
      "Withdraw your consent for marketing communications",
    ],
    tail: "To exercise these rights, please contact us at:",
  },
  {
    heading: "Policy Updates",
    body: [
      "From time to time, we may update this Privacy Policy to reflect changes in our services, legal requirements, or operational practices. Any updates will be posted on this page along with the revised effective date. We encourage visitors and families to review this policy periodically to stay informed about how we protect and use personal information.",
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        title="Privacy Policy"
        subtitle="Effective Date: July 22, 2026"
        badge={img("xarCGu0Sc24tclIratOx58Dw.svg")}
        width={{ desktop: 700, tablet: "none" }}
        badgePlacement={{ left: "8%" }}
        badgeDrift={{ x: 50, y: -20, duration: 8 }}
      />

      <section className={styles.legal} aria-label="Privacy policy">
        <div className={styles.inner}>
          {sections.map((section, i) => (
            <Appear className={styles.block} key={section.heading} y={30} delay={i * 0.03} amount={0.1}>
              <h3 className="t-h3">{section.heading}</h3>
              {section.body.map((p) => (
                <p className={styles.body} key={p}>
                  {p}
                </p>
              ))}
              {section.bullets ? (
                <ul className={styles.list}>
                  {section.bullets.map((b) => (
                    <li className={styles.body} key={b}>
                      {b}
                    </li>
                  ))}
                </ul>
              ) : null}
              {section.tail ? (
                <p className="t-body">
                  {section.tail}{" "}
                  <a className={styles.link} href="mailto:allnationsprep@gmail.com">
                    allnationsprep@gmail.com
                  </a>
                </p>
              ) : null}
            </Appear>
          ))}
        </div>
      </section>

      <WaveDivider variant="cloud" />
      <CtaSection />
    </>
  );
}
