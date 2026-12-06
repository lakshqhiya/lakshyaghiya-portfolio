"use client";

import { useEffect } from "react";

// Start at the top on a fresh load, but respect links to a section (e.g. /#contact).
export function ScrollReset() {
  useEffect(() => {
    if (window.location.hash) return;
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, []);

  return null;
}
