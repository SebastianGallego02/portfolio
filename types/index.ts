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

export interface CaseStudyFact {
  /** Short figure, e.g. "222" or "5%". */
  value: string;
  label: Localized;
}

export interface ArchitectureStep {
  /** Component name; not translated. */
  name: string;
  detail: Localized;
  /** Label on the arrow to the next step, e.g. "REST + JWT". */
  via?: Localized;
}

export interface CaseStudyDecision {
  title: Localized;
  decision: Localized;
  tradeoff: Localized;
  /** Link to the decision record (ADR) or README section that documents it. */
  source?: string;
}

/** Long-form write-up of a featured project, published at /projects/<slug>. */
export interface CaseStudy {
  /** Must match a `Project.slug`. */
  slug: string;
  facts: CaseStudyFact[];
  /** Paragraphs. */
  challenge: Localized<string[]>;
  /** Paragraphs. */
  approach: Localized<string[]>;
  architecture: { steps: ArchitectureStep[]; notes: Localized<string[]> };
  decisions: CaseStudyDecision[];
  /** Overrides the default "Quality and testing" heading. */
  qualityTitle?: Localized;
  quality: Localized<string[]>;
  /** Short caveat shown above the next steps, e.g. "Designed, not built yet". */
  nextStepsNote?: Localized;
  nextSteps: Localized<string[]>;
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
