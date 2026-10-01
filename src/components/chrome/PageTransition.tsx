"use client";

import { AnimatePresence, motion } from "framer-motion";
import { usePathname } from "next/navigation";
import { useEffect, type ReactNode } from "react";
import { FRAMER_EASE } from "@/components/motion/easing";

/**
 * Route-to-route transition.
 *
 * Pages cross-fade with a small rise, matching the original site: the outgoing
 * page fades out, the incoming page fades up, and every on-load animation
 * (the header drop, the headline letters, the hero copy) replays because the
 * subtree remounts under a new key.
 */
export default function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [pathname]);

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={pathname}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.4, ease: FRAMER_EASE }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
