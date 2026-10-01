import styles from "./DashedGrid.module.css";

type DashedGridProps = {
  /** Number of columns the grid is divided into. */
  columns?: number;
  /** Number of rows the grid is divided into. */
  rows?: number;
  /** Matches the radius of the card the grid sits inside. */
  radius?: number;
  /** Stroke colour of the dashed rules. */
  color?: string;
  className?: string;
};

/**
 * The dashed grid overlay that sits behind card content.
 *
 * It is a non-interactive layer pinned to the card bounds: a column of rows,
 * each row split into cells. Interior cell edges carry the dashed rule, so the
 * outer edge of the card stays clean and the grid reads as a faint blueprint.
 */
export default function DashedGrid({
  columns = 6,
  rows = 4,
  radius = 16,
  color = "rgba(0, 0, 0, 0.08)",
  className,
}: DashedGridProps) {
  return (
    <div
      className={`${styles.grid}${className ? ` ${className}` : ""}`}
      style={
        {
          borderRadius: radius,
          "--dash-color": color,
        } as React.CSSProperties
      }
      aria-hidden="true"
    >
      {Array.from({ length: rows }).map((_, r) => (
        <div className={styles.row} key={r} data-last={r === rows - 1 ? "true" : "false"}>
          {Array.from({ length: columns }).map((__, c) => (
            <div
              className={styles.cell}
              key={c}
              data-last={c === columns - 1 ? "true" : "false"}
            />
          ))}
        </div>
      ))}
    </div>
  );
}
