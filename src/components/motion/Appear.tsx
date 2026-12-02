"use client";

import { motion, useReducedMotion, type Transition } from "framer-motion";
import type { CSSProperties, ElementType, ReactNode } from "react";
import { FRAMER_EASE } from "./easing";

type AppearProps = {
  children: ReactNode;
  /** Vertical offset the element travels from. */
  y?: number;
  /** Horizontal offset the element travels from. */
  x?: number;
  /** Scale the element grows from. */
  scale?: number;
  delay?: number;
  duration?: number;
  /**
   * `load` plays as soon as the page mounts (the hero chrome),
   * `scroll` plays the first time the element enters the viewport.
   */
  trigger?: "load" | "scroll";
  /** How much of the element must be visible before a scroll trigger fires. */
  amount?: number;
  as?: ElementType;
  className?: string;
  style?: CSSProperties;
  transition?: Transition;
};

/**
 * The reveal used throughout the design: opacity 0.001 -> 1 combined with a
 * small translate (and occasionally a scale), on a 0.6s signature ease.
 *
 * Under `prefers-reduced-motion` the element snaps to its resting state instead
 * of travelling, and no longer waits for the viewport: the markup is unchanged
 * so the server and client trees match, and nothing can be left hidden.
 */
export default function Appear({
  children,
  y = 30,
  x = 0,
  scale = 1,
  delay = 0,
  duration = 0.6,
  trigger = "scroll",
  amount = 0.15,
  as = "div",
  className,
  style,
  transition,
}: AppearProps) {
  const MotionTag = motion[as as keyof typeof motion] as typeof motion.div;
  const reduce = useReducedMotion();

  const initial = { opacity: 0.001, y, x, scale };
  const animate = { opacity: 1, y: 0, x: 0, scale: 1 };
  const t: Transition = reduce
    ? { duration: 0 }
    : transition ?? { duration, delay, ease: FRAMER_EASE };

  if (reduce || trigger === "load") {
    return (
      <MotionTag className={className} style={style} initial={initial} animate={animate} transition={t}>
        {children}
      </MotionTag>
    );
  }

  return (
    <MotionTag
      className={className}
      style={style}
      initial={initial}
      whileInView={animate}
      viewport={{ once: true, amount }}
      transition={t}
    >
      {children}
    </MotionTag>
  );
}
