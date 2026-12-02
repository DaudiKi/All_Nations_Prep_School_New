"use client";

import { useState, type FormEvent } from "react";
import Button from "@/components/ui/Button";
import DashedBorderOverlay from "@/components/ui/DashedBorderOverlay";
import styles from "./ContactForm.module.css";

type FieldProps = {
  label: string;
  name: string;
  type?: string;
  placeholder: string;
  required?: boolean;
  textarea?: boolean;
};

/**
 * A labelled input. The only thing drawing its outline is the animated dashed
 * border, at the original's own settings: a 1px rgba(0,0,0,0.2) stroke of 3px
 * dashes and 6px gaps on an 8px radius, marching at speed 0.6.
 */
const Field = ({
  label,
  name,
  type = "text",
  placeholder,
  required = true,
  textarea,
}: FieldProps) => (
  <label className={styles.field}>
    <span className="t-small-med">{label}</span>
    <span className={`${styles.inputWrap} ${textarea ? styles.areaWrap : ""}`}>
      <DashedBorderOverlay
        borderColor="var(--c-shadow)"
        borderRadius={8}
        borderWidth={1}
        dashLength={3}
        gapLength={6}
        speed={0.6}
      />
      {textarea ? (
        <textarea name={name} placeholder={placeholder} required={required} />
      ) : (
        <input type={type} name={name} placeholder={placeholder} required={required} />
      )}
    </span>
  </label>
);

/**
 * The enquiry form: three two-up rows, a message box, then the agreement
 * checkbox and the submit button pushed to opposite ends. The original posts
 * to Framer's own form endpoint, which does not exist outside their hosting,
 * so submission is acknowledged locally instead.
 */
export default function ContactForm() {
  const [sent, setSent] = useState(false);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSent(true);
  };

  return (
    <form className={styles.form} onSubmit={onSubmit}>
      <div className={styles.row}>
        <Field label="Parent Name" name="name" placeholder="Joven Jon" />
        <Field label="Phone Number" name="phone" type="tel" placeholder="+1571 511 1659 1651" />
      </div>
      <div className={styles.row}>
        <Field label="Email Address" name="email" type="email" placeholder="nfd@gmail.com" />
        <Field label="Child's Name" name="child" placeholder="Jack Jon" />
      </div>
      <div className={styles.row}>
        <Field label="Child's Age" name="age" type="number" placeholder="05" />
        <Field label="Program Interest" name="program" placeholder="KG-1" />
      </div>
      <Field label="Message" name="message" placeholder="Type your message here..." required={false} textarea />

      <div className={styles.actions}>
        <label className={styles.checkbox}>
          <input type="checkbox" name="terms" required />
          <span className="t-small-med">I agree to&nbsp;Terms &amp; Conditions</span>
        </label>
        <div className={styles.submit}>
          <Button label="Send Message" type="submit" />
        </div>
      </div>

      <p className={styles.status} role="status" data-visible={sent}>
        {sent ? "Thanks — we’ve received your message and will be in touch shortly." : ""}
      </p>
    </form>
  );
}
