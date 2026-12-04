"use client";

import { useEffect, useRef, useState } from "react";
import DashedBorder from "./DashedBorder";
import styles from "./DashedBorderOverlay.module.css";

type Props = {
  borderColor: string;
  borderWidth?: number;
  dashLength?: number;
  gapLength?: number;
  /** Fallback until the real radius has been read from the parent. */
  borderRadius?: number;
  speed?: number;
};

/**
 * `DashedBorder` pinned over its parent, which is how the design uses it
 * everywhere: a non-interactive layer sitting on the card's own bounds.
 *
 * The outline has to follow the parent's corners exactly, or it is cut off
 * wherever the two disagree. The corner radius already lives in the parent's
 * CSS, so it is read from there rather than repeated as a number that can
 * drift out of step (which is how a 40px card ended up with a 16px outline).
 * `borderRadius` only paints the first frame, before the parent is measured.
 */
export default function DashedBorderOverlay({ borderRadius, ...rest }: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const [measured, setMeasured] = useState<number | null>(null);

  useEffect(() => {
    const parent = ref.current?.parentElement;
    if (!parent) return;

    const read = () => {
      const raw = getComputedStyle(parent).borderTopLeftRadius;
      // Only pixel radii can be followed; a percentage keeps the fallback.
      if (!raw || raw.includes("%")) return;
      const value = parseFloat(raw);
      if (!Number.isNaN(value)) setMeasured(value);
    };

    read();
    // The radius can change with the breakpoint, and a resize is how we hear of it.
    const observer = new ResizeObserver(read);
    observer.observe(parent);
    return () => observer.disconnect();
  }, []);

  return (
    <span ref={ref} className={styles.overlay} aria-hidden="true">
      <DashedBorder {...rest} borderRadius={measured ?? borderRadius} />
    </span>
  );
}
