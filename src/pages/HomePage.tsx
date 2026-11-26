import React from "react";
import { Hero } from "@/components/Hero";
import { ExperienceTimeline } from "@/components/ExperienceTimeline";
import { SkillsMatrix } from "@/components/SkillsMatrix";
import { ProjectsGrid } from "@/components/ProjectsGrid";
import { ArticlesSection } from "@/components/ArticlesSection";
import { ContactSection } from "@/components/ContactSection";
import { getActiveSections } from "@/data/profile";
import type { IHomePageProps, SectionId } from "@/interfaces";

export const HomePage: React.FC<IHomePageProps> = ({
  lang,
  onViewAllArticles,
  onSelectPost,
}) => {
  const activeSections = getActiveSections();

  return (
    <>
      {activeSections.map((key: SectionId) => {
        switch (key) {
          case "about":
            return <Hero key="about" lang={lang} />;
          case "experience":
            return <ExperienceTimeline key="experience" lang={lang} />;
          case "skills":
            return <SkillsMatrix key="skills" lang={lang} />;
          case "projects":
            return <ProjectsGrid key="projects" lang={lang} />;
          case "articles":
            return (
              <ArticlesSection
                key="articles"
                lang={lang}
                onViewAllArticles={onViewAllArticles}
                onSelectPost={onSelectPost}
              />
            );
          case "contact":
            return <ContactSection key="contact" lang={lang} />;
          default:
            return null;
        }
      })}
    </>
  );
};
