"use client";

import { motion } from "framer-motion";
import DashedBorderOverlay from "./DashedBorderOverlay";
import { FRAMER_EASE } from "@/components/motion/easing";
import styles from "./SkillBar.module.css";

/**
 * Labelled progress bar. The 4px-padded track carries the marching dashed
 * outline in the same colour as its fill, and the fill grows from a 16px nub
 * out to its final width once scrolled into view.
 */
export default function SkillBar({
  label,
  value,
  color,
}: {
  label: string;
  value: number;
  color: string;
}) {
  return (
    <div className={styles.row}>
      <div className={styles.labels}>
        <p className="t-body-med">{label}</p>
        <p className="t-body-med">{value}%</p>
      </div>
      <div className={styles.track}>
        <DashedBorderOverlay borderColor={color} borderRadius={12} borderWidth={2} speed={0.4} />
        <motion.div
          className={styles.fill}
          style={{ backgroundColor: color }}
          initial={{ width: 16 }}
          whileInView={{ width: `${value}%` }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 1.2, ease: FRAMER_EASE }}
        />
      </div>
    </div>
  );
}
