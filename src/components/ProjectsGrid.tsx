import React, { useState, useRef, useLayoutEffect, useMemo } from "react";
import { DynamicIcon } from "@/components/DynamicIcon";
import { ArticleThumbnail } from "@/components/ArticleThumbnail";
import { CompactTagList } from "@/components/CompactTagList";
import { projectsData, getLocalizedProjects } from "@/data";
import { translations } from "@/data/translations";
import type { IProjectItem, IProjectsGridProps } from "@/interfaces";

const isExternalHref = (url: string): boolean => /^https?:\/\//i.test(url);

const GRID_COLS_CLASSES: Record<number, string> = {
  1: "grid-cols-1",
  2: "grid-cols-1 sm:grid-cols-2",
  3: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
  4: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4",
  5: "grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5",
  6: "grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6",
};

export const ProjectsGrid: React.FC<IProjectsGridProps> = ({
  lang,
  onSelectProject,
  onTagClick,
}) => {
  const t = translations[lang].projects;

  const cardsPerRow = Math.max(1, projectsData.cardsPerRow || 4);
  const initialRows = Math.max(1, projectsData.initialRows || 2);
  const rowsPerLoad = Math.max(1, projectsData.rowsPerLoad || 1);

  const dateIcon = projectsData.dateIcon || "Calendar";
  const readIcon = projectsData.readIcon || "ArrowRight";
  const loadMoreIcon = projectsData.loadMoreIcon || "ChevronDown";

  const [visibleRows, setVisibleRows] = useState<number>(initialRows);
  const [prevVisibleCount, setPrevVisibleCount] = useState<number>(0);

  const outerWrapperRef = useRef<HTMLDivElement>(null);
  const innerGridRef = useRef<HTMLDivElement>(null);
  const prevHeightRef = useRef<number | null>(null);

  const localizedProjects = useMemo(
    () => getLocalizedProjects(lang),
    [lang],
  );
  const totalItems = localizedProjects.length;
  const visibleCount = visibleRows * cardsPerRow;
  const displayedProjects = localizedProjects.slice(0, visibleCount);
  const hasMore = visibleCount < totalItems;

  const gridColsClass =
    GRID_COLS_CLASSES[cardsPerRow] || GRID_COLS_CLASSES[4];

  useLayoutEffect(() => {
    const outer = outerWrapperRef.current;
    const inner = innerGridRef.current;
    const fromHeight = prevHeightRef.current;

    if (!outer || !inner || fromHeight === null) return;
    prevHeightRef.current = null;

    const toHeight = inner.scrollHeight;
    if (toHeight <= fromHeight) return;

    outer.style.height = `${fromHeight}px`;
    outer.style.overflow = "hidden";
    // Force reflow so browser registers the starting height before transitioning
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
  }, [visibleRows]);

  const handleLoadMore = () => {
    if (outerWrapperRef.current) {
      prevHeightRef.current = outerWrapperRef.current.offsetHeight;
    }
    setPrevVisibleCount(visibleCount);
    setVisibleRows((prev) => prev + rowsPerLoad);
  };

  const handleProjectClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    project: IProjectItem,
  ) => {
    if (!project.link && onSelectProject) {
      e.preventDefault();
      onSelectProject(project.slug);
    }
  };

  const handleTagSelect = (tag: string) => {
    if (onTagClick) {
      onTagClick(tag);
    } else {
      window.location.hash = `#/search?category=projects&tag=${encodeURIComponent(tag)}`;
    }
  };

  return (
    <section
      id="projects"
      className="py-24 bg-slate-900/20 border-t border-slate-800/50 backdrop-blur-[2px]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            {t.title}
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">{t.subtitle}</p>
        </div>

        <div ref={outerWrapperRef} className="will-change-[height]">
          <div
            ref={innerGridRef}
            className={`grid ${gridColsClass} gap-5 sm:gap-6`}
          >
            {displayedProjects.map((project, index) => {
              const targetHref = project.link || `#/project/${project.slug}`;
              const external = Boolean(
                project.link && isExternalHref(project.link),
              );
              const isNewlyAdded =
                prevVisibleCount > 0 && index >= prevVisibleCount;
              const staggerDelayMs = isNewlyAdded
                ? Math.max(0, index - prevVisibleCount) * 75
                : 0;

              return (
                <article
                  key={project.id}
                  style={
                    isNewlyAdded
                      ? { animationDelay: `${staggerDelayMs}ms` }
                      : undefined
                  }
                  className={`bg-slate-900/70 border border-slate-800 rounded-2xl p-4 sm:p-5 flex flex-col justify-between hover:border-slate-700 transition-all shadow-xl group h-full backdrop-blur-sm ${
                    isNewlyAdded ? "animate-project-card-in" : ""
                  }`}
                >
                  <div>
                    <a
                      href={targetHref}
                      target={external ? "_blank" : undefined}
                      rel={external ? "noopener noreferrer" : undefined}
                      onClick={(e) => handleProjectClick(e, project)}
                      className="block relative h-36 w-full bg-slate-950 rounded-xl overflow-hidden mb-4 border border-slate-800/80 group-hover:border-slate-700 transition-colors"
                    >
                      <ArticleThumbnail
                        src={project.image}
                        alt={project.title}
                        iconSize="sm"
                        fallbackIcon="FolderGit2"
                      />
                    </a>

                    <div className="flex items-center justify-between gap-2 text-[11px] text-slate-400 mb-3">
                      <div className="flex items-center gap-1.5 min-w-0">
                        <DynamicIcon
                          name={dateIcon}
                          className="w-3.5 h-3.5 text-brand-500 shrink-0"
                        />
                        <span className="truncate">{project.date}</span>
                      </div>
                      <span className="px-2.5 py-0.5 rounded-full bg-slate-800/80 text-brand-400 border border-slate-700/60 font-medium text-[10px] shrink-0">
                        {project.category || t.badge}
                      </span>
                    </div>

                    <h3 className="text-base sm:text-lg font-bold text-white mb-2 group-hover:text-brand-400 transition-colors line-clamp-2 leading-snug">
                      <a
                        href={targetHref}
                        target={external ? "_blank" : undefined}
                        rel={external ? "noopener noreferrer" : undefined}
                        onClick={(e) => handleProjectClick(e, project)}
                      >
                        {project.title}
                      </a>
                    </h3>

                    <p className="text-slate-300 text-xs sm:text-[13px] mb-4 leading-relaxed line-clamp-3">
                      {project.excerpt || project.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between gap-2.5">
                    <CompactTagList
                      tags={project.tags}
                      onTagClick={handleTagSelect}
                      size="sm"
                    />
                    <a
                      href={targetHref}
                      target={external ? "_blank" : undefined}
                      rel={external ? "noopener noreferrer" : undefined}
                      onClick={(e) => handleProjectClick(e, project)}
                      className="inline-flex items-center gap-1 text-brand-400 hover:text-brand-300 font-medium text-xs sm:text-sm group-hover:translate-x-1 transition-transform shrink-0 whitespace-nowrap"
                    >
                      <span>{t.read}</span>
                      <DynamicIcon name={readIcon} className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </article>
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
      </div>
    </section>
  );
};
