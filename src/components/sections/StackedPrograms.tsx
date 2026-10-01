"use client";

import Appear from "@/components/motion/Appear";
import ProgramCard from "./ProgramCard";
import type { Program } from "@/data/programs";
import styles from "./StackedPrograms.module.css";

type StackedProgramsProps = {
  items: Program[];
  /** Sticky offset of the first card. */
  topStart?: number;
  /** Extra offset added for each following card, so they fan out as they stack. */
  step?: number;
};

/**
 * The stacked programme cards.
 *
 * Each card sits in its own sticky wrapper with a slightly larger top offset
 * than the one before, so as you scroll the cards pin one after another and
 * pile up with a visible sliver of the card underneath. The final card is left
 * in normal flow so the stack releases at the end of the section.
 */
export default function StackedPrograms({ items, topStart = 180, step = 85 }: StackedProgramsProps) {
  return (
    <div className={styles.stack}>
      {items.map((program, i) => {
        const isLast = i === items.length - 1;
        return (
          <div
            key={program.slug}
            className={styles.slot}
            style={isLast ? undefined : { position: "sticky", top: topStart + i * step }}
          >
            <Appear y={30} amount={0.1}>
              <ProgramCard program={program} mirrored={i % 2 === 1} />
            </Appear>
          </div>
        );
      })}
    </div>
  );
}
