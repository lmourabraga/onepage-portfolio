import React, { useState, useEffect, useMemo } from "react";
import {
  CosmicBackground,
  ErrorBoundary,
  Footer,
  Navbar,
} from "@/components/common";
import {
  HomePage,
  AllPostsPage,
  PostPage,
  SearchResultsPage,
  ErrorPage,
} from "@/pages";
import {
  generalData,
  aboutData,
  DEFAULT_SECTION_ORDER,
  getEnabledLanguages,
  getInitialLanguage,
  getLocalizedPostsByCategory,
  isSectionEnabled,
  resolveLocalizedText,
} from "@/data";
import { translations } from "@/data/translations";
import { updateSeoMeta } from "@/utils/seo";
import { scrollToSectionById } from "@/utils/scroll";
import type { IPostItem, Language, SectionId, ViewType } from "@/interfaces";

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
  const siteBaseUrl = (
    resolveLocalizedText(generalData.website, activeLang) ||
    "https://lmourabraga.com"
  ).replace(/\/$/, "");

  const localizedArticles = useMemo(
    () => getLocalizedPostsByCategory("articles", activeLang),
    [activeLang],
  );
  const localizedProjects = useMemo(
    () => getLocalizedPostsByCategory("projects", activeLang),
    [activeLang],
  );

  const findArticle = (slug: string): IPostItem | undefined =>
    localizedArticles.find((post) => post.slug === slug);

  const findProject = (slug: string): IPostItem | undefined =>
    localizedProjects.find((project) => project.slug === slug);

  const handleNavigateToHomeTop = () => {
    setView("home");
    window.location.hash = "";
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleNavigateToHomeSection = (sectionId: string) => {
    setView("home");
    window.location.hash = `#${sectionId}`;
    setTimeout(() => {
      if (!scrollToSectionById(sectionId, "smooth")) {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    }, 100);
  };

  const handleSelectArticle = (slug: string) => {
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

  const handleArticleSearch = (query: string) => {
    if (!articlesEnabled) return;
    setSearchQuery(query);
    setSearchTag("");
    setView("search");
    window.location.hash = query
      ? `#/search?query=${encodeURIComponent(query)}`
      : "#/search";
  };

  const handleArticleTagClick = (tag: string) => {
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

  const handleNavigateToAllProjects = () => {
    if (!projectsEnabled) return;
    window.location.hash = "#all-projects";
    setView("all-projects");
    window.scrollTo({ top: 0, behavior: "smooth" });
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
      } else if (
        articlesEnabled &&
        (hash.startsWith("#/post/") || hash.startsWith("#post/"))
      ) {
        const slug = decodeURIComponent(hash.split("/").pop() || "");
        setCurrentSlug(slug);
        setView("post");
      } else if (hash.startsWith("#/search") || hash.startsWith("#search")) {
        const paramsPart = hash.includes("?") ? hash.split("?")[1] : "";
        const params = new URLSearchParams(paramsPart);
        const q = params.get("query") || "";
        const t = params.get("tag") || "";
        const cat =
          params.get("category") === "projects" ? "projects" : "articles";

        if (cat === "projects" && projectsEnabled) {
          setSearchQuery(q);
          setSearchTag(t);
          setView("project-search");
        } else if (articlesEnabled) {
          setSearchQuery(q);
          setSearchTag(t);
          setView("search");
        } else {
          setView("home");
        }
      } else if (hash === "#error") {
        setView("error");
      } else if (
        projectsEnabled &&
        (hash === "#all-projects" || hash === "#/projects")
      ) {
        setView("all-projects");
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else if (
        articlesEnabled &&
        (hash === "#all-articles" || hash === "#/articles")
      ) {
        setView("all-articles");
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        setView("home");

        const sectionId = hash.replace(/^#/, "") as SectionId;
        if (
          sectionId &&
          DEFAULT_SECTION_ORDER.includes(sectionId) &&
          isSectionEnabled(sectionId)
        ) {
          setTimeout(() => {
            scrollToSectionById(sectionId, "smooth");
          }, 50);
        } else {
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      }
    };

    parseHash();
    window.addEventListener("hashchange", parseHash);
    return () => window.removeEventListener("hashchange", parseHash);
  }, [articlesEnabled, projectsEnabled]);

  useEffect(() => {
    const t = translations[activeLang];
    const authorName = resolveLocalizedText(generalData.name, activeLang);
    const authorRole = resolveLocalizedText(generalData.title, activeLang);
    const homeTitle = authorRole
      ? `${authorName} — ${authorRole}`
      : authorName;
    const summaryText = resolveLocalizedText(aboutData.summary, activeLang);

    if (view === "project") {
      const project = localizedProjects.find((p) => p.slug === currentSlug);
      updateSeoMeta(
        project
          ? {
              title: project.title,
              description: project.excerpt,
              canonicalUrl: `${siteBaseUrl}/#/project/${currentSlug}`,
              lang: activeLang,
            }
          : {
              title: t.projects.notFoundTitle,
              description: t.projects.notFoundSubtitle,
              canonicalUrl: `${siteBaseUrl}/#all-projects`,
              lang: activeLang,
            },
      );
    } else if (view === "post") {
      const article = localizedArticles.find((a) => a.slug === currentSlug);
      updateSeoMeta(
        article
          ? {
              title: article.title,
              description: article.excerpt,
              canonicalUrl: `${siteBaseUrl}/#/post/${currentSlug}`,
              lang: activeLang,
            }
          : {
              title: t.articles.notFoundTitle,
              description: t.articles.notFoundSubtitle,
              canonicalUrl: `${siteBaseUrl}/#all-articles`,
              lang: activeLang,
            },
      );
    } else if (view === "project-search") {
      const params = new URLSearchParams();
      params.set("category", "projects");
      if (searchQuery) params.set("query", searchQuery);
      if (searchTag) params.set("tag", searchTag);
      updateSeoMeta({
        title: `${t.projects.breadcrumbLabel} — ${t.search.title}`,
        description: searchQuery
          ? `${t.search.resultsFor} "${searchQuery}"`
          : searchTag
            ? `${t.search.tagTitle} #${searchTag}`
            : t.projects.subtitle,
        canonicalUrl: `${siteBaseUrl}/#/search?${params.toString()}`,
        lang: activeLang,
      });
    } else if (view === "search") {
      const params = new URLSearchParams();
      if (searchQuery) params.set("query", searchQuery);
      if (searchTag) params.set("tag", searchTag);
      const querySuffix = params.toString();
      updateSeoMeta({
        title: t.search.title,
        description: searchQuery
          ? `${t.search.resultsFor} "${searchQuery}"`
          : searchTag
            ? `${t.search.tagTitle} #${searchTag}`
            : t.articles.subtitle,
        canonicalUrl: `${siteBaseUrl}/#/search${querySuffix ? `?${querySuffix}` : ""}`,
        lang: activeLang,
      });
    } else if (view === "error") {
      updateSeoMeta({
        title: t.error.title,
        description: t.error.subtitle,
        canonicalUrl: `${siteBaseUrl}/#error`,
        lang: activeLang,
      });
    } else if (view === "all-projects") {
      updateSeoMeta({
        title: t.projects.title,
        description: t.projects.subtitle,
        canonicalUrl: `${siteBaseUrl}/#all-projects`,
        lang: activeLang,
      });
    } else if (view === "all-articles") {
      updateSeoMeta({
        title: t.articles.title,
        description: t.articles.subtitle,
        canonicalUrl: `${siteBaseUrl}/#all-articles`,
        lang: activeLang,
      });
    } else {
      updateSeoMeta({
        title: homeTitle,
        description: summaryText,
        canonicalUrl: siteBaseUrl,
        lang: activeLang,
      });
    }
  }, [
    activeLang,
    currentSlug,
    localizedArticles,
    localizedProjects,
    searchQuery,
    searchTag,
    siteBaseUrl,
    view,
  ]);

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
            <AllPostsPage
              lang={activeLang}
              category="articles"
              onBackToHome={handleNavigateToHomeTop}
              onSelectPost={handleSelectArticle}
              onSearch={handleArticleSearch}
              onTagClick={handleArticleTagClick}
            />
          ) : projectsEnabled && view === "all-projects" ? (
            <AllPostsPage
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
              post={findArticle(currentSlug)}
              onBackToPosts={handleBackToArticles}
              onBackToHome={handleNavigateToHomeTop}
              onNavigateToPost={handleSelectArticle}
              onSearch={handleArticleSearch}
              onTagClick={handleArticleTagClick}
            />
          ) : projectsEnabled && view === "project" ? (
            <PostPage
              lang={activeLang}
              category="projects"
              post={findProject(currentSlug)}
              onBackToPosts={handleBackToProjects}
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
              onBackToPosts={handleBackToArticles}
              onSelectPost={handleSelectArticle}
              onSearch={handleArticleSearch}
              onTagClick={handleArticleTagClick}
            />
          ) : projectsEnabled && view === "project-search" ? (
            <SearchResultsPage
              lang={activeLang}
              category="projects"
              query={searchQuery}
              tag={searchTag}
              onBackToHome={handleNavigateToHomeTop}
              onBackToPosts={handleBackToProjects}
              onSelectPost={handleSelectProject}
              onSearch={handleProjectSearch}
              onTagClick={handleProjectTagClick}
            />
          ) : view === "error" ? (
            <ErrorPage
              lang={activeLang}
              onBackToHome={handleNavigateToHomeTop}
              onBackToPosts={
                articlesEnabled ? handleBackToArticles : undefined
              }
            />
          ) : (
            <HomePage
              lang={activeLang}
              onViewAllArticles={handleNavigateToAllArticles}
              onViewAllProjects={handleNavigateToAllProjects}
              onSelectArticle={handleSelectArticle}
              onSelectProject={handleSelectProject}
              onArticleTagClick={handleArticleTagClick}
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
