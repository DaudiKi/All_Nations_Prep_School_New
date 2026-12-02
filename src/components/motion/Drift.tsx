"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { CSSProperties } from "react";

/** The transform the loop travels to (and mirrors back from). */
type DriftTarget = {
  x?: number;
  y?: number;
  scale?: number;
  rotate?: number;
};

type DriftProps = {
  src: string;
  /** Where the artwork rests before the loop starts. */
  from?: DriftTarget;
  /** Where the loop carries it. */
  to: DriftTarget;
  /** Seconds for one leg of the loop. */
  duration?: number;
  /**
   * `mirror` plays the leg forwards then backwards — the slow bob every
   * floating illustration uses. `loop` restarts from the beginning, which is
   * what turns a `rotate: 360` into a continuous spin.
   */
  mode?: "mirror" | "loop";
  className?: string;
  style?: CSSProperties;
};

const REST: DriftTarget = { x: 0, y: 0, scale: 1, rotate: 0 };

/**
 * The idle drift on the decorative artwork.
 *
 * Every floating illustration in the design carries one of these: a linear
 * tween that runs forever, usually 10s per leg and mirrored, which reads as a
 * lazy bob rather than a bounce. The spinning badges use the same tween with
 * `rotate: 360` and `loop`, so the rotation never reverses.
 *
 * Honours `prefers-reduced-motion` by leaving the artwork still.
 */
export default function Drift({
  src,
  from,
  to,
  duration = 10,
  mode = "mirror",
  className,
  style,
}: DriftProps) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      className={className}
      style={style}
      initial={reduce ? false : from ?? REST}
      animate={reduce ? undefined : to}
      transition={{
        duration,
        ease: "linear",
        repeat: Infinity,
        repeatType: mode === "loop" ? "loop" : "mirror",
        repeatDelay: 0,
      }}
      aria-hidden="true"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt="" style={{ display: "block", width: "100%", height: "100%" }} />
    </motion.div>
  );
}
