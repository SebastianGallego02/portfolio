import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudyView } from "@/components/case-study/CaseStudyView";
import { caseStudies, getCaseStudy } from "@/data/caseStudies";
import { projects } from "@/data/projects";
import { en } from "@/i18n/dictionaries/en";

interface CaseStudyPageProps {
  params: { slug: string };
}

/**
 * Only the case studies listed in data/caseStudies.ts are exported; any other slug
 * is a 404 (notFound() below covers `next dev`). Don't add `dynamicParams = false`:
 * Next 14 rejects it in dev with output: 'export'.
 */
export function generateStaticParams() {
  return caseStudies.map(({ slug }) => ({ slug }));
}

/** English metadata for the static HTML; the tab title follows the visitor's language after load. */
export function generateMetadata({ params }: CaseStudyPageProps): Metadata {
  const project = projects.find((p) => p.slug === params.slug);
  if (!project) return {};

  const title = en.caseStudy.documentTitle(project.title);
  const description = project.tagline.en;
  return {
    title,
    description,
    openGraph: { type: "article", title, description, locale: "en_US" },
    twitter: { card: "summary", title, description },
  };
}

export default function CaseStudyPage({ params }: CaseStudyPageProps) {
  const exists = getCaseStudy(params.slug) && projects.some((p) => p.slug === params.slug);
  if (!exists) notFound();

  return <CaseStudyView slug={params.slug} />;
}
