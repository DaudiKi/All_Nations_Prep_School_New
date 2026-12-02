import type { CSSProperties } from "react";
import Appear from "@/components/motion/Appear";
import Drift from "@/components/motion/Drift";
import SplitText from "@/components/motion/SplitText";
import { img } from "@/data/site";
import styles from "./PageHero.module.css";

/** How wide the headline column may grow, per breakpoint. `none` lets it fill. */
type HeroWidth = {
  desktop?: number | "none";
  tablet?: number | "none";
  phone?: number | "none";
};

type PageHeroProps = {
  title: string;
  subtitle?: string;
  /** Small illustrated badge that floats near the bottom-left of the hero. */
  badge?: string;
  /** Per-breakpoint cap on the headline column; every page sets its own. */
  width?: HeroWidth;
  /** Separate cap on the supporting line, where the design gives it one. */
  subtitleWidth?: number;
  /** Where the badge sits in the hero; every page places it differently. */
  badgePlacement?: {
    left?: string;
    top?: string;
    bottom?: string;
    width?: number;
    widthTablet?: number;
    /** `center` pins the badge's middle to left/top; `bottom` only its middle-x. */
    anchor?: "center" | "bottom";
  };
  /** The badge's endless drift — every page gives it a different path. */
  badgeDrift?: {
    x?: number;
    y?: number;
    /** A resting tilt the badge keeps while it drifts. */
    rotate?: number;
    duration?: number;
    mode?: "mirror" | "loop";
  };
};

const len = (value: number | "none" | undefined) =>
  value === undefined ? undefined : value === "none" ? "none" : `${value}px`;

/**
 * The inner-page hero: a wide pastel wave anchored to the bottom, a floating
 * illustrated badge, and a centred headline that flips in letter by letter.
 *
 * Every page caps the headline column at its own width — 566px on Programs,
 * 957px on a blog post, uncapped on Contact — so the measure is passed in
 * rather than guessed.
 */
export default function PageHero({
  title,
  subtitle,
  badge,
  width,
  subtitleWidth,
  badgePlacement,
  badgeDrift,
}: PageHeroProps) {
  const vars = {
    "--hero-w": len(width?.desktop),
    "--hero-w-tablet": len(width?.tablet),
    "--hero-w-phone": len(width?.phone),
    "--hero-sub-w": subtitleWidth ? `${subtitleWidth}px` : undefined,
    "--badge-left": badgePlacement?.left,
    "--badge-top": badgePlacement?.bottom ? "auto" : badgePlacement?.top,
    "--badge-bottom": badgePlacement?.bottom,
    "--badge-w": badgePlacement?.width ? `${badgePlacement.width}px` : undefined,
    "--badge-w-tablet": badgePlacement?.widthTablet
      ? `${badgePlacement.widthTablet}px`
      : undefined,
    "--badge-transform":
      badgePlacement?.anchor === "bottom" ? "translateX(-50%)" : undefined,
  } as CSSProperties;

  return (
    <section className={styles.hero} aria-label={title} style={vars}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className={styles.wave} src={img("dz6Ml4S5L8BHYhKzmPHcFBp0.png")} alt="" />

      {badge ? (
        <span className={styles.badgeSlot}>
          <Drift
            className={styles.badge}
            src={badge}
            from={{ rotate: badgeDrift?.rotate ?? 0 }}
            to={{
              x: badgeDrift?.x ?? 0,
              y: badgeDrift?.y ?? 0,
              rotate: badgeDrift?.rotate ?? 0,
            }}
            duration={badgeDrift?.duration ?? 6}
            mode={badgeDrift?.mode ?? "loop"}
          />
        </span>
      ) : null}

      <div className={styles.container}>
        <SplitText as="h1" className={`t-h1 ${styles.title}`} text={title} trigger="load" />
        {subtitle ? (
          <Appear trigger="load" y={30} delay={0.6} className={styles.subtitleWrap}>
            <p className={`t-body ${styles.subtitle}`}>{subtitle}</p>
          </Appear>
        ) : null}
      </div>
    </section>
  );
}
