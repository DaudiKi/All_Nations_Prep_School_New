"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { useReducedMotion } from "framer-motion";

type DashedBorderProps = {
  borderColor: string;
  borderWidth?: number;
  dashLength?: number;
  gapLength?: number;
  borderRadius?: number;
  /** Dash travel speed; the original ships 0.4 on cards and 0.6 on form fields. */
  speed?: number;
  background?: string;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
};

/**
 * The marching dashed outline that frames cards, panels and form fields.
 *
 * It is an SVG rect inset by half the stroke width, with `stroke-dasharray`
 * set from the dash and gap lengths and `stroke-dashoffset` advanced each
 * frame — so the dashes crawl steadily around the shape. The rect is sized
 * from a ResizeObserver so it tracks the element it outlines.
 */
export default function DashedBorder({
  borderColor,
  borderWidth = 2,
  dashLength = 5,
  gapLength = 4,
  borderRadius = 16,
  speed = 0.4,
  background = "transparent",
  className,
  style,
  children,
}: DashedBorderProps) {
  const reduceMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const frame = useRef<number | undefined>(undefined);
  const [offset, setOffset] = useState(0);
  const [size, setSize] = useState({ width: 0, height: 0 });

  useEffect(() => {
    if (!ref.current) return;
    const observer = new ResizeObserver((entries) => {
      const rect = entries[0].contentRect;
      setSize({ width: rect.width, height: rect.height });
    });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (reduceMotion) return;
    let last = performance.now();
    const tick = (now: number) => {
      const delta = now - last;
      last = now;
      setOffset((previous) => (previous + speed * delta * 0.05) % (dashLength + gapLength));
      frame.current = requestAnimationFrame(tick);
    };
    frame.current = requestAnimationFrame(tick);
    return () => {
      if (frame.current) cancelAnimationFrame(frame.current);
    };
  }, [reduceMotion, speed, dashLength, gapLength]);

  const stroke = Math.max(0.5, borderWidth);
  const radius = Math.max(0, borderRadius);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        ...style,
        position: "relative",
        width: "100%",
        height: "100%",
        background,
        borderRadius: radius,
        overflow: "hidden",
        boxSizing: "border-box",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {children}
      {size.width > 0 && size.height > 0 ? (
        <svg
          width={size.width}
          height={size.height}
          viewBox={`0 0 ${size.width} ${size.height}`}
          style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 2 }}
          aria-hidden="true"
        >
          <rect
            x={stroke / 2}
            y={stroke / 2}
            width={size.width - stroke}
            height={size.height - stroke}
            rx={Math.max(0, radius - stroke / 2)}
            ry={Math.max(0, radius - stroke / 2)}
            fill="none"
            stroke={borderColor}
            strokeWidth={stroke}
            strokeDasharray={`${dashLength} ${gapLength}`}
            strokeDashoffset={offset}
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      ) : null}
    </div>
  );
}
