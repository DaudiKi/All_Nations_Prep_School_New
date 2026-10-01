"use client";

import type { ReactNode } from "react";
import styles from "./Ticker.module.css";

type TickerProps = {
  children: ReactNode;
  /** Scroll axis. */
  direction?: "horizontal" | "vertical";
  /** Seconds for one full pass of the duplicated track. */
  duration?: number;
  /** Reverse the travel direction. */
  reverse?: boolean;
  /** Gap between repeated items. */
  gap?: number;
  className?: string;
  /** How many copies of `children` to place in a single track. */
  repeat?: number;
};

/**
 * Seamless marquee used for the wave dividers between sections and for the
 * dashed rule running through the programme cards. The track is rendered
 * twice so the loop never shows a seam.
 */
export default function Ticker({
  children,
  direction = "horizontal",
  duration = 30,
  reverse = false,
  gap = 0,
  className,
  repeat = 1,
}: TickerProps) {
  const copies = Array.from({ length: repeat });

  const track = (
    <div className={styles.track} style={{ gap }}>
      {copies.map((_, i) => (
        <div className={styles.item} key={i}>
          {children}
        </div>
      ))}
    </div>
  );

  return (
    <div
      className={`${styles.ticker}${className ? ` ${className}` : ""}`}
      data-direction={direction}
      data-reverse={reverse ? "true" : "false"}
      style={{ ["--ticker-duration" as string]: `${duration}s`, ["--ticker-gap" as string]: `${gap}px` }}
      aria-hidden="true"
    >
      <div className={styles.lane} style={{ gap }}>
        {track}
        {track}
      </div>
    </div>
  );
}
