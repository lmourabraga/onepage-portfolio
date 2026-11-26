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
import rawMockArticles from "@/data/mockArticles.json";
import {
  profileData,
  getEnabledLanguages,
  getInitialLanguage,
  isSectionEnabled,
} from "@/data/profile";
import { updateSeoMeta } from "@/utils/seo";
import type { IArticleItem, Language, SectionId, ViewType } from "@/interfaces";

const ARTICLES_LIST: IArticleItem[] = rawMockArticles as IArticleItem[];

const VALID_SECTION_IDS: SectionId[] = [
  "about",
  "experience",
  "skills",
  "projects",
  "articles",
  "contact",
];

const findArticle = (slug: string): IArticleItem | undefined =>
  ARTICLES_LIST.find((article) => article.slug === slug);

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
  const siteBaseUrl = (profileData.website || "https://lmourabraga.com").replace(
    /\/$/,
    "",
  );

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

  useEffect(() => {
    const parseHash = () => {
      const { hash } = window.location;

      if (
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
                title: `Article Not Found — ${profileData.name}`,
                description: "The requested article could not be found.",
                canonicalUrl: `${siteBaseUrl}/#all-articles`,
              },
        );
      } else if (
        articlesEnabled &&
        (hash.startsWith("#/search") || hash.startsWith("#search"))
      ) {
        const paramsPart = hash.includes("?") ? hash.split("?")[1] : "";
        const params = new URLSearchParams(paramsPart);
        const q = params.get("query") || "";
        const t = params.get("tag") || "";
        setSearchQuery(q);
        setSearchTag(t);
        setView("search");
        updateSeoMeta({
          title: `Search Results — ${profileData.name}`,
          description: q
            ? `Results for "${q}"`
            : t
              ? `Tag #${t} articles`
              : "Search results",
          canonicalUrl: `${siteBaseUrl}/#/search${paramsPart ? `?${paramsPart}` : ""}`,
        });
      } else if (hash === "#error") {
        setView("error");
        updateSeoMeta({
          title: `Error — ${profileData.name}`,
          description: "An error occurred",
          canonicalUrl: `${siteBaseUrl}/#error`,
        });
      } else if (
        articlesEnabled &&
        (hash === "#all-articles" || hash === "#/articles")
      ) {
        setView("all-articles");
        window.scrollTo({ top: 0, behavior: "smooth" });
        updateSeoMeta({
          title: `All Articles & Insights — ${profileData.name}`,
          description:
            "Explore technical writings on software engineering, front-end architecture, and scalable systems.",
          canonicalUrl: `${siteBaseUrl}/#all-articles`,
        });
      } else {
        setView("home");
        updateSeoMeta({
          title: `${profileData.name} — ${profileData.title}`,
          description: profileData.summary,
          canonicalUrl: siteBaseUrl,
        });

        const sectionId = hash.replace(/^#/, "") as SectionId;
        if (
          sectionId &&
          VALID_SECTION_IDS.includes(sectionId) &&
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
  }, [articlesEnabled, siteBaseUrl]);

  const handleNavigateToAllArticles = () => {
    if (!articlesEnabled) return;
    window.location.hash = "#all-articles";
    setView("all-articles");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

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
              onBackToHome={handleNavigateToHomeTop}
              onSelectPost={handleSelectPost}
              onSearch={handleSearch}
              onTagClick={handleTagClick}
            />
          ) : articlesEnabled && view === "post" ? (
            <PostPage
              lang={activeLang}
              article={findArticle(currentSlug)}
              onBackToArticles={handleBackToArticles}
              onBackToHome={handleNavigateToHomeTop}
              onNavigateToPost={handleSelectPost}
              onSearch={handleSearch}
              onTagClick={handleTagClick}
            />
          ) : articlesEnabled && view === "search" ? (
            <SearchResultsPage
              lang={activeLang}
              query={searchQuery}
              tag={searchTag}
              onBackToHome={handleNavigateToHomeTop}
              onBackToArticles={handleBackToArticles}
              onSelectPost={handleSelectPost}
              onSearch={handleSearch}
              onTagClick={handleTagClick}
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
            />
          )}
        </main>
        <Footer lang={activeLang} onNavigateHome={handleNavigateToHomeTop} />
      </div>
    </ErrorBoundary>
  );
};

export default App;
