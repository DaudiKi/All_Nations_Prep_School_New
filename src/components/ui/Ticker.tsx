"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { useReducedMotion } from "framer-motion";
import styles from "./Ticker.module.css";

type TickerProps = {
  children: ReactNode;
  /** Scroll axis. */
  direction?: "horizontal" | "vertical";
  /** Travel speed in pixels per second, as the design specifies it. */
  velocity?: number;
  /** Reverse the travel direction. */
  reverse?: boolean;
  /** Gap between repeated items, in pixels. */
  gap?: number;
  /** How many copies of `children` make up one pass. */
  repeat?: number;
  /** Speed while hovered, as a percentage of `velocity`. */
  hoverModifier?: number;
  className?: string;
};

/**
 * Seamless marquee. One track is rendered twice and translated by exactly its
 * own length, so the loop never shows a seam. The duration is derived from the
 * measured track, which keeps the travel at the given pixels per second
 * whatever the content measures.
 */
export default function Ticker({
  children,
  direction = "horizontal",
  velocity = 40,
  reverse = false,
  gap = 0,
  repeat = 1,
  hoverModifier = 100,
  className,
}: TickerProps) {
  const reduceMotion = useReducedMotion();
  const trackRef = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);

  useEffect(() => {
    const node = trackRef.current;
    if (!node) return;
    const measure = () => {
      const rect = node.getBoundingClientRect();
      setDistance(direction === "horizontal" ? rect.width + gap : rect.height + gap);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(node);
    return () => observer.disconnect();
  }, [direction, gap, repeat]);

  const copies = Array.from({ length: repeat });
  const track = (ref?: React.Ref<HTMLDivElement>) => (
    <div className={styles.track} style={{ gap }} ref={ref}>
      {copies.map((_, i) => (
        <div className={styles.item} key={i}>
          {children}
        </div>
      ))}
    </div>
  );

  const duration = distance > 0 && velocity > 0 ? distance / velocity : 0;

  return (
    <div
      className={`${styles.ticker}${className ? ` ${className}` : ""}`}
      data-direction={direction}
      data-reverse={reverse ? "true" : "false"}
      style={
        {
          "--ticker-distance": `${distance}px`,
          "--ticker-duration": `${duration}s`,
          "--ticker-hover": String(100 / Math.max(1, hoverModifier)),
        } as React.CSSProperties
      }
      aria-hidden="true"
    >
      <div
        className={styles.lane}
        style={{ gap, animationPlayState: reduceMotion || duration === 0 ? "paused" : "running" }}
      >
        {track(trackRef)}
        {track()}
      </div>
    </div>
  );
}
