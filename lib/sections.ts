export const SECTION_IDS = ["about", "projects", "skills", "experience", "contact"] as const;

export type SectionId = (typeof SECTION_IDS)[number];

/** Order of the sections in the top navigation; labels come from the i18n dictionaries. */
export const NAV_SECTIONS: SectionId[] = ["about", "projects", "skills", "experience", "contact"];

/** Old hashes that should keep working after a section was renamed. */
const SECTION_ALIASES: Record<string, SectionId> = {
  journey: "experience",
};

/** Turns `#projects` (or `projects`) into a known section id, or `null` for the home view. */
export function parseSectionHash(hash: string): SectionId | null {
  const key = decodeURIComponent(hash.replace(/^#/, "")).toLowerCase();
  if ((SECTION_IDS as readonly string[]).includes(key)) return key as SectionId;
  return SECTION_ALIASES[key] ?? null;
}

export const sectionHref = (id: SectionId) => `#${id}`;
