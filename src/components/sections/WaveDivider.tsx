import Ticker from "@/components/ui/Ticker";
import { waves } from "@/data/site";
import styles from "./WaveDivider.module.css";

type WaveDividerProps = {
  /** Which illustrated strip to scroll: `cloud` has a cream base (for joining a cream
   *  section), `cloudWhite` a near-white one (for joining a white section). */
  variant?: keyof typeof waves;
  /** Flip the strip upside down (used where the wave hangs from above). */
  flip?: boolean;
  reverse?: boolean;
  /** Background showing through behind the strip. */
  background?: string;
};

/**
 * The illustrated strip that separates the sections — a seamless horizontal
 * marquee of one wide artwork, exactly as in the original design.
 */
export default function WaveDivider({
  variant = "cloud",
  flip = false,
  reverse = false,
  background = "transparent",
}: WaveDividerProps) {
  const wave = waves[variant];

  return (
    <div className={styles.wrap} style={{ background }}>
      <Ticker direction="horizontal" velocity={40} reverse={reverse} repeat={2}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className={styles.strip}
          src={wave.src}
          alt=""
          style={{ aspectRatio: String(wave.ratio), transform: flip ? "rotate(180deg)" : undefined }}
        />
      </Ticker>
    </div>
  );
}
