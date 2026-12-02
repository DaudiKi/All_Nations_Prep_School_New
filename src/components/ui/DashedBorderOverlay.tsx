import DashedBorder from "./DashedBorder";
import styles from "./DashedBorderOverlay.module.css";

type Props = {
  borderColor: string;
  borderWidth?: number;
  dashLength?: number;
  gapLength?: number;
  borderRadius?: number;
  speed?: number;
};

/**
 * `DashedBorder` pinned over its parent, which is how the design uses it
 * everywhere: a non-interactive layer sitting on the card's own bounds.
 */
export default function DashedBorderOverlay(props: Props) {
  return (
    <span className={styles.overlay} aria-hidden="true">
      <DashedBorder {...props} />
    </span>
  );
}
