"use client";

import { Toaster } from "sonner";
import { useI18n } from "@/i18n/I18nProvider";
import type { SectionId } from "@/lib/sections";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";
import { useHashSection } from "@/hooks/useHashSection";
import { Navigation } from "@/components/Navigation";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Projects } from "@/components/Projects";
import { Skills } from "@/components/Skills";
import { Experience } from "@/components/Experience";
import { Contact } from "@/components/Contact";
import { CardFlip } from "@/components/CardFlip";

function renderSection(section: SectionId, onBack: () => void) {
  switch (section) {
    case "about":
      return <About onBack={onBack} />;
    case "projects":
      return <Projects onBack={onBack} />;
    case "skills":
      return <Skills onBack={onBack} />;
    case "experience":
      return <Experience onBack={onBack} />;
    case "contact":
      return <Contact onBack={onBack} />;
  }
}

export default function Home() {
  const { section, goHome } = useHashSection();
  const { t } = useI18n();
  useDocumentTitle(t.meta.title);

  return (
    <>
      <Navigation activeSection={section} onHome={goHome} />
      <main>
        <CardFlip viewKey={section ?? "home"}>
          {section ? renderSection(section, goHome) : <Hero />}
        </CardFlip>
      </main>
      <Toaster position="bottom-right" theme="dark" />
    </>
  );
}
