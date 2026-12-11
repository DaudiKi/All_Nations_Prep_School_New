import Link from "next/link";
import type { ReactNode } from "react";
import RollText from "@/components/motion/RollText";
import styles from "./Button.module.css";

type ButtonProps = {
  href?: string;
  label: string;
  /** `solid` is the brand Yellow Banana action, `outline` the bordered
   *  secondary, `white` the pill for Yellow Banana and Inky Blue panels. */
  variant?: "solid" | "outline" | "white";
  type?: "button" | "submit";
  className?: string;
  icon?: ReactNode;
  /** Only for `<button>`: greys it out and blocks clicks, e.g. while sending. */
  disabled?: boolean;
};

/**
 * Pill button with the per-letter roll on hover.
 * The real label stays in the DOM (visually hidden) so the control is still
 * announced and measured correctly.
 */
export default function Button({
  href,
  label,
  variant = "solid",
  type = "button",
  className,
  icon,
  disabled,
}: ButtonProps) {
  const cls = `has-roll ${styles.button} ${styles[variant]}${className ? ` ${className}` : ""}`;

  const inner = (
    <>
      <span className={styles.measure}>{label}</span>
      <span className={styles.overlay}>
        <RollText label={label} />
      </span>
      {icon ? <span className={styles.icon}>{icon}</span> : null}
    </>
  );

  if (href) {
    const external = href.startsWith("http") || href.startsWith("mailto:") || href.startsWith("tel:");
    if (external) {
      return (
        <a className={cls} href={href} aria-label={label}>
          {inner}
        </a>
      );
    }
    return (
      <Link className={cls} href={href} aria-label={label}>
        {inner}
      </Link>
    );
  }

  return (
    <button className={cls} type={type} aria-label={label} disabled={disabled}>
      {inner}
    </button>
  );
}
