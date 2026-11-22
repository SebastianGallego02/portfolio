"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, BookOpen, ExternalLink, Github } from "lucide-react";
import { caseStudyHref, hasCaseStudy } from "@/data/caseStudies";
import type { LucideIcon } from "lucide-react";
import { useI18n } from "@/i18n/I18nProvider";
import { cn } from "@/lib/utils";
import type { Project } from "@/types";
import { GothicOrnament } from "./GothicOrnament";
import { ImageWithFallback } from "./ImageWithFallback";

interface ProjectCardProps {
  project: Project;
  index: number;
  variant?: "featured" | "compact";
}

/** Themed cover used until a real screenshot exists (or if it fails to load). */
export function ThemedCover({ project, category }: { project: Project; category: string }) {
  const Icon = project.icon;
  return (
    <div
      className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_50%_40%,rgba(147,51,234,0.25),transparent_65%)]"
      aria-hidden="true"
    >
      <GothicOrnament position="top-left" size="small" className="opacity-30" />
      <GothicOrnament position="top-right" size="small" className="opacity-30" />
      <div className="relative flex flex-col items-center gap-3">
        <div className="flex h-16 w-16 items-center justify-center rounded-full border border-purple-400/40 bg-void/60 shadow-[0_0_30px_rgba(168,85,247,0.25)] transition-transform duration-500 group-hover:scale-110">
          <Icon className="h-8 w-8 text-purple-300" strokeWidth={1.5} />
        </div>
        <span className="font-display text-xs uppercase tracking-[0.25em] text-purple-200/70">
          {category}
        </span>
      </div>
    </div>
  );
}

function ProjectLink({ href, icon: Icon, label, srLabel }: { href: string; icon: LucideIcon; label: string; srLabel: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={srLabel}
      className="flex items-center gap-2 rounded text-sm text-purple-400 transition-colors hover:text-purple-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-300"
    >
      <Icon size={16} aria-hidden="true" />
      {label}
    </a>
  );
}

export function ProjectCard({ project, index, variant = "featured" }: ProjectCardProps) {
  const { t, pick } = useI18n();
  const featured = variant === "featured";
  const { links, title } = project;
  const category = pick(project.category);
  const cover = <ThemedCover project={project} category={category} />;

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
      className="group relative flex w-full flex-col overflow-hidden rounded-lg border border-purple-500/20 bg-gradient-to-br from-purple-950/10 to-transparent transition-all hover:border-purple-500/40 hover:shadow-xl hover:shadow-purple-500/10"
    >
      <div className={cn("relative overflow-hidden", featured ? "h-44" : "h-36")}>
        {project.image ? (
          <ImageWithFallback
            src={project.image.src}
            alt={pick(project.image.alt)}
            loading="lazy"
            className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-110"
            fallback={cover}
          />
        ) : (
          cover
        )}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-void via-void/30 to-transparent" />
        {project.context && (
          <span className="absolute right-3 top-3 rounded-full border border-amber-300/30 bg-void/80 px-3 py-1 text-[11px] uppercase tracking-wider text-amber-200/90 backdrop-blur-sm">
            {pick(project.context)}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="mb-2 text-lg font-semibold text-gray-100">{title}</h3>
        <p className="mb-3 text-sm text-purple-200/80">{pick(project.tagline)}</p>
        <p className="mb-4 text-sm leading-relaxed text-gray-400">{pick(project.description)}</p>

        {featured && project.highlights && (
          <ul className="mb-5 space-y-1.5 text-sm text-gray-300">
            {pick(project.highlights).map((highlight) => (
              <li key={highlight} className="flex gap-2">
                <span className="text-purple-400" aria-hidden="true">
                  ♦
                </span>
                {highlight}
              </li>
            ))}
          </ul>
        )}

        <ul className="mb-5 mt-auto flex flex-wrap gap-2" aria-label={t.projects.stackLabel}>
          {project.stack.map((tech) => (
            <li
              key={tech}
              className="rounded-full border border-purple-500/20 bg-purple-500/10 px-3 py-1 text-xs text-purple-400"
            >
              {tech}
            </li>
          ))}
        </ul>

        {featured && hasCaseStudy(project.slug) && (
          <Link
            href={caseStudyHref(project.slug)}
            aria-label={t.caseStudy.readLabel(title)}
            className="group/cta relative z-10 mb-5 inline-flex items-center justify-center gap-2 rounded-lg border border-purple-400/40 bg-purple-500/15 px-4 py-2.5 font-display text-sm tracking-wider text-purple-100 transition-colors hover:border-purple-300/60 hover:bg-purple-500/25 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-300"
          >
            {t.caseStudy.read}
            <ArrowRight size={16} className="transition-transform group-hover/cta:translate-x-1" aria-hidden="true" />
          </Link>
        )}

        <div className="flex flex-wrap gap-4">
          {links.code && (
            <ProjectLink href={links.code} icon={Github} label={t.projects.links.code} srLabel={t.projects.linkLabels.code(title)} />
          )}
          {links.demo && (
            <ProjectLink href={links.demo} icon={ExternalLink} label={t.projects.links.demo} srLabel={t.projects.linkLabels.demo(title)} />
          )}
          {links.docs && (
            <ProjectLink href={links.docs} icon={BookOpen} label={t.projects.links.docs} srLabel={t.projects.linkLabels.docs(title)} />
          )}
        </div>
      </div>

      <div className="pointer-events-none absolute inset-0 bg-purple-500/5 opacity-0 transition-opacity group-hover:opacity-100" />
    </motion.article>
  );
}
