import Button from "@/components/ui/Button";
import DashedBorderOverlay from "@/components/ui/DashedBorderOverlay";
import Ticker from "@/components/ui/Ticker";
import type { Program } from "@/data/programs";
import styles from "./ProgramCard.module.css";

/**
 * A single programme card: artwork, an animated dashed rule, and the copy.
 * Alternate cards mirror the layout so the dashed rule zig-zags down the page.
 */
export default function ProgramCard({
  program,
  mirrored = false,
}: {
  program: Program;
  mirrored?: boolean;
}) {
  return (
    <article
      className={styles.card}
      data-mirrored={mirrored ? "true" : "false"}
      style={{ backgroundColor: program.bg }}
      aria-label="Program service"
    >
      <DashedBorderOverlay borderColor={program.accent} borderRadius={16} borderWidth={2} speed={0.4} />

      <div className={styles.media}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={program.image} alt={`${program.title} programme at Bloomy`} />
      </div>

      <div className={`${styles.rule} ${styles.ruleV}`}>
        <Ticker direction="vertical" velocity={20} gap={4} repeat={48}>
          <span className={styles.dashV} style={{ backgroundColor: program.accent }} />
        </Ticker>
      </div>
      <div className={`${styles.rule} ${styles.ruleH}`}>
        <Ticker direction="horizontal" velocity={20} gap={4} repeat={48}>
          <span className={styles.dashH} style={{ backgroundColor: program.accent }} />
        </Ticker>
      </div>

      <div className={styles.content}>
        <div className={styles.head}>
          <div className={styles.titleRow}>
            <h4 className={`t-h4 ${styles.title}`}>{program.title}</h4>
            <div className={styles.age}>
              <p className="t-small">Age</p>
              <p className="t-small">{program.ageFrom}</p>
              <p className="t-small">–</p>
              <p className="t-small">{program.ageTo}</p>
            </div>
          </div>
          <p className="t-small">{program.excerpt}</p>
        </div>

        <Button href={`/programs/${program.slug}`} label="Discover More" variant="outline" />
      </div>
    </article>
  );
}
