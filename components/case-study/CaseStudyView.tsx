"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowLeft, ArrowRight, BookOpen, ExternalLink, Github, Mail } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useEffect, useRef, type ReactNode } from "react";
import { caseStudyHref, getCaseStudy, getNextCaseStudy } from "@/data/caseStudies";
import { projects } from "@/data/projects";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";
import { useI18n } from "@/i18n/I18nProvider";
import type { Project } from "@/types";
import { FloatingParticles } from "../FloatingParticles";
import { GothicOrnament } from "../GothicOrnament";
import { ImageWithFallback } from "../ImageWithFallback";
import { Navigation } from "../Navigation";
import { ThemedCover } from "../ProjectCard";
import { ArchitectureFlow } from "./ArchitectureFlow";

const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.5, ease: "easeOut" },
} as const;

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <motion.section {...reveal} aria-labelledby={id} className="mt-16">
      <h2 id={id} className="mb-6 flex items-center gap-3 font-display text-2xl text-gray-100 md:text-3xl">
        <span className="text-base text-purple-400" aria-hidden="true">
          ♦
        </span>
        {title}
      </h2>
      {children}
    </motion.section>
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3 text-gray-300">
      {items.map((item) => (
        <li key={item} className="flex gap-3 leading-relaxed">
          <span className="mt-0.5 text-purple-400" aria-hidden="true">
            ♦
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function ExternalButton({ href, icon: Icon, label, srLabel }: { href: string; icon: LucideIcon; label: string; srLabel: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={srLabel}
      className="inline-flex items-center gap-2 rounded-lg border border-purple-500/30 bg-purple-500/10 px-4 py-2 text-sm text-purple-200 transition-colors hover:border-purple-400/60 hover:bg-purple-500/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-300"
    >
      <Icon size={16} aria-hidden="true" />
      {label}
    </a>
  );
}

export function CaseStudyView({ slug }: { slug: string }) {
  const { t, pick } = useI18n();
  const c = t.caseStudy;
  const headingRef = useRef<HTMLHeadingElement>(null);

  // The route only exists for slugs that have both entries (see generateStaticParams).
  const study = getCaseStudy(slug)!;
  const project = projects.find((p) => p.slug === slug) as Project;
  const next = getNextCaseStudy(slug);
  const nextProject = projects.find((p) => p.slug === next.slug) as Project;
  const { title, links } = project;

  useDocumentTitle(c.documentTitle(title));

  // Land keyboard and screen-reader users on the title after a client-side navigation.
  useEffect(() => {
    headingRef.current?.focus({ preventScroll: true });
  }, [slug]);

  return (
    <>
      <Navigation activeSection="projects" />
      <main className="relative min-h-screen overflow-x-hidden bg-gradient-to-b from-void via-[#0f0f1a] to-void px-4 pb-24 pt-28">
        <FloatingParticles />
        <GothicOrnament position="bottom-left" size="xlarge" className="opacity-90" />
        <GothicOrnament position="bottom-right" size="xlarge" className="opacity-90" />

        <article className="relative z-10 mx-auto max-w-4xl">
          <Link
            href="/#projects"
            className="group inline-flex items-center gap-2 rounded text-sm text-purple-300 transition-colors hover:text-purple-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-300"
          >
            <ArrowLeft size={16} className="transition-transform group-hover:-translate-x-1" aria-hidden="true" />
            {c.back}
          </Link>

          <motion.header
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mt-8"
          >
            <div className="mb-4 flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-wider">
              <span className="rounded-full border border-purple-400/40 bg-purple-500/10 px-3 py-1 text-purple-200">
                {c.label}
              </span>
              <span className="rounded-full border border-purple-500/20 px-3 py-1 text-gray-400">
                {pick(project.category)}
              </span>
              {project.context && (
                <span className="rounded-full border border-amber-300/30 px-3 py-1 text-amber-200/90">
                  {pick(project.context)}
                </span>
              )}
            </div>

            <h1
              ref={headingRef}
              tabIndex={-1}
              className="text-glow font-display text-4xl text-gray-100 focus:outline-none md:text-6xl"
            >
              {title}
            </h1>
            <div className="mt-5 h-1 w-20 bg-purple-500" aria-hidden="true" />
            <p className="mt-6 max-w-3xl text-lg leading-relaxed text-purple-100/80">{pick(project.tagline)}</p>

            <div className="mt-6 flex flex-wrap gap-3">
              {links.code && (
                <ExternalButton href={links.code} icon={Github} label={t.projects.links.code} srLabel={t.projects.linkLabels.code(title)} />
              )}
              {links.demo && (
                <ExternalButton href={links.demo} icon={ExternalLink} label={t.projects.links.demo} srLabel={t.projects.linkLabels.demo(title)} />
              )}
              {links.docs && (
                <ExternalButton href={links.docs} icon={BookOpen} label={t.projects.links.docs} srLabel={t.projects.linkLabels.docs(title)} />
              )}
            </div>

            <ul className="mt-6 flex flex-wrap gap-2" aria-label={t.projects.stackLabel}>
              {project.stack.map((tech) => (
                <li
                  key={tech}
                  className="rounded-full border border-purple-500/20 bg-purple-500/10 px-3 py-1 text-xs text-purple-300"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </motion.header>

          <motion.figure
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="relative mt-10 overflow-hidden rounded-xl border border-purple-500/20 bg-[#0d0d16] shadow-2xl shadow-purple-950/40"
          >
            <GothicOrnament position="top-left" size="small" className="opacity-30" />
            <GothicOrnament position="top-right" size="small" className="opacity-30" />
            {project.image ? (
              <div className="flex justify-center p-4 md:p-8">
                <ImageWithFallback
                  src={project.image.src}
                  alt={pick(project.image.alt)}
                  className="max-h-[480px] w-auto rounded-lg"
                  fallback={
                    <div className="h-64 w-full">
                      <ThemedCover project={project} category={pick(project.category)} />
                    </div>
                  }
                />
              </div>
            ) : (
              <div className="h-64">
                <ThemedCover project={project} category={pick(project.category)} />
              </div>
            )}
          </motion.figure>

          <motion.section {...reveal} aria-labelledby="at-a-glance" className="mt-12">
            <h2 id="at-a-glance" className="sr-only">
              {c.atAGlance}
            </h2>
            <dl className="grid grid-cols-2 gap-4 md:grid-cols-4">
              {study.facts.map((fact) => (
                <div
                  key={fact.value + fact.label.en}
                  className="flex flex-col-reverse rounded-lg border border-purple-500/20 bg-purple-950/20 p-4"
                >
                  <dt className="mt-1 text-xs leading-snug text-gray-400">{pick(fact.label)}</dt>
                  <dd className="text-glow font-display text-3xl text-purple-300">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </motion.section>

          <Section id="challenge" title={c.challenge}>
            <div className="space-y-4 leading-relaxed text-gray-300">
              {pick(study.challenge).map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </Section>

          <Section id="approach" title={c.approach}>
            <div className="space-y-4 leading-relaxed text-gray-300">
              {pick(study.approach).map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </Section>

          <Section id="architecture" title={c.architecture}>
            <div className="grid items-start gap-10 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
              <ArchitectureFlow steps={study.architecture.steps} label={c.flowLabel(title)} />
              <Bullets items={pick(study.architecture.notes)} />
            </div>
          </Section>

          <Section id="decisions" title={c.decisions}>
            <ol className="space-y-6">
              {study.decisions.map((decision, index) => (
                <li
                  key={decision.title.en}
                  className="relative rounded-lg border border-purple-500/20 bg-gradient-to-br from-purple-950/20 to-transparent p-6"
                >
                  <div className="mb-4 flex items-baseline gap-4">
                    <span className="font-display text-2xl text-purple-500/70" aria-hidden="true">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h3 className="text-lg font-semibold text-gray-100">{pick(decision.title)}</h3>
                  </div>
                  <dl className="grid gap-4 text-sm leading-relaxed md:grid-cols-2">
                    <div>
                      <dt className="mb-1 font-display text-xs uppercase tracking-[0.2em] text-purple-400">
                        {c.decision}
                      </dt>
                      <dd className="text-gray-300">{pick(decision.decision)}</dd>
                    </div>
                    <div className="rounded-md border-l-2 border-amber-300/40 pl-4">
                      <dt className="mb-1 font-display text-xs uppercase tracking-[0.2em] text-amber-200/80">
                        {c.tradeoff}
                      </dt>
                      <dd className="text-gray-400">{pick(decision.tradeoff)}</dd>
                    </div>
                  </dl>
                  {decision.source && (
                    <a
                      href={decision.source}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-1.5 rounded text-xs text-purple-300 transition-colors hover:text-purple-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-300"
                    >
                      <BookOpen size={14} aria-hidden="true" />
                      {c.source}
                    </a>
                  )}
                </li>
              ))}
            </ol>
          </Section>

          <Section id="quality" title={study.qualityTitle ? pick(study.qualityTitle) : c.quality}>
            <Bullets items={pick(study.quality)} />
          </Section>

          <Section id="next-steps" title={c.nextSteps}>
            {study.nextStepsNote && <p className="mb-4 text-gray-400">{pick(study.nextStepsNote)}</p>}
            <Bullets items={pick(study.nextSteps)} />
          </Section>

          <motion.footer {...reveal} className="mt-20 grid gap-6 md:grid-cols-2">
            <Link
              href={caseStudyHref(next.slug)}
              className="group rounded-lg border border-purple-500/20 bg-purple-950/20 p-6 transition-colors hover:border-purple-400/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-300"
            >
              <span className="font-display text-xs uppercase tracking-[0.2em] text-purple-400">{c.next}</span>
              <span className="mt-2 flex items-center justify-between gap-3 text-xl text-gray-100">
                {nextProject.title}
                <ArrowRight className="text-purple-400 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </span>
              <span className="mt-2 block text-sm text-gray-400">{pick(nextProject.tagline)}</span>
            </Link>

            <div className="rounded-lg border border-purple-500/20 bg-gradient-to-br from-purple-900/30 to-transparent p-6">
              <p className="font-display text-xl text-gray-100">{c.ctaTitle}</p>
              <p className="mt-2 text-sm text-gray-400">{c.ctaText}</p>
              <Link
                href="/#contact"
                className="mt-4 inline-flex items-center gap-2 rounded-lg bg-purple-500 px-5 py-2.5 text-sm text-white shadow-lg shadow-purple-500/20 transition-colors hover:bg-purple-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-300"
              >
                <Mail size={16} aria-hidden="true" />
                {c.ctaButton}
              </Link>
            </div>
          </motion.footer>
        </article>
      </main>
    </>
  );
}
