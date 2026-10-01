"use client";

import { motion } from "framer-motion";
import DashedGrid from "./DashedGrid";
import { FRAMER_EASE } from "@/components/motion/easing";
import styles from "./SkillBar.module.css";

/**
 * Labelled progress bar. The track carries the dashed grid overlay; the fill
 * grows from a 16px nub out to its final width when scrolled into view.
 */
export default function SkillBar({ label, value }: { label: string; value: number }) {
  return (
    <div className={styles.row}>
      <div className={styles.labels}>
        <p className="t-body-med">{label}</p>
        <p className="t-body-med">{value}%</p>
      </div>
      <div className={styles.track}>
        <DashedGrid radius={12} rows={1} columns={12} color="rgba(0, 0, 0, 0.1)" />
        <motion.div
          className={styles.fill}
          initial={{ width: 16 }}
          whileInView={{ width: `${value}%` }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 1.2, ease: FRAMER_EASE }}
        />
      </div>
    </div>
  );
}
