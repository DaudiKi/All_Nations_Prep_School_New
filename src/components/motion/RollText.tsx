"use client";

import { ROLL_DURATION_MS, ROLL_EASE_CSS, ROLL_STAGGER_MS } from "./easing";
import styles from "./RollText.module.css";

/**
 * The per-letter "roll" used on every button label.
 *
 * Each character sits inside a 1em tall window holding two stacked copies of
 * itself. Alternate characters rest on the opposite copy, so on hover the
 * whole word rolls with neighbouring letters travelling in opposite
 * directions, 18ms apart.
 */
export default function RollText({ label }: { label: string }) {
  return (
    <span className={styles.roll} aria-hidden="true">
      {Array.from(label).map((char, i) => {
        const display = char === " " ? " " : char;
        return (
          <span key={i} className={styles.window}>
            <span
              className={styles.track}
              data-up={i % 2 === 0 ? "true" : "false"}
              style={{
                transitionDuration: `${ROLL_DURATION_MS}ms`,
                transitionTimingFunction: ROLL_EASE_CSS,
                transitionDelay: `${i * ROLL_STAGGER_MS}ms`,
              }}
            >
              <span>{display}</span>
              <span>{display}</span>
            </span>
          </span>
        );
      })}
    </span>
  );
}
