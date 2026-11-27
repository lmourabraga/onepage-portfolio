import React, { useState, useEffect } from "react";
import { Navbar } from "@/components/Navbar";
import { CosmicBackground } from "@/components/CosmicBackground";
import { Footer } from "@/components/Footer";
import { ErrorBoundary } from "@/components/ErrorBoundary";
import {
  HomePage,
  AllArticlesPage,
  PostPage,
  SearchResultsPage,
  ErrorPage,
} from "@/pages";
import {
  generalData,
  aboutData,
  articlesData,
  projectsData,
  DEFAULT_SECTION_ORDER,
  getEnabledLanguages,
  getInitialLanguage,
  isSectionEnabled,
} from "@/data";
import { updateSeoMeta } from "@/utils/seo";
import type { IArticleItem, Language, SectionId, ViewType } from "@/interfaces";

const findArticle = (slug: string): IArticleItem | undefined =>
  articlesData.items.find((article) => article.slug === slug);

const findProject = (slug: string): IArticleItem | undefined =>
  projectsData.items.find((project) => project.slug === slug);

export const App: React.FC = () => {
  const [lang, setLang] = useState<Language>(() => getInitialLanguage());
  const [view, setView] = useState<ViewType>("home");
  const [currentSlug, setCurrentSlug] = useState<string>("");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [searchTag, setSearchTag] = useState<string>("");

  const enabledLanguages = getEnabledLanguages();
  const activeLang: Language = enabledLanguages.includes(lang)
    ? lang
    : enabledLanguages[0];
  const articlesEnabled = isSectionEnabled("articles");
  const projectsEnabled = isSectionEnabled("projects");
  const siteBaseUrl = (generalData.website || "https://lmourabraga.com").replace(
    /\/$/,
    "",
  );

  const handleNavigateToHomeTop = () => {
    setView("home");
    window.location.hash = "";
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleNavigateToHomeSection = (sectionId: string) => {
    setView("home");
    window.location.hash = `#${sectionId}`;
    setTimeout(() => {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    }, 100);
  };

  const handleSelectPost = (slug: string) => {
    if (!articlesEnabled) return;
    setCurrentSlug(slug);
    setView("post");
    window.location.hash = `#/post/${slug}`;
  };

  const handleBackToArticles = () => {
    if (!articlesEnabled) {
      handleNavigateToHomeTop();
      return;
    }
    setView("all-articles");
    window.location.hash = "#all-articles";
  };

  const handleNavigateToAllArticles = () => {
    if (!articlesEnabled) return;
    window.location.hash = "#all-articles";
    setView("all-articles");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSearch = (query: string) => {
    if (!articlesEnabled) return;
    setSearchQuery(query);
    setSearchTag("");
    setView("search");
    window.location.hash = query
      ? `#/search?query=${encodeURIComponent(query)}`
      : "#/search";
  };

  const handleTagClick = (tag: string) => {
    if (!articlesEnabled) return;
    setSearchTag(tag);
    setSearchQuery("");
    if (!tag) {
      handleBackToArticles();
      return;
    }
    setView("search");
    window.location.hash = `#/search?tag=${encodeURIComponent(tag)}`;
  };

  const handleSelectProject = (slug: string) => {
    if (!projectsEnabled) return;
    setCurrentSlug(slug);
    setView("project");
    window.location.hash = `#/project/${slug}`;
  };

  const handleBackToProjects = () => {
    if (!projectsEnabled) {
      handleNavigateToHomeTop();
      return;
    }
    setView("all-projects");
    window.location.hash = "#all-projects";
  };

  const handleProjectSearch = (query: string) => {
    if (!projectsEnabled) return;
    setSearchQuery(query);
    setSearchTag("");
    setView("project-search");
    window.location.hash = query
      ? `#/search?category=projects&query=${encodeURIComponent(query)}`
      : "#/search?category=projects";
  };

  const handleProjectTagClick = (tag: string) => {
    if (!projectsEnabled) return;
    setSearchTag(tag);
    setSearchQuery("");
    if (!tag) {
      handleBackToProjects();
      return;
    }
    setView("project-search");
    window.location.hash = `#/search?category=projects&tag=${encodeURIComponent(tag)}`;
  };

  useEffect(() => {
    const parseHash = () => {
      const { hash } = window.location;

      if (
        projectsEnabled &&
        (hash.startsWith("#/project/") || hash.startsWith("#project/"))
      ) {
        const slug = decodeURIComponent(hash.split("/").pop() || "");
        setCurrentSlug(slug);
        setView("project");
        const project = findProject(slug);
        updateSeoMeta(
          project
            ? {
                title: project.title,
                description: project.excerpt,
                canonicalUrl: `${siteBaseUrl}/#/project/${slug}`,
              }
            : {
                title: `Project Not Found — ${generalData.name}`,
                description: "The requested project could not be found.",
                canonicalUrl: `${siteBaseUrl}/#all-projects`,
              },
        );
      } else if (
        articlesEnabled &&
        (hash.startsWith("#/post/") || hash.startsWith("#post/"))
      ) {
        const slug = decodeURIComponent(hash.split("/").pop() || "");
        setCurrentSlug(slug);
        setView("post");
        const article = findArticle(slug);
        updateSeoMeta(
          article
            ? {
                title: article.title,
                description: article.excerpt,
                canonicalUrl: `${siteBaseUrl}/#/post/${slug}`,
              }
            : {
                title: `Article Not Found — ${generalData.name}`,
                description: "The requested article could not be found.",
                canonicalUrl: `${siteBaseUrl}/#all-articles`,
              },
        );
      } else if (hash.startsWith("#/search") || hash.startsWith("#search")) {
        const paramsPart = hash.includes("?") ? hash.split("?")[1] : "";
        const params = new URLSearchParams(paramsPart);
        const q = params.get("query") || "";
        const t = params.get("tag") || "";
        const cat = params.get("category") === "projects" ? "projects" : "articles";

        if (cat === "projects" && projectsEnabled) {
          setSearchQuery(q);
          setSearchTag(t);
          setView("project-search");
          updateSeoMeta({
            title: `Project Search — ${generalData.name}`,
            description: q
              ? `Project results for "${q}"`
              : t
                ? `Tag #${t} projects`
                : "Project search results",
            canonicalUrl: `${siteBaseUrl}/#/search${paramsPart ? `?${paramsPart}` : ""}`,
          });
        } else if (articlesEnabled) {
          setSearchQuery(q);
          setSearchTag(t);
          setView("search");
          updateSeoMeta({
            title: `Search Results — ${generalData.name}`,
            description: q
              ? `Results for "${q}"`
              : t
                ? `Tag #${t} articles`
                : "Search results",
            canonicalUrl: `${siteBaseUrl}/#/search${paramsPart ? `?${paramsPart}` : ""}`,
          });
        } else {
          setView("home");
        }
      } else if (hash === "#error") {
        setView("error");
        updateSeoMeta({
          title: `Error — ${generalData.name}`,
          description: "An error occurred",
          canonicalUrl: `${siteBaseUrl}/#error`,
        });
      } else if (
        projectsEnabled &&
        (hash === "#all-projects" || hash === "#/projects")
      ) {
        setView("all-projects");
        window.scrollTo({ top: 0, behavior: "smooth" });
        updateSeoMeta({
          title: `All Projects & Case Studies — ${generalData.name}`,
          description:
            "Explore enterprise projects and architectural case studies highlighting performance, scalability, and modern software engineering.",
          canonicalUrl: `${siteBaseUrl}/#all-projects`,
        });
      } else if (
        articlesEnabled &&
        (hash === "#all-articles" || hash === "#/articles")
      ) {
        setView("all-articles");
        window.scrollTo({ top: 0, behavior: "smooth" });
        updateSeoMeta({
          title: `All Articles & Insights — ${generalData.name}`,
          description:
            "Explore technical writings on software engineering, front-end architecture, and scalable systems.",
          canonicalUrl: `${siteBaseUrl}/#all-articles`,
        });
      } else {
        setView("home");
        updateSeoMeta({
          title: `${generalData.name} — ${generalData.title}`,
          description: aboutData.summary,
          canonicalUrl: siteBaseUrl,
        });

        const sectionId = hash.replace(/^#/, "") as SectionId;
        if (
          sectionId &&
          DEFAULT_SECTION_ORDER.includes(sectionId) &&
          isSectionEnabled(sectionId)
        ) {
          setTimeout(() => {
            document
              .getElementById(sectionId)
              ?.scrollIntoView({ behavior: "smooth", block: "start" });
          }, 50);
        } else {
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      }
    };

    parseHash();
    window.addEventListener("hashchange", parseHash);
    return () => window.removeEventListener("hashchange", parseHash);
  }, [articlesEnabled, projectsEnabled, siteBaseUrl]);

  return (
    <ErrorBoundary lang={activeLang}>
      <div className="min-h-screen bg-slate-950 text-slate-100 selection:bg-brand-500 selection:text-white relative flex flex-col">
        <CosmicBackground />
        <Navbar
          currentLang={activeLang}
          onLanguageChange={setLang}
          currentView={view}
          onNavigateSection={handleNavigateToHomeSection}
          onNavigateToHomeTop={handleNavigateToHomeTop}
        />
        <main className="relative z-10 flex-1 flex flex-col">
          {articlesEnabled && view === "all-articles" ? (
            <AllArticlesPage
              lang={activeLang}
              category="articles"
              onBackToHome={handleNavigateToHomeTop}
              onSelectPost={handleSelectPost}
              onSearch={handleSearch}
              onTagClick={handleTagClick}
            />
          ) : projectsEnabled && view === "all-projects" ? (
            <AllArticlesPage
              lang={activeLang}
              category="projects"
              onBackToHome={handleNavigateToHomeTop}
              onSelectPost={handleSelectProject}
              onSearch={handleProjectSearch}
              onTagClick={handleProjectTagClick}
            />
          ) : articlesEnabled && view === "post" ? (
            <PostPage
              lang={activeLang}
              category="articles"
              article={findArticle(currentSlug)}
              onBackToArticles={handleBackToArticles}
              onBackToHome={handleNavigateToHomeTop}
              onNavigateToPost={handleSelectPost}
              onSearch={handleSearch}
              onTagClick={handleTagClick}
            />
          ) : projectsEnabled && view === "project" ? (
            <PostPage
              lang={activeLang}
              category="projects"
              article={findProject(currentSlug)}
              onBackToArticles={handleBackToProjects}
              onBackToHome={handleNavigateToHomeTop}
              onNavigateToPost={handleSelectProject}
              onSearch={handleProjectSearch}
              onTagClick={handleProjectTagClick}
            />
          ) : articlesEnabled && view === "search" ? (
            <SearchResultsPage
              lang={activeLang}
              category="articles"
              query={searchQuery}
              tag={searchTag}
              onBackToHome={handleNavigateToHomeTop}
              onBackToArticles={handleBackToArticles}
              onSelectPost={handleSelectPost}
              onSearch={handleSearch}
              onTagClick={handleTagClick}
            />
          ) : projectsEnabled && view === "project-search" ? (
            <SearchResultsPage
              lang={activeLang}
              category="projects"
              query={searchQuery}
              tag={searchTag}
              onBackToHome={handleNavigateToHomeTop}
              onBackToArticles={handleBackToProjects}
              onSelectPost={handleSelectProject}
              onSearch={handleProjectSearch}
              onTagClick={handleProjectTagClick}
            />
          ) : view === "error" ? (
            <ErrorPage
              lang={activeLang}
              onBackToHome={handleNavigateToHomeTop}
              onBackToArticles={
                articlesEnabled ? handleBackToArticles : undefined
              }
            />
          ) : (
            <HomePage
              lang={activeLang}
              onViewAllArticles={handleNavigateToAllArticles}
              onSelectPost={handleSelectPost}
              onSelectProject={handleSelectProject}
              onArticleTagClick={handleTagClick}
              onProjectTagClick={handleProjectTagClick}
            />
          )}
        </main>
        <Footer lang={activeLang} onNavigateHome={handleNavigateToHomeTop} />
      </div>
    </ErrorBoundary>
  );
};

export default App;
