import React, { useState, useMemo } from "react";
import { DynamicIcon } from "@/components/DynamicIcon";
import { articlesData, getLocalizedArticles } from "@/data";
import { translations } from "@/data/translations";
import { ArticleThumbnail } from "@/components/ArticleThumbnail";
import { CompactTagList } from "@/components/CompactTagList";
import type { IArticleItem, IArticlesSectionProps } from "@/interfaces";

const ITEMS_PER_PAGE = 3;
const MAX_CAROUSEL_ITEMS = 9;

export const ArticlesSection: React.FC<IArticlesSectionProps> = ({
  lang,
  onViewAllArticles,
  onSelectPost,
  onTagClick,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const t = translations[lang].articles;

  const dateIcon = articlesData.dateIcon || "Calendar";
  const readIcon = articlesData.readIcon || "ArrowRight";
  const viewAllIcon = articlesData.viewAllIcon || "ArrowRight";

  const carouselArticles = useMemo(
    () => getLocalizedArticles(lang).slice(0, MAX_CAROUSEL_ITEMS),
    [lang],
  );
  const totalPages = Math.ceil(carouselArticles.length / ITEMS_PER_PAGE);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % totalPages);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + totalPages) % totalPages);
  };

  const goToSlide = (pageIndex: number) => {
    setCurrentIndex(pageIndex);
  };

  const pages = useMemo(() => {
    const grouped: IArticleItem[][] = [];
    for (let i = 0; i < carouselArticles.length; i += ITEMS_PER_PAGE) {
      grouped.push(carouselArticles.slice(i, i + ITEMS_PER_PAGE));
    }
    return grouped;
  }, [carouselArticles]);

  const handleArticleClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    article: IArticleItem,
  ) => {
    if (!article.link && onSelectPost) {
      e.preventDefault();
      onSelectPost(article.slug);
    }
  };

  const handleTagSelect = (tag: string) => {
    if (onTagClick) {
      onTagClick(tag);
    } else {
      window.location.hash = `#/search?tag=${encodeURIComponent(tag)}`;
    }
  };

  const handleViewAllClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    if (onViewAllArticles) {
      onViewAllArticles();
    } else {
      window.location.hash = "#all-articles";
    }
  };

  return (
    <section
      id="articles"
      className="py-24 bg-transparent border-t border-slate-800/50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            {t.title}
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">{t.subtitle}</p>
        </div>

        <div className="relative px-0 sm:px-12">
          {carouselArticles.length > ITEMS_PER_PAGE && (
            <>
              <button
                type="button"
                onClick={prevSlide}
                aria-label="Previous articles"
                className="hidden sm:flex absolute -left-2 lg:-left-6 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-slate-800 border border-slate-700 items-center justify-center text-slate-200 hover:text-white hover:bg-slate-700 transition-colors shadow-lg cursor-pointer"
              >
                <DynamicIcon name="ChevronLeft" className="w-6 h-6" />
              </button>
              <button
                type="button"
                onClick={nextSlide}
                aria-label="Next articles"
                className="hidden sm:flex absolute -right-2 lg:-right-6 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-slate-800 border border-slate-700 items-center justify-center text-slate-200 hover:text-white hover:bg-slate-700 transition-colors shadow-lg cursor-pointer"
              >
                <DynamicIcon name="ChevronRight" className="w-6 h-6" />
              </button>
            </>
          )}

          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {pages.map((page, pageIdx) => (
                <div
                  key={pageIdx}
                  className="grid grid-cols-1 md:grid-cols-3 gap-8 min-w-full px-1"
                >
                  {page.map((article) => (
                    <article
                      key={article.id}
                      className="bg-slate-900/70 border border-slate-800 rounded-2xl p-6 sm:p-8 flex flex-col justify-between hover:border-slate-700 transition-all shadow-xl group h-full backdrop-blur-sm"
                    >
                      <div>
                        <a
                          href={article.link || `#/post/${article.slug}`}
                          onClick={(e) => handleArticleClick(e, article)}
                          className="block relative h-44 w-full bg-slate-950 rounded-xl overflow-hidden mb-6 border border-slate-800/80 group-hover:border-slate-700 transition-colors"
                        >
                          <ArticleThumbnail
                            src={article.image}
                            alt={article.title}
                            iconSize="md"
                          />
                        </a>

                        <div className="flex items-center justify-between text-xs text-slate-400 mb-4">
                          <div className="flex items-center gap-1.5">
                            <DynamicIcon
                              name={dateIcon}
                              className="w-3.5 h-3.5 text-brand-500"
                            />
                            <span>{article.date}</span>
                          </div>
                          <span className="px-2.5 py-0.5 rounded-full bg-slate-800/80 text-brand-400 border border-slate-700/60 font-medium text-[11px]">
                            {article.category || t.categoryBadge}
                          </span>
                        </div>

                        <h3 className="text-xl font-bold text-white mb-3 group-hover:text-brand-400 transition-colors line-clamp-2">
                          <a
                            href={article.link || `#/post/${article.slug}`}
                            onClick={(e) => handleArticleClick(e, article)}
                          >
                            {article.title}
                          </a>
                        </h3>
                        <p className="text-slate-300 text-sm mb-6 leading-relaxed line-clamp-3">
                          {article.excerpt}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between gap-3">
                        <CompactTagList
                          tags={article.tags}
                          onTagClick={handleTagSelect}
                          size="md"
                        />
                        <a
                          href={article.link || `#/post/${article.slug}`}
                          onClick={(e) => handleArticleClick(e, article)}
                          className="inline-flex items-center gap-1.5 text-brand-400 hover:text-brand-300 font-medium text-sm group-hover:translate-x-1 transition-transform shrink-0 whitespace-nowrap"
                        >
                          <span>{t.read}</span>
                          <DynamicIcon name={readIcon} className="w-4 h-4" />
                        </a>
                      </div>
                    </article>
                  ))}
                </div>
              ))}
            </div>
          </div>

          {carouselArticles.length > ITEMS_PER_PAGE && (
            <div className="flex sm:hidden items-center justify-center gap-4 mt-6">
              <button
                type="button"
                onClick={prevSlide}
                aria-label="Previous articles"
                className="w-10 h-10 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-200 hover:text-white hover:bg-slate-700 transition-colors cursor-pointer"
              >
                <DynamicIcon name="ChevronLeft" className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={nextSlide}
                aria-label="Next articles"
                className="w-10 h-10 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-200 hover:text-white hover:bg-slate-700 transition-colors cursor-pointer"
              >
                <DynamicIcon name="ChevronRight" className="w-5 h-5" />
              </button>
            </div>
          )}

          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-2.5 mt-12">
              {Array.from({ length: totalPages }, (_, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => goToSlide(index)}
                  aria-label={`Go to slide ${index + 1}`}
                  className={`h-2.5 rounded-full transition-all cursor-pointer ${
                    currentIndex === index
                      ? "w-8 bg-white shadow-md"
                      : "w-2.5 bg-white/30 hover:bg-white/60"
                  }`}
                />
              ))}
            </div>
          )}
        </div>

        <div className="text-center mt-12">
          <a
            href="#all-articles"
            onClick={handleViewAllClick}
            className="inline-flex items-center justify-center gap-2 py-3 px-6 rounded-xl bg-slate-800 border border-slate-700 text-slate-200 hover:text-white hover:bg-slate-700 transition-colors cursor-pointer shadow-lg font-medium group"
          >
            <span>{t.readMore}</span>
            <DynamicIcon
              name={viewAllIcon}
              className="w-4 h-4 text-brand-400 group-hover:translate-x-1 transition-transform"
            />
          </a>
        </div>
      </div>
    </section>
  );
};
