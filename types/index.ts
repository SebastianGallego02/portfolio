import type { LucideIcon } from "lucide-react";
import type { Localized } from "@/i18n/config";

export interface ProjectLinks {
  code?: string;
  demo?: string;
  docs?: string;
}

export interface Project {
  slug: string;
  /** Product names are not translated. */
  title: string;
  /** One-line, impact-oriented summary shown under the title. */
  tagline: Localized;
  description: Localized;
  /** Short proof points; shown on featured cards. */
  highlights?: Localized<string[]>;
  stack: string[];
  /** Extra context shown as a badge, e.g. "Technical assessment". */
  context?: Localized;
  /** Short label shown on the themed cover when there is no screenshot. */
  category: Localized;
  /** Icon used by the themed cover when there is no screenshot. */
  icon: LucideIcon;
  links: ProjectLinks;
  image?: { src: string; alt: Localized };
  featured: boolean;
}

export interface SkillCategory {
  name: Localized;
  icon: LucideIcon;
  items: Localized<string[]>;
}

export interface TimelineEntry {
  dateRange: Localized;
  /** Role or degree. */
  title: Localized;
  /** Company, client or institution, with location/modality. */
  organization: Localized;
  highlights?: Localized<string[]>;
}

/** Heading with one accented word: `{pre}<accent>{post}`. */
export interface AccentText {
  pre?: string;
  accent: string;
  post?: string;
}
