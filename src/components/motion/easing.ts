/**
 * Shared motion constants.
 *
 * The original design uses one signature easing curve across the whole site
 * (cubic-bezier(0.44, 0, 0.56, 1)) plus a single spring for the floating CTA.
 */
export const FRAMER_EASE = [0.44, 0, 0.56, 1] as const;
export const FRAMER_EASE_CSS = "cubic-bezier(0.44, 0, 0.56, 1)";

/** Easing used by the hover "roll" text effect on buttons. */
export const ROLL_EASE_CSS = "cubic-bezier(0.25, 0.75, 0.25, 1)";
export const ROLL_DURATION_MS = 380;
export const ROLL_STAGGER_MS = 18;

export const SPRING = { type: "spring", stiffness: 235, damping: 30, mass: 1 } as const;
