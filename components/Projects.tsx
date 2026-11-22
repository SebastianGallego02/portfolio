"use client";

import { featuredProjects, otherProjects } from "@/data/projects";
import { useI18n } from "@/i18n/I18nProvider";
import { AccentTitle } from "./AccentTitle";
import { ProjectCard } from "./ProjectCard";
import { SectionLayout } from "./SectionLayout";

interface ProjectsProps {
  onBack: () => void;
}

export function Projects({ onBack }: ProjectsProps) {
  const { t } = useI18n();

  return (
    <SectionLayout
      id="projects"
      onBack={onBack}
      width="max-w-7xl"
      title={<AccentTitle value={t.projects.title} />}
      subtitle={t.projects.subtitle}
    >
      <ul className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
        {featuredProjects.map((project, index) => (
          <li key={project.slug} className="flex">
            <ProjectCard project={project} index={index} />
          </li>
        ))}
      </ul>

      {otherProjects.length > 0 && (
        <div className="mt-20">
          <h3 className="mb-8 text-center font-display text-2xl tracking-[0.1em] text-gray-100">
            <AccentTitle value={t.projects.moreTitle} />
          </h3>
          <ul className="mx-auto grid max-w-4xl gap-8 md:grid-cols-2">
            {otherProjects.map((project, index) => (
              <li key={project.slug} className="flex">
                <ProjectCard
                  project={project}
                  index={featuredProjects.length + index}
                  variant="compact"
                />
              </li>
            ))}
          </ul>
        </div>
      )}
    </SectionLayout>
  );
}
