import React, { useState, useRef, useLayoutEffect } from "react";
import { getCompactTags } from "@/utils/tags";
import type { ICompactTagListProps } from "@/interfaces";

const SIZE_CONFIG = {
  sm: {
    gapClass: "gap-1",
    gapPx: 4,
    pillBase: "text-[10px] sm:text-[11px] px-2 py-0.5 rounded-full border",
    fallbackMaxChars: 14,
  },
  md: {
    gapClass: "gap-1.5",
    gapPx: 6,
    pillBase: "text-[11px] px-2.5 py-0.5 rounded-full border",
    fallbackMaxChars: 18,
  },
  lg: {
    gapClass: "gap-1.5",
    gapPx: 6,
    pillBase: "text-xs px-2.5 py-1 rounded-full border",
    fallbackMaxChars: 24,
  },
} as const;

export const CompactTagList: React.FC<ICompactTagListProps> = ({
  tags = [],
  activeTag = "",
  onTagClick,
  size = "md",
}) => {
  const cfg = SIZE_CONFIG[size] || SIZE_CONFIG.md;
  const tagsKey = tags.join("|");

  const [prevTagsKey, setPrevTagsKey] = useState(tagsKey);
  const [visibleCount, setVisibleCount] = useState<number>(() => {
    const initial = getCompactTags(tags, cfg.fallbackMaxChars, 3);
    return initial.visibleTags.length;
  });

  if (prevTagsKey !== tagsKey) {
    setPrevTagsKey(tagsKey);
    const initial = getCompactTags(tags, cfg.fallbackMaxChars, 3);
    setVisibleCount(initial.visibleTags.length);
  }

  const containerRef = useRef<HTMLDivElement>(null);
  const measureRowRef = useRef<HTMLDivElement>(null);
  const plusMeasureRef = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const container = containerRef.current;
    const measureRow = measureRowRef.current;
    if (!container || !measureRow || tags.length === 0) return;

    const recalculate = () => {
      const availWidth = container.clientWidth;
      if (availWidth <= 0) return;

      const pillEls =
        measureRow.querySelectorAll<HTMLElement>("[data-tag-pill]");
      if (pillEls.length === 0) return;

      const pillWidths = Array.from(pillEls).map((el) =>
        Math.ceil(el.getBoundingClientRect().width),
      );
      const plusWidth = plusMeasureRef.current
        ? Math.ceil(plusMeasureRef.current.getBoundingClientRect().width)
        : 20;

      const totalAllWidth =
        pillWidths.reduce((acc, w) => acc + w, 0) +
        Math.max(0, pillWidths.length - 1) * cfg.gapPx;

      let nextCount = 1;
      if (totalAllWidth <= availWidth) {
        nextCount = pillWidths.length;
      } else {
        for (let k = pillWidths.length - 1; k >= 1; k--) {
          const tagsWidth =
            pillWidths.slice(0, k).reduce((acc, w) => acc + w, 0) +
            (k - 1) * cfg.gapPx;
          if (tagsWidth + cfg.gapPx + plusWidth <= availWidth) {
            nextCount = k;
            break;
          }
        }
      }

      setVisibleCount((prev) => (prev === nextCount ? prev : nextCount));
    };

    recalculate();

    const resizeObserver =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(() => recalculate())
        : null;

    resizeObserver?.observe(container);
    return () => {
      resizeObserver?.disconnect();
    };
  }, [tags, tagsKey, cfg.gapPx]);

  if (!tags || tags.length === 0) {
    return <div className="flex-1 min-w-0" />;
  }

  const clampedCount = Math.min(Math.max(1, visibleCount), tags.length);
  const visibleTags = tags.slice(0, clampedCount);
  const remaining = Math.max(0, tags.length - visibleTags.length);
  const isSingleTag = visibleTags.length === 1;

  return (
    <div
      ref={containerRef}
      className={`relative flex items-center ${cfg.gapClass} flex-1 min-w-0 overflow-hidden flex-nowrap`}
    >
      <div
        ref={measureRowRef}
        aria-hidden="true"
        className={`invisible pointer-events-none absolute left-0 top-0 flex items-center ${cfg.gapClass} whitespace-nowrap`}
      >
        {tags.map((tag) => (
          <span key={`measure-${tag}`} data-tag-pill className={cfg.pillBase}>
            #{tag}
          </span>
        ))}
        <span
          ref={plusMeasureRef}
          className="text-[10px] font-mono shrink-0 select-none"
        >
          +{tags.length}
        </span>
      </div>

      {visibleTags.map((tag) => {
        const isActive =
          Boolean(activeTag) && activeTag.toLowerCase() === tag.toLowerCase();
        const colorClasses = isActive
          ? "bg-brand-500 text-white border-brand-400"
          : "bg-slate-800 text-slate-300 border-slate-700/60 hover:border-brand-500 hover:text-white";
        const shrinkClasses = isSingleTag
          ? "min-w-0 truncate"
          : "shrink-0 whitespace-nowrap";

        if (onTagClick) {
          return (
            <button
              key={tag}
              type="button"
              onClick={() => onTagClick(tag)}
              title={`#${tag}`}
              className={`${cfg.pillBase} ${colorClasses} ${shrinkClasses} transition-colors cursor-pointer`}
            >
              #{tag}
            </button>
          );
        }

        return (
          <span
            key={tag}
            title={`#${tag}`}
            className={`${cfg.pillBase} ${colorClasses} ${shrinkClasses}`}
          >
            #{tag}
          </span>
        );
      })}

      {remaining > 0 && (
        <span className="text-[10px] text-slate-500 font-mono shrink-0 select-none">
          +{remaining}
        </span>
      )}
    </div>
  );
};
