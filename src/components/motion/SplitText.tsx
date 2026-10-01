"use client";

import { motion } from "framer-motion";
import type { CSSProperties, ElementType } from "react";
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

/**
 * The signature headline animation.
 *
 * Every character is wrapped in its own inline-block span which starts at
 * `opacity: 0.001` and `rotateY(90deg)` — edge-on to the viewer — then swings
 * flat one character after the next. Words are kept on `white-space: nowrap`
 * spans so the split never breaks a word across two lines.
 */
export default function SplitText({
  text,
  as = "h2",
  className,
  style,
  trigger = "scroll",
  delay = 0.1,
  stagger = 0.02,
  duration = 0.45,
}: SplitTextProps) {
  const Tag = as as ElementType;
  const words = text.split(" ");

  // Running index so the stagger continues across word boundaries.
  let charIndex = -1;

  const initial = { opacity: 0.001, rotateY: 90 };
  const animate = { opacity: 1, rotateY: 0 };

  return (
    <Tag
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
              const transition = {
                duration,
                delay: delay + charIndex * stagger,
                ease: FRAMER_EASE,
              };
              const common = {
                style: {
                  display: "inline-block",
                  transformStyle: "preserve-3d" as const,
                  backfaceVisibility: "hidden" as const,
                },
                initial,
                transition,
              };
              return trigger === "load" ? (
                <motion.span key={i} {...common} animate={animate}>
                  {char}
                </motion.span>
              ) : (
                <motion.span
                  key={i}
                  {...common}
                  whileInView={animate}
                  viewport={{ once: true, amount: 0.4 }}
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
