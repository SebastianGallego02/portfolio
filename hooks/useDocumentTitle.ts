"use client";

import { useEffect } from "react";

/**
 * Keeps the tab title in the visitor's language. The static HTML carries the
 * English title from `metadata`; this replaces it after hydration and whenever
 * the locale changes.
 */
export function useDocumentTitle(title: string) {
  useEffect(() => {
    document.title = title;
  }, [title]);
}
