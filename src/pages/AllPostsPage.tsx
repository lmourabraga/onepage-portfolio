import React, { useState, useMemo } from "react";
import { Breadcrumb, DynamicIcon } from "@/components/common";
import {
  CompactTagList,
  PostsSidebar,
  PostThumbnail,
} from "@/components/posts";
import { getLocalizedPostsByCategory, getPostCategoryMeta } from "@/data";
import { translations } from "@/data/translations";
import type { IAllPostsPageProps, IPostItem } from "@/interfaces";

const POSTS_PER_PAGE = 5;

export const AllPostsPage: React.FC<IAllPostsPageProps> = ({
  lang,
  category = "articles",
  onBackToHome,
  onSelectPost,
  onSearch,
  onTagClick,
}) => {
  const tCommon = translations[lang].common || translations.en.common;
  const tCategory = translations[lang][category] || translations.en[category];
  const { postBaseHash, archiveIcon, fallbackIcon, dateIcon, readIcon } =
    getPostCategoryMeta(category);

  const [prevCategory, setPrevCategory] = useState(category);
  const [currentPage, setCurrentPage] = useState<number>(1);

  if (prevCategory !== category) {
    setPrevCategory(category);
    setCurrentPage(1);
  }

  const itemsList: IPostItem[] = useMemo(
    () => getLocalizedPostsByCategory(category, lang),
    [category, lang],
  );

  const totalPages = Math.ceil(itemsList.length / POSTS_PER_PAGE) || 1;
  const startIndex = (currentPage - 1) * POSTS_PER_PAGE;
  const displayedItems = itemsList.slice(
    startIndex,
    startIndex + POSTS_PER_PAGE,
  );

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <div className="py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex justify-end">
          <Breadcrumb
            items={[
              { label: tCommon.home, onClick: onBackToHome },
              { label: tCategory.breadcrumbLabel, isCurrent: true },
            ]}
          />
        </div>

        <div className="text-left max-w-4xl mb-12 sm:mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-400 text-xs font-medium mb-4">
            <DynamicIcon name={archiveIcon} className="w-3.5 h-3.5" />
            <span>{tCommon.archive}</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            {tCategory.title}
          </h1>
          <p className="text-slate-400 text-base sm:text-lg leading-relaxed">
            {tCategory.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 lg:gap-10 items-stretch">
          <div className="lg:col-span-3 space-y-8">
            <div className="space-y-6">
              {displayedItems.map((post) => (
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

            {totalPages > 1 && (
              <div className="pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4">
                <p className="text-xs text-slate-400">
                  {tCategory.showing}{" "}
                  <span className="font-semibold text-white">
                    {startIndex + 1}
                  </span>{" "}
                  {tCategory.to}{" "}
                  <span className="font-semibold text-white">
                    {Math.min(startIndex + POSTS_PER_PAGE, itemsList.length)}
                  </span>{" "}
                  {tCategory.of}{" "}
                  <span className="font-semibold text-white">
                    {itemsList.length}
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
            />
          </div>
        </div>
      </div>
    </div>
  );
};
