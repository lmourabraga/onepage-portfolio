import React, { useState, useMemo, useEffect, useRef } from "react";
import { DynamicIcon } from "@/components/DynamicIcon";
import {
  articlesData,
  projectsData,
  getLocalizedArticles,
  getLocalizedProjects,
} from "@/data";
import { translations } from "@/data/translations";
import { ArticleThumbnail } from "@/components/ArticleThumbnail";
import type { IArticleItem, IArticlesSidebarProps } from "@/interfaces";

const TOP_OFFSET = 96; // 6rem (top-24) below sticky navbar

export const ArticlesSidebar: React.FC<IArticlesSidebarProps> = ({
  lang,
  category = "articles",
  onSearch,
  onTagClick,
  onPostClick,
  activeTag = null,
  activeQuery = "",
}) => {
  const isProjects = category === "projects";
  const tSearch = translations[lang].search || translations.en.search;
  const tArticles = translations[lang].articles || translations.en.articles;
  const tProjects = translations[lang].projects || translations.en.projects;

  const searchPlaceholder = isProjects
    ? tProjects.searchPlaceholder
    : tArticles.searchPlaceholder;
  const popularTitle = isProjects
    ? tProjects.popularTitle
    : tArticles.popularTitle;
  const tagCloudTitle = isProjects
    ? tProjects.tagCloudTitle
    : tArticles.tagCloudTitle;
  const dateIcon = isProjects
    ? projectsData.dateIcon || "Calendar"
    : articlesData.dateIcon || "Calendar";
  const postBaseHash = isProjects ? "#/project/" : "#/post/";
  const fallbackIcon = isProjects ? "FolderGit2" : "Rss";

  const sourceItems: IArticleItem[] = useMemo(
    () => (isProjects ? getLocalizedProjects(lang) : getLocalizedArticles(lang)),
    [isProjects, lang],
  );

  const [prevActiveQuery, setPrevActiveQuery] = useState(activeQuery);
  const [searchInput, setSearchInput] = useState<string>(activeQuery || "");

  const wrapperRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLElement>(null);

  if (prevActiveQuery !== activeQuery) {
    setPrevActiveQuery(activeQuery);
    setSearchInput(activeQuery || "");
  }

  useEffect(() => {
    let rafId = 0;
    let currentY = 0;
    let targetY = 0;
    let isAnimating = false;

    const calculateTargetY = (): number => {
      const wrapper = wrapperRef.current;
      const inner = innerRef.current;
      if (!wrapper || !inner || window.innerWidth < 1024) {
        return 0;
      }

      const wrapperRect = wrapper.getBoundingClientRect();
      const wrapperHeight = wrapper.offsetHeight;
      const sidebarHeight = inner.offsetHeight;
      const maxOffset = Math.max(0, wrapperHeight - sidebarHeight);

      if (maxOffset <= 0) {
        return 0;
      }

      const scrolledPastTop = TOP_OFFSET - wrapperRect.top;
      return Math.min(Math.max(0, scrolledPastTop), maxOffset);
    };

    const animate = () => {
      const inner = innerRef.current;
      if (!inner) {
        isAnimating = false;
        return;
      }

      targetY = calculateTargetY();
      const diff = targetY - currentY;

      if (Math.abs(diff) > 0.35) {
        currentY += diff * 0.14;
        inner.style.transform = `translate3d(0, ${currentY.toFixed(2)}px, 0)`;
        rafId = requestAnimationFrame(animate);
      } else {
        currentY = targetY;
        inner.style.transform =
          currentY > 0 ? `translate3d(0, ${currentY.toFixed(2)}px, 0)` : "";
        isAnimating = false;
      }
    };

    const requestTick = () => {
      if (window.innerWidth < 1024) {
        if (innerRef.current) {
          innerRef.current.style.transform = "";
        }
        currentY = 0;
        targetY = 0;
        return;
      }

      targetY = calculateTargetY();
      if (!isAnimating) {
        isAnimating = true;
        rafId = requestAnimationFrame(animate);
      }
    };

    const resizeObserver =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(() => requestTick())
        : null;

    if (resizeObserver) {
      if (wrapperRef.current) resizeObserver.observe(wrapperRef.current);
      if (innerRef.current) resizeObserver.observe(innerRef.current);
    }

    window.addEventListener("scroll", requestTick, { passive: true });
    window.addEventListener("resize", requestTick, { passive: true });
    requestTick();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", requestTick);
      window.removeEventListener("resize", requestTick);
      resizeObserver?.disconnect();
    };
  }, []);

  const allTags = useMemo(() => {
    const tagsSet = new Set<string>();
    sourceItems.forEach((article) => {
      article.tags?.forEach((tag) => tagsSet.add(tag));
    });
    return Array.from(tagsSet);
  }, [sourceItems]);

  const popularPosts = useMemo(() => {
    const popular = sourceItems.filter((a) => a.popular);
    return popular.length >= 5
      ? popular.slice(0, 5)
      : sourceItems.slice(0, 5);
  }, [sourceItems]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchInput.trim()) {
      onSearch(searchInput.trim());
    }
  };

  return (
    <div ref={wrapperRef} className="h-full relative">
      <aside ref={innerRef} className="space-y-6 will-change-transform">
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-xl backdrop-blur-sm">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-2">
            <DynamicIcon name="Search" className="w-3.5 h-3.5 text-brand-400" />
            <span>{tSearch.title}</span>
          </h3>
          <form
            onSubmit={handleSearchSubmit}
            className="relative flex items-center"
          >
            <input
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder={searchPlaceholder}
              className="w-full pl-3.5 pr-11 py-2.5 rounded-xl bg-slate-950 border border-slate-700/80 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-all shadow-inner"
            />
            <button
              type="submit"
              aria-label="Search articles"
              className="absolute right-1.5 p-2 rounded-lg bg-slate-800 border border-slate-700 text-slate-200 hover:text-white hover:bg-slate-700 hover:border-brand-500 transition-colors flex items-center justify-center cursor-pointer"
            >
              <DynamicIcon name="Search" className="w-4 h-4" />
            </button>
          </form>
          {activeQuery && (
            <div className="mt-2.5 flex items-center justify-between text-xs text-slate-400">
              <span>
                {tSearch.filteredLabel} &ldquo;{activeQuery}&rdquo;
              </span>
              <button
                type="button"
                onClick={() => {
                  setSearchInput("");
                  onSearch("");
                }}
                className="text-brand-400 hover:underline cursor-pointer"
              >
                {tSearch.clearShort}
              </button>
            </div>
          )}
        </div>

        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-xl backdrop-blur-sm">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-4 flex items-center gap-2">
            <DynamicIcon
              name="TrendingUp"
              className="w-3.5 h-3.5 text-brand-400"
            />
            <span>{popularTitle}</span>
          </h3>
          <div className="space-y-3.5 divide-y divide-slate-800/80">
            {popularPosts.map((post, idx) => (
              <a
                key={post.id}
                href={`${postBaseHash}${post.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onPostClick(post.slug);
                }}
                className={`group flex items-start gap-3 hover:bg-slate-800/40 p-1.5 -mx-1.5 rounded-xl transition-all cursor-pointer ${
                  idx > 0 ? "pt-3.5" : ""
                }`}
              >
                <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl overflow-hidden shrink-0 bg-slate-950 border border-slate-800 group-hover:border-slate-700 transition-colors">
                  <ArticleThumbnail
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    containerClassName="w-full h-full relative overflow-hidden flex items-center justify-center bg-slate-950"
                    iconSize="sm"
                    fallbackIcon={fallbackIcon}
                  />
                </div>

                <div className="flex-1 min-w-0">
                  <h4 className="text-xs sm:text-sm font-semibold text-white group-hover:text-brand-400 transition-colors line-clamp-2 leading-snug">
                    {post.title}
                  </h4>
                  <div className="flex items-center gap-1 text-[11px] text-slate-400 mt-1.5">
                    <DynamicIcon
                      name={dateIcon}
                      className="w-3 h-3 text-brand-500 shrink-0"
                    />
                    <span>{post.date}</span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>

        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-xl backdrop-blur-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-2">
              <DynamicIcon name="Tag" className="w-3.5 h-3.5 text-brand-400" />
              <span>{tagCloudTitle}</span>
            </h3>
            {activeTag && (
              <button
                type="button"
                onClick={() => onTagClick("")}
                className="text-xs text-brand-400 hover:underline cursor-pointer"
              >
                {tSearch.resetShort}
              </button>
            )}
          </div>
          <div className="flex flex-wrap gap-2">
            {allTags.map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => onTagClick(tag)}
                className={`text-xs px-3 py-1.5 rounded-full border transition-all cursor-pointer ${
                  activeTag === tag
                    ? "bg-brand-500 text-white border-brand-400 shadow-md shadow-brand-500/20"
                    : "bg-slate-950/70 text-slate-300 border-slate-700/60 hover:border-brand-500 hover:text-white hover:bg-slate-800"
                }`}
              >
                #{tag}
              </button>
            ))}
          </div>
        </div>
      </aside>
    </div>
  );
};
