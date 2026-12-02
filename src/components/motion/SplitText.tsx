"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef, type CSSProperties, type ElementType } from "react";
import { FRAMER_EASE } from "./easing";

type SplitTextProps = {
  /** Plain text — it is split per word, then per character. */
  text: string;
  /** Heading level / element the text is rendered into. */
  as?: ElementType;
  className?: string;
  style?: CSSProperties;
  /** `load` runs on mount (hero), `scroll` runs when scrolled into view. */
  trigger?: "load" | "scroll";
  /** Delay before the first character starts. */
  delay?: number;
  /** Delay added per character. */
  stagger?: number;
  duration?: number;
};

const HIDDEN = { opacity: 0.001, rotateY: 90 };
const SHOWN = { opacity: 1, rotateY: 0 };

/**
 * The signature headline animation.
 *
 * Every character is wrapped in its own inline-block span which starts at
 * `opacity: 0.001` and `rotateY(90deg)` — edge-on to the viewer — then swings
 * flat one character after the next. Words are kept on `white-space: nowrap`
 * spans so the split never breaks a word across two lines.
 *
 * Timings come from the design: each character runs for 0.2s on the signature
 * ease, 0.05s apart, with no head start. The hero plays on mount; section
 * headings play the first time they touch the viewport.
 *
 * The viewport is watched on the heading rather than on the characters: a
 * character rotated to 90deg has a zero-width box, so a per-character
 * threshold would never be met.
 *
 * Under `prefers-reduced-motion` the characters snap straight to their resting
 * state. The markup is left exactly as it is so the server and client trees
 * still match — swapping it for plain text would be a hydration mismatch, and
 * a heading stuck at `opacity: 0.001` is the worst possible failure here.
 */
export default function SplitText({
  text,
  as = "h2",
  className,
  style,
  trigger = "scroll",
  delay = 0,
  stagger = 0.05,
  duration = 0.2,
}: SplitTextProps) {
  const Tag = as as ElementType;
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, amount: 0 });
  const reduce = useReducedMotion();
  const play = reduce || trigger === "load" || inView;

  const words = text.split(" ");

  // Running index so the stagger continues across word boundaries.
  let charIndex = -1;

  return (
    <Tag
      ref={ref}
      className={className}
      style={{ perspective: "1200px", ...style }}
      aria-label={text}
    >
      <span aria-hidden="true">
        {words.map((word, wordIndex) => (
          <span key={`${word}-${wordIndex}`}>
            {wordIndex > 0 ? " " : null}
            <span style={{ whiteSpace: "nowrap" }}>
              {Array.from(word).map((char, i) => {
                charIndex += 1;
                return (
                  <motion.span
                    key={i}
                    initial={HIDDEN}
                    animate={play ? SHOWN : HIDDEN}
                    transition={
                      reduce
                        ? { duration: 0 }
                        : { duration, delay: delay + charIndex * stagger, ease: FRAMER_EASE }
                    }
                    style={{
                      display: "inline-block",
                      transformStyle: "preserve-3d",
                      backfaceVisibility: "hidden",
                    }}
                  >
                    {char}
                  </motion.span>
                );
              })}
            </span>
          </span>
        ))}
      </span>
    </Tag>
  );
}
