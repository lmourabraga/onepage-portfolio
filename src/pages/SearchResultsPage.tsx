import React, { useState, useMemo, useEffect } from "react";
import { Breadcrumb, DynamicIcon } from "@/components/common";
import {
  CompactTagList,
  PostsSidebar,
  PostThumbnail,
} from "@/components/posts";
import { getLocalizedPostsByCategory, getPostCategoryMeta } from "@/data";
import { translations } from "@/data/translations";
import type { IPostItem, ISearchResultsPageProps } from "@/interfaces";

const POSTS_PER_PAGE = 5;

export const SearchResultsPage: React.FC<ISearchResultsPageProps> = ({
  lang,
  category = "articles",
  query = "",
  tag = "",
  onBackToHome,
  onBackToPosts,
  onSelectPost,
  onSearch,
  onTagClick,
}) => {
  const tCommon = translations[lang].common || translations.en.common;
  const tSearch = translations[lang].search || translations.en.search;
  const tCategory = translations[lang][category] || translations.en[category];
  const { postBaseHash, archiveIcon, fallbackIcon, dateIcon, readIcon } =
    getPostCategoryMeta(category);

  const filterKey = `${category}|${query}|${tag}`;
  const [prevFilterKey, setPrevFilterKey] = useState(filterKey);
  const [currentPage, setCurrentPage] = useState<number>(1);

  if (prevFilterKey !== filterKey) {
    setPrevFilterKey(filterKey);
    setCurrentPage(1);
  }

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [category, query, tag]);

  const sourceList: IPostItem[] = useMemo(
    () => getLocalizedPostsByCategory(category, lang),
    [category, lang],
  );

  const filteredPosts = useMemo(() => {
    const q = query.trim().toLowerCase();
    const tg = tag.trim().toLowerCase();

    return sourceList.filter((post) => {
      const matchesQuery = q
        ? Boolean(
            post.title.toLowerCase().includes(q) ||
              post.excerpt.toLowerCase().includes(q) ||
              post.content?.toLowerCase().includes(q) ||
              post.tags?.some((t) => t.toLowerCase().includes(q)),
          )
        : true;

      const matchesTag = tg
        ? Boolean(post.tags?.some((t) => t.toLowerCase() === tg))
        : true;

      return matchesQuery && matchesTag;
    });
  }, [sourceList, query, tag]);

  const totalPages = Math.ceil(filteredPosts.length / POSTS_PER_PAGE) || 1;
  const startIndex = (currentPage - 1) * POSTS_PER_PAGE;
  const displayedPosts = filteredPosts.slice(
    startIndex,
    startIndex + POSTS_PER_PAGE,
  );

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const hasFilter = Boolean(query || tag);
  const foundCountText =
    filteredPosts.length === 1 ? tCategory.itemSingle : tCategory.itemsFound;

  return (
    <div className="py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex justify-end">
          <Breadcrumb
            items={[
              { label: tCommon.home, onClick: onBackToHome },
              { label: tCategory.breadcrumbLabel, onClick: onBackToPosts },
              {
                label: tag ? `${tSearch.tagTitle}: #${tag}` : tSearch.title,
                isCurrent: true,
              },
            ]}
          />
        </div>

        <div className="text-left max-w-4xl mb-12 sm:mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-400 text-xs font-medium mb-4">
            <DynamicIcon
              name={tag ? "Tag" : "Search"}
              className="w-3.5 h-3.5"
            />
            <span>{tag ? tSearch.tagTitle : tSearch.title}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            {tag ? (
              <span>
                {tSearch.tagTitle}{" "}
                <span className="text-brand-400">#{tag}</span>
              </span>
            ) : query ? (
              <span>
                {tSearch.resultsFor}{" "}
                <span className="text-brand-400">&ldquo;{query}&rdquo;</span>
              </span>
            ) : (
              tSearch.title
            )}
          </h1>

          <p className="text-slate-400 text-base sm:text-lg leading-relaxed">
            {filteredPosts.length} {foundCountText}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 lg:gap-10 items-stretch">
          <div className="lg:col-span-3 space-y-8">
            {hasFilter && (
              <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-4 flex flex-wrap items-center justify-between gap-3 text-sm">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-slate-400">
                    {tSearch.activeCriteria}
                  </span>
                  {query && (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-500/10 border border-brand-500/30 text-brand-300 text-xs">
                      {tSearch.searchFilterLabel} &ldquo;{query}&rdquo;
                      <button
                        type="button"
                        onClick={() => onSearch("")}
                        className="hover:text-white ml-0.5 cursor-pointer"
                        aria-label="Remove search filter"
                      >
                        <DynamicIcon name="X" className="w-3 h-3" />
                      </button>
                    </span>
                  )}
                  {tag && (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-500/10 border border-brand-500/30 text-brand-300 text-xs">
                      {tSearch.tagFilterLabel} #{tag}
                      <button
                        type="button"
                        onClick={() => onTagClick("")}
                        className="hover:text-white ml-0.5 cursor-pointer"
                        aria-label="Remove tag filter"
                      >
                        <DynamicIcon name="X" className="w-3 h-3" />
                      </button>
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  onClick={onBackToPosts}
                  className="inline-flex items-center justify-center py-1.5 px-3 rounded-xl bg-slate-800 border border-slate-700 text-slate-200 hover:text-white hover:bg-slate-700 transition-colors cursor-pointer text-xs font-medium"
                >
                  {tCategory.clearFilter}
                </button>
              </div>
            )}

            {displayedPosts.length > 0 ? (
              <div className="space-y-6">
                {displayedPosts.map((post) => (
                  <article
                    key={post.id}
                    className="bg-slate-900/80 border border-slate-800 rounded-2xl overflow-hidden hover:border-slate-700 transition-all shadow-xl backdrop-blur-sm group flex flex-col sm:flex-row items-stretch"
                  >
                    <a
                      href={`${postBaseHash}${post.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onSelectPost(post.slug);
                      }}
                      className="w-full sm:w-60 md:w-72 shrink-0 relative bg-slate-950 overflow-hidden flex items-center justify-center min-h-[220px] sm:min-h-full cursor-pointer"
                    >
                      <PostThumbnail
                        src={post.image}
                        alt={post.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        containerClassName="w-full h-full relative overflow-hidden flex items-center justify-center bg-slate-950 min-h-[220px] sm:min-h-full"
                        iconSize="lg"
                        fallbackIcon={fallbackIcon}
                      />
                    </a>

                    <div className="p-6 sm:p-7 flex flex-col justify-between flex-1 gap-4">
                      <div>
                        <h2 className="text-xl sm:text-2xl font-bold text-white group-hover:text-brand-400 transition-colors leading-snug mb-2.5">
                          <a
                            href={`${postBaseHash}${post.slug}`}
                            onClick={(e) => {
                              e.preventDefault();
                              onSelectPost(post.slug);
                            }}
                            className="cursor-pointer"
                          >
                            {post.title}
                          </a>
                        </h2>

                        <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-slate-400 mb-4">
                          <div className="flex items-center gap-1.5">
                            <DynamicIcon
                              name={dateIcon}
                              className="w-3.5 h-3.5 text-brand-500 shrink-0"
                            />
                            <span>{post.date}</span>
                          </div>

                          {post.readTime && (
                            <>
                              <span className="text-slate-600 select-none">
                                •
                              </span>
                              <span>{post.readTime}</span>
                            </>
                          )}

                          {post.author && (
                            <>
                              <span className="text-slate-600 select-none">
                                •
                              </span>
                              <div className="flex items-center gap-1 text-slate-300">
                                <DynamicIcon
                                  name="User"
                                  className="w-3.5 h-3.5 text-brand-400 shrink-0"
                                />
                                <span>{post.author}</span>
                              </div>
                            </>
                          )}
                        </div>

                        <p className="text-slate-300 text-sm leading-relaxed">
                          {post.excerpt}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between gap-3 mt-auto">
                        <CompactTagList
                          tags={post.tags}
                          activeTag={tag}
                          onTagClick={onTagClick}
                          size="lg"
                        />

                        <a
                          href={`${postBaseHash}${post.slug}`}
                          onClick={(e) => {
                            e.preventDefault();
                            onSelectPost(post.slug);
                          }}
                          className="inline-flex items-center gap-1.5 text-brand-400 hover:text-brand-300 font-medium text-sm group-hover:translate-x-1 transition-transform shrink-0 cursor-pointer"
                        >
                          <span>{tCategory.read}</span>
                          <DynamicIcon name={readIcon} className="w-4 h-4" />
                        </a>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-12 text-center max-w-2xl mx-auto space-y-4">
                <div className="w-16 h-16 rounded-2xl bg-slate-800/80 border border-slate-700/60 flex items-center justify-center mx-auto text-slate-400">
                  <DynamicIcon
                    name="SearchX"
                    className="w-8 h-8 text-brand-400"
                  />
                </div>
                <h3 className="text-xl font-bold text-white">
                  {tSearch.noResults}
                </h3>
                <p className="text-sm text-slate-400 max-w-md mx-auto leading-relaxed">
                  {tCategory.noResultsSuggestion}
                </p>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={onBackToPosts}
                    className="inline-flex items-center justify-center gap-2 py-3 px-6 rounded-xl bg-slate-800 border border-slate-700 text-slate-200 hover:text-white hover:bg-slate-700 transition-colors cursor-pointer shadow-lg font-medium"
                  >
                    <DynamicIcon
                      name={archiveIcon}
                      className="w-4 h-4 text-brand-400"
                    />
                    <span>{tCategory.viewAll}</span>
                  </button>
                </div>
              </div>
            )}

            {totalPages > 1 && (
              <div className="pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4">
                <p className="text-xs text-slate-400">
                  {tCategory.showing}{" "}
                  <span className="font-semibold text-white">
                    {startIndex + 1}
                  </span>{" "}
                  {tCategory.to}{" "}
                  <span className="font-semibold text-white">
                    {Math.min(
                      startIndex + POSTS_PER_PAGE,
                      filteredPosts.length,
                    )}
                  </span>{" "}
                  {tCategory.of}{" "}
                  <span className="font-semibold text-white">
                    {filteredPosts.length}
                  </span>{" "}
                  {tCategory.items}
                </p>

                <nav
                  aria-label="Pagination"
                  className="flex items-center gap-2"
                >
                  <button
                    type="button"
                    onClick={() => handlePageChange(currentPage - 1)}
                    disabled={currentPage === 1}
                    className={`inline-flex items-center gap-1 px-3.5 py-2 rounded-xl border text-sm font-medium transition-colors ${
                      currentPage === 1
                        ? "bg-slate-950 text-slate-600 border-slate-800 cursor-not-allowed"
                        : "bg-slate-800 text-slate-200 border-slate-700 hover:bg-slate-700 hover:text-white cursor-pointer shadow-lg"
                    }`}
                  >
                    <DynamicIcon name="ChevronLeft" className="w-4 h-4" />
                    <span className="hidden sm:inline">
                      {tCategory.paginationPrev}
                    </span>
                  </button>

                  <div className="flex items-center gap-1.5">
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                      (page) => (
                        <button
                          key={page}
                          type="button"
                          onClick={() => handlePageChange(page)}
                          aria-current={
                            currentPage === page ? "page" : undefined
                          }
                          className={`w-10 h-10 rounded-xl text-sm font-bold transition-colors cursor-pointer ${
                            currentPage === page
                              ? "bg-slate-700 text-white shadow-lg border border-brand-500"
                              : "bg-slate-800 text-slate-200 border border-slate-700 hover:bg-slate-700 hover:text-white shadow-lg"
                          }`}
                        >
                          {page}
                        </button>
                      ),
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => handlePageChange(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    className={`inline-flex items-center gap-1 px-3.5 py-2 rounded-xl border text-sm font-medium transition-colors ${
                      currentPage === totalPages
                        ? "bg-slate-950 text-slate-600 border-slate-800 cursor-not-allowed"
                        : "bg-slate-800 text-slate-200 border-slate-700 hover:bg-slate-700 hover:text-white cursor-pointer shadow-lg"
                    }`}
                  >
                    <span className="hidden sm:inline">
                      {tCategory.paginationNext}
                    </span>
                    <DynamicIcon name="ChevronRight" className="w-4 h-4" />
                  </button>
                </nav>
              </div>
            )}
          </div>

          <div className="lg:col-span-1">
            <PostsSidebar
              lang={lang}
              category={category}
              onSearch={onSearch}
              onTagClick={onTagClick}
              onPostClick={onSelectPost}
              activeTag={tag}
              activeQuery={query}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
