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
        borderColor="var(--line-strong)"
        borderRadius={16}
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
        <Field label="Your name" name="name" placeholder="Parent or guardian" />
        <Field label="Phone number" name="phone" type="tel" placeholder="+256 700 000 000" />
      </div>
      <div className={styles.row}>
        <Field label="Email address" name="email" type="email" placeholder="you@example.com" />
        <Field label="Child’s name" name="child" placeholder="Your child’s name" />
      </div>
      <div className={styles.row}>
        <Field label="Child’s age" name="age" type="number" placeholder="4" />
        <Field label="Section" name="section" placeholder="Daycare, Kindergarten or Primary" />
      </div>
      <Field label="Message" name="message" placeholder="Type your message here..." required={false} textarea />

      <div className={styles.actions}>
        <label className={styles.checkbox}>
          <input type="checkbox" name="terms" required />
          <span className="t-small-med">I agree to the&nbsp;privacy policy</span>
        </label>
        <div className={styles.submit}>
          <Button label="Send message" type="submit" />
        </div>
      </div>

      <p className={styles.status} role="status" data-visible={sent}>
        {sent ? "✓ Thank you — we have your message and will reply shortly." : ""}
      </p>
    </form>
  );
}
