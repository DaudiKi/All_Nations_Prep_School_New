"use client";

import Appear from "@/components/motion/Appear";
import SplitText from "@/components/motion/SplitText";
import Ticker from "@/components/ui/Ticker";
import TestimonialCard from "./TestimonialCard";
import { testimonials } from "@/data/content";
import styles from "./TestimonialSection.module.css";

const COLUMN_BG = ["var(--blue-sky-20)", "var(--fruity-green-20)", "var(--yellow-banana-20)"];

/**
 * Three columns of quotes drifting upwards at different speeds, faded out at
 * the top and bottom edges. The quotes themselves are placeholders until the
 * school supplies real ones with the families' consent.
 */
export default function TestimonialSection() {
  const columns = [testimonials.slice(0, 2), testimonials.slice(2, 4), testimonials.slice(4, 6)];

  return (
    <section className={styles.section} aria-label="Testimonials">
      <div className={styles.container}>
        <div className={styles.titleWrap}>
          <SplitText as="h2" className="t-h2" text="What families say" />
          <Appear y={30} delay={0.1}>
            <p className={`t-body ${styles.lede}`}>
              Placeholder — these quotations will be replaced with real words from our families,
              shared with their permission.
            </p>
          </Appear>
        </div>

        <Appear className={styles.columns} y={30}>
          {columns.map((column, c) => (
            <div className={styles.column} key={c} data-col={c}>
              <Ticker direction="vertical" velocity={40} gap={24} reverse={c !== 1} hoverModifier={60}>
                <div className={styles.columnInner}>
                  {column.map((item) => (
                    <TestimonialCard key={item.name} item={item} bg={COLUMN_BG[c]} />
                  ))}
                </div>
              </Ticker>
            </div>
          ))}
          <div className={styles.shadeTop} aria-hidden="true" />
          <div className={styles.shadeBottom} aria-hidden="true" />
        </Appear>
      </div>
    </section>
  );
}
