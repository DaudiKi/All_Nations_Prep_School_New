"use client";

import { useEffect } from "react";

/**
 * The original 404 screen is a full-height panel with no footer beneath it.
 * The footer lives in the root layout, so the 404 marks the document while it
 * is mounted and `globals.css` hides the footer for that state.
 */
export default function HideFooter() {
  useEffect(() => {
    document.documentElement.dataset.noFooter = "true";
    return () => {
      delete document.documentElement.dataset.noFooter;
    };
  }, []);

  return null;
}
