import React, { useState, useRef, useLayoutEffect, useMemo } from "react";
import { DynamicIcon } from "@/components/common/DynamicIcon";
import { PostCard } from "@/components/posts/PostCard";
import { getLocalizedPostsByCategory, getPostCategoryMeta } from "@/data";
import { translations } from "@/data/translations";
import type { IPostItem, IPostsSectionProps } from "@/interfaces";

const CAROUSEL_ITEMS_PER_PAGE = 3;
const MAX_CAROUSEL_ITEMS = 9;

const GRID_COLS_CLASSES: Record<number, string> = {
  1: "grid-cols-1",
  2: "grid-cols-1 sm:grid-cols-2",
  3: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
  4: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4",
  5: "grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5",
  6: "grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6",
};

export const PostsSection: React.FC<IPostsSectionProps> = ({
  lang,
  category,
  listingType,
  onSelectPost,
  onTagClick,
  onViewAll,
}) => {
  const t = translations[lang][category] || translations.en[category];
  const {
    data,
    archiveHash,
    fallbackIcon,
    dateIcon,
    readIcon,
    loadMoreIcon,
    viewAllIcon,
  } = getPostCategoryMeta(category);

  const localizedPosts = useMemo(
    () => getLocalizedPostsByCategory(category, lang),
    [category, lang],
  );

  // "load-more" state & animated height expansion
  const cardsPerRow = Math.max(1, data.cardsPerRow || 4);
  const initialRows = Math.max(1, data.initialRows || 2);
  const rowsPerLoad = Math.max(1, data.rowsPerLoad || 1);

  const [visibleRows, setVisibleRows] = useState<number>(initialRows);
  const [prevVisibleCount, setPrevVisibleCount] = useState<number>(0);

  const outerWrapperRef = useRef<HTMLDivElement>(null);
  const innerGridRef = useRef<HTMLDivElement>(null);
  const prevHeightRef = useRef<number | null>(null);

  // "carousel" state
  const [currentIndex, setCurrentIndex] = useState<number>(0);

  useLayoutEffect(() => {
    if (listingType !== "load-more") return;
    const outer = outerWrapperRef.current;
    const inner = innerGridRef.current;
    const fromHeight = prevHeightRef.current;

    if (!outer || !inner || fromHeight === null) return;
    prevHeightRef.current = null;

    const toHeight = inner.scrollHeight;
    if (toHeight <= fromHeight) return;

    outer.style.height = `${fromHeight}px`;
    outer.style.overflow = "hidden";
    void outer.offsetHeight;

    outer.style.transition = "height 550ms cubic-bezier(0.22, 1, 0.36, 1)";
    outer.style.height = `${toHeight}px`;

    const cleanup = () => {
      outer.style.height = "";
      outer.style.overflow = "";
      outer.style.transition = "";
    };

    const timer = window.setTimeout(cleanup, 580);
    return () => {
      window.clearTimeout(timer);
    };
  }, [listingType, visibleRows]);

  if (listingType === "load-more") {
    const totalItems = localizedPosts.length;
    const visibleCount = visibleRows * cardsPerRow;
    const displayedPosts = localizedPosts.slice(0, visibleCount);
    const hasMore = visibleCount < totalItems;
    const gridColsClass =
      GRID_COLS_CLASSES[cardsPerRow] || GRID_COLS_CLASSES[4];
    const cardVariant = cardsPerRow >= 4 ? "compact" : "featured";

    const handleLoadMore = () => {
      if (outerWrapperRef.current) {
        prevHeightRef.current = outerWrapperRef.current.offsetHeight;
      }
      setPrevVisibleCount(visibleCount);
      setVisibleRows((prev) => prev + rowsPerLoad);
    };

    return (
      <>
        <div ref={outerWrapperRef} className="will-change-[height]">
          <div
            ref={innerGridRef}
            className={`grid ${gridColsClass} gap-5 sm:gap-6`}
          >
            {displayedPosts.map((post, index) => {
              const isNewlyAdded =
                prevVisibleCount > 0 && index >= prevVisibleCount;
              const staggerDelayMs = isNewlyAdded
                ? Math.max(0, index - prevVisibleCount) * 75
                : 0;

              return (
                <PostCard
                  key={post.id}
                  post={post}
                  category={category}
                  variant={cardVariant}
                  dateIcon={dateIcon}
                  readIcon={readIcon}
                  readLabel={t.read}
                  defaultBadge={t.badge}
                  fallbackIcon={fallbackIcon}
                  animateIn={isNewlyAdded}
                  animationDelayMs={staggerDelayMs}
                  onSelectPost={onSelectPost}
                  onTagClick={onTagClick}
                />
              );
            })}
          </div>
        </div>

        <div
          className={`grid transition-all duration-500 ease-out ${
            hasMore
              ? "grid-rows-[1fr] opacity-100 mt-12"
              : "grid-rows-[0fr] opacity-0 mt-0 pointer-events-none"
          }`}
        >
          <div className="overflow-hidden text-center">
            <button
              type="button"
              onClick={handleLoadMore}
              disabled={!hasMore}
              className="inline-flex items-center justify-center gap-2 py-3 px-6 rounded-xl bg-slate-800 border border-slate-700 text-slate-200 hover:text-white hover:bg-slate-700 transition-colors cursor-pointer shadow-lg font-medium group"
            >
              <span>{t.loadMore}</span>
              <DynamicIcon
                name={loadMoreIcon}
                className="w-4 h-4 text-brand-400 group-hover:translate-y-0.5 transition-transform"
              />
            </button>
          </div>
        </div>
      </>
    );
  }

  // "carousel" listing mode
  const carouselPosts = localizedPosts.slice(0, MAX_CAROUSEL_ITEMS);
  const totalPages = Math.max(
    1,
    Math.ceil(carouselPosts.length / CAROUSEL_ITEMS_PER_PAGE),
  );
  const safeIndex = currentIndex % totalPages;

  const pages: IPostItem[][] = [];
  for (let i = 0; i < carouselPosts.length; i += CAROUSEL_ITEMS_PER_PAGE) {
    pages.push(carouselPosts.slice(i, i + CAROUSEL_ITEMS_PER_PAGE));
  }

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % totalPages);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + totalPages) % totalPages);
  };

  const handleViewAllClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    if (onViewAll) {
      onViewAll();
    } else {
      window.location.hash = archiveHash;
    }
  };

  return (
    <>
      <div className="relative px-0 sm:px-12">
        {carouselPosts.length > CAROUSEL_ITEMS_PER_PAGE && (
          <>
            <button
              type="button"
              onClick={prevSlide}
              aria-label={t.paginationPrev}
              className="hidden sm:flex absolute -left-2 lg:-left-6 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-slate-800 border border-slate-700 items-center justify-center text-slate-200 hover:text-white hover:bg-slate-700 transition-colors shadow-lg cursor-pointer"
            >
              <DynamicIcon name="ChevronLeft" className="w-6 h-6" />
            </button>
            <button
              type="button"
              onClick={nextSlide}
              aria-label={t.paginationNext}
              className="hidden sm:flex absolute -right-2 lg:-right-6 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-slate-800 border border-slate-700 items-center justify-center text-slate-200 hover:text-white hover:bg-slate-700 transition-colors shadow-lg cursor-pointer"
            >
              <DynamicIcon name="ChevronRight" className="w-6 h-6" />
            </button>
          </>
        )}

        <div className="overflow-hidden">
          <div
            className="flex transition-transform duration-500 ease-in-out"
            style={{ transform: `translateX(-${safeIndex * 100}%)` }}
          >
            {pages.map((page, pageIdx) => (
              <div
                key={pageIdx}
                className="grid grid-cols-1 md:grid-cols-3 gap-8 min-w-full px-1"
              >
                {page.map((post) => (
                  <PostCard
                    key={post.id}
                    post={post}
                    category={category}
                    variant="featured"
                    dateIcon={dateIcon}
                    readIcon={readIcon}
                    readLabel={t.read}
                    defaultBadge={t.badge}
                    fallbackIcon={fallbackIcon}
                    onSelectPost={onSelectPost}
                    onTagClick={onTagClick}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>

        {carouselPosts.length > CAROUSEL_ITEMS_PER_PAGE && (
          <div className="flex sm:hidden items-center justify-center gap-4 mt-6">
            <button
              type="button"
              onClick={prevSlide}
              aria-label={t.paginationPrev}
              className="w-10 h-10 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-200 hover:text-white hover:bg-slate-700 transition-colors cursor-pointer"
            >
              <DynamicIcon name="ChevronLeft" className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={nextSlide}
              aria-label={t.paginationNext}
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
                onClick={() => setCurrentIndex(index)}
                aria-label={`Go to slide ${index + 1}`}
                className={`h-2.5 rounded-full transition-all cursor-pointer ${
                  safeIndex === index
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
          href={archiveHash}
          onClick={handleViewAllClick}
          className="inline-flex items-center justify-center gap-2 py-3 px-6 rounded-xl bg-slate-800 border border-slate-700 text-slate-200 hover:text-white hover:bg-slate-700 transition-colors cursor-pointer shadow-lg font-medium group"
        >
          <span>{t.viewAll}</span>
          <DynamicIcon
            name={viewAllIcon}
            className="w-4 h-4 text-brand-400 group-hover:translate-x-1 transition-transform"
          />
        </a>
      </div>
    </>
  );
};
