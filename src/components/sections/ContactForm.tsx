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
  /** Renders a dropdown of these choices instead of a text box. */
  options?: readonly string[];
  autoComplete?: string;
  inputMode?: "text" | "tel" | "email" | "numeric";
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
  options,
  autoComplete,
  inputMode,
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
        <textarea name={name} placeholder={placeholder} required={required} maxLength={5000} />
      ) : options ? (
        <select name={name} required={required} defaultValue="">
          <option value="" disabled>
            {placeholder}
          </option>
          {options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      ) : (
        <input
          type={type}
          name={name}
          placeholder={placeholder}
          required={required}
          autoComplete={autoComplete}
          inputMode={inputMode}
          {...(type === "number" ? { min: 0, max: 18, step: 1 } : { maxLength: 200 })}
        />
      )}
    </span>
  </label>
);

const SECTIONS = ["Daycare", "Kindergarten", "Primary", "Not sure yet"] as const;

type Status = "idle" | "sending" | "sent" | "error";

/**
 * The enquiry form: three two-up rows, a message box, then the agreement
 * checkbox and the submit button pushed to opposite ends. It posts to
 * /api/contact, which emails the enquiry to the school's Gmail inbox.
 */
export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "sending") return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const payload = {
      name: data.get("name"),
      phone: data.get("phone"),
      email: data.get("email"),
      child: data.get("child"),
      age: data.get("age"),
      section: data.get("section"),
      message: data.get("message"),
      terms: data.get("terms") === "on",
      website: data.get("website"),
    };

    setStatus("sending");
    setError("");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = (await response.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (!response.ok || !result.ok) throw new Error(result.error || "");
      form.reset();
      setStatus("sent");
    } catch (err) {
      setError(err instanceof Error ? err.message : "");
      setStatus("error");
    }
  };

  return (
    <form className={styles.form} onSubmit={onSubmit}>
      <div className={styles.row}>
        <Field label="Your name" name="name" placeholder="Parent or guardian" autoComplete="name" />
        <Field
          label="Phone number"
          name="phone"
          type="tel"
          placeholder="+256 700 000 000"
          autoComplete="tel"
          inputMode="tel"
        />
      </div>
      <div className={styles.row}>
        <Field
          label="Email address"
          name="email"
          type="email"
          placeholder="you@example.com"
          autoComplete="email"
          inputMode="email"
        />
        <Field label="Child’s name" name="child" placeholder="Your child’s name" autoComplete="off" />
      </div>
      <div className={styles.row}>
        <Field label="Child’s age" name="age" type="number" placeholder="4" inputMode="numeric" />
        <Field label="Section" name="section" placeholder="Choose a section" options={SECTIONS} />
      </div>
      <Field label="Message" name="message" placeholder="Type your message here..." required={false} textarea />

      {/* A trap for bots: hidden from people and from screen readers. */}
      <div className={styles.trap} aria-hidden="true">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className={styles.actions}>
        <label className={styles.checkbox}>
          <input type="checkbox" name="terms" required />
          <span className="t-small-med">
            I agree to the&nbsp;<a href="/legal/privacy-policy">privacy policy</a>
          </span>
        </label>
        <div className={styles.submit}>
          <Button
            label={status === "sending" ? "Sending…" : "Send message"}
            type="submit"
            disabled={status === "sending"}
          />
        </div>
      </div>

      <p className={styles.status} role="status" aria-live="polite" data-visible={status === "sent" || status === "error"} data-tone={status}>
        {status === "sent" && "✓ Thank you — your message has reached the school. We will reply soon."}
        {status === "error" && (
          <>
            {error || "Your message could not be sent."} Please try again, or email us at{" "}
            <a href="mailto:allnationsprep@gmail.com">allnationsprep@gmail.com</a> or call{" "}
            <a href="tel:+256779537303">+256 779 537 303</a>.
          </>
        )}
      </p>
    </form>
  );
}
