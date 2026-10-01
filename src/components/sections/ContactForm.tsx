"use client";

import { useState, type FormEvent } from "react";
import Button from "@/components/ui/Button";
import DashedGrid from "@/components/ui/DashedGrid";
import styles from "./ContactForm.module.css";

type FieldProps = {
  label: string;
  name: string;
  type?: string;
  placeholder: string;
  required?: boolean;
  textarea?: boolean;
};

/** A labelled input whose track carries the dashed grid overlay. */
const Field = ({ label, name, type = "text", placeholder, required = true, textarea }: FieldProps) => (
  <label className={styles.field}>
    <span className="t-small-med">{label}</span>
    <span className={styles.inputWrap}>
      <DashedGrid radius={8} rows={textarea ? 3 : 1} columns={10} color="rgba(0, 0, 0, 0.09)" />
      {textarea ? (
        <textarea name={name} placeholder={placeholder} required={required} rows={5} />
      ) : (
        <input type={type} name={name} placeholder={placeholder} required={required} />
      )}
    </span>
  </label>
);

/**
 * The enquiry form. It keeps the original field set and the dashed-grid
 * treatment on every input; submission is handled locally with a
 * confirmation message since the template ships no backend.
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
        <Field label="Child's Age" name="age" placeholder="05" />
        <Field label="Program Interest" name="program" placeholder="KG-1" />
      </div>
      <Field label="Message" name="message" placeholder="Type your message here..." textarea />

      <div className={styles.actions}>
        <label className={styles.checkbox}>
          <input type="checkbox" name="terms" required />
          <span className="t-small-med">I agree to Terms &amp; Conditions</span>
        </label>
        <Button label="Send Message" type="submit" />
      </div>

      <p className={styles.status} role="status" data-visible={sent}>
        {sent ? "Thanks — we’ve received your message and will be in touch shortly." : ""}
      </p>
    </form>
  );
}
