"use client";

import { useState } from "react";
import styles from "./Accordion.module.css";

export type AccordionItem = {
  title: string;
  body: string;
  /** Bar colour when the item is open. */
  color: string;
};

/**
 * The stacked colour bars in the "A foundation built for bright beginnings"
 * block. Opening one slides its description out beneath the title.
 */
export default function Accordion({ items }: { items: AccordionItem[] }) {
  const [open, setOpen] = useState(0);

  return (
    <div className={styles.accordion}>
      {items.map((item, i) => {
        const isOpen = i === open;
        return (
          <div className={styles.item} key={item.title} style={{ backgroundColor: item.color }}>
            <button
              className={styles.trigger}
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpen(i)}
            >
              <span className="t-h5" style={{ color: "var(--inky-blue)" }}>
                {item.title}
              </span>
            </button>
            {/* A closed panel is clipped to nothing, so screen readers and the
                tab order skip it too. */}
            <div className={styles.panel} data-open={isOpen} aria-hidden={!isOpen} inert={!isOpen}>
              <div className={styles.panelInner}>
                <p className="t-small" style={{ color: "var(--inky-blue)" }}>
                  {item.body}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
