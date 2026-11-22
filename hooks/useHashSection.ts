"use client";

import { useCallback, useEffect, useState } from "react";
import { parseSectionHash, type SectionId } from "@/lib/sections";

/**
 * Keeps the active section in sync with `location.hash`, so every section has a
 * shareable URL (`/#projects`) and the browser back/forward buttons work.
 * Hash-based routing needs no server rewrites, which suits `output: 'export'`.
 */
export function useHashSection() {
  const [section, setSection] = useState<SectionId | null>(null);

  useEffect(() => {
    // We reset the scroll ourselves after each transition.
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }

    const sync = () => setSection(parseSectionHash(window.location.hash));
    sync();

    window.addEventListener("hashchange", sync);
    window.addEventListener("popstate", sync);
    return () => {
      window.removeEventListener("hashchange", sync);
      window.removeEventListener("popstate", sync);
    };
  }, []);

  /** Back to the home view, pushing a clean URL (no `#`) onto the history. */
  const goHome = useCallback(() => {
    const { pathname, search, hash } = window.location;
    if (hash) window.history.pushState(null, "", pathname + search);
    setSection(null);
  }, []);

  return { section, goHome };
}
