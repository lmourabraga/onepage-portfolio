import React from "react";
import {
  AboutSection,
  ContactSection,
  ExperienceSection,
  OnepageSection,
  PostsSection,
  SkillsSection,
} from "@/components/sections";
import { getActiveSections } from "@/data";
import type { IHomePageProps, SectionId } from "@/interfaces";

export const HomePage: React.FC<IHomePageProps> = ({
  lang,
  onViewAllArticles,
  onViewAllProjects,
  onSelectArticle,
  onSelectProject,
  onArticleTagClick,
  onProjectTagClick,
}) => {
  const activeSections = getActiveSections();

  return (
    <>
      {activeSections.map((key: SectionId) => {
        switch (key) {
          case "about":
            return (
              <OnepageSection
                key="about"
                id="about"
                lang={lang}
                title={false}
                subtitle={false}
              >
                <AboutSection lang={lang} />
              </OnepageSection>
            );
          case "experience":
            return (
              <OnepageSection
                key="experience"
                id="experience"
                lang={lang}
                title
                subtitle
              >
                <ExperienceSection lang={lang} />
              </OnepageSection>
            );
          case "skills":
            return (
              <OnepageSection
                key="skills"
                id="skills"
                lang={lang}
                title
                subtitle
              >
                <SkillsSection lang={lang} />
              </OnepageSection>
            );
          case "projects":
            return (
              <OnepageSection
                key="projects"
                id="projects"
                lang={lang}
                title
                subtitle
              >
                <PostsSection
                  lang={lang}
                  category="projects"
                  listingType="load-more"
                  onViewAll={onViewAllProjects}
                  onSelectPost={onSelectProject}
                  onTagClick={onProjectTagClick}
                />
              </OnepageSection>
            );
          case "articles":
            return (
              <OnepageSection
                key="articles"
                id="articles"
                lang={lang}
                title
                subtitle
              >
                <PostsSection
                  lang={lang}
                  category="articles"
                  listingType="carousel"
                  onViewAll={onViewAllArticles}
                  onSelectPost={onSelectArticle}
                  onTagClick={onArticleTagClick}
                />
              </OnepageSection>
            );
          case "contact":
            return (
              <OnepageSection
                key="contact"
                id="contact"
                lang={lang}
                title
                subtitle
              >
                <ContactSection lang={lang} />
              </OnepageSection>
            );
          default:
            return null;
        }
      })}
    </>
  );
};
