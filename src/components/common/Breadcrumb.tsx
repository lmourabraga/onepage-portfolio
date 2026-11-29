import React from "react";
import { DynamicIcon } from "@/components/common/DynamicIcon";
import type { IBreadcrumbProps } from "@/interfaces";

export const Breadcrumb: React.FC<IBreadcrumbProps> = ({
  items,
  className = "",
}) => (
  <nav
    aria-label="Breadcrumb"
    className={`flex items-center flex-wrap gap-1.5 text-xs text-slate-400 ${className}`}
  >
    {items.map((item, index) => {
      const isLast = index === items.length - 1;
      const isCurrent = item.isCurrent ?? isLast;

      return (
        <React.Fragment key={`${item.label}-${index}`}>
          {index > 0 && (
            <DynamicIcon
              name="ChevronRight"
              className="w-3 h-3 text-slate-600 shrink-0 select-none"
              aria-hidden
            />
          )}

          {isCurrent ? (
            <span
              className="text-slate-200 font-medium truncate max-w-[200px] sm:max-w-xs md:max-w-md"
              aria-current="page"
            >
              {item.label}
            </span>
          ) : item.onClick ? (
            <button
              type="button"
              onClick={item.onClick}
              className="hover:text-brand-400 transition-colors cursor-pointer text-slate-400"
            >
              {item.label}
            </button>
          ) : item.href ? (
            <a
              href={item.href}
              className="hover:text-brand-400 transition-colors text-slate-400"
            >
              {item.label}
            </a>
          ) : (
            <span className="text-slate-400">{item.label}</span>
          )}
        </React.Fragment>
      );
    })}
  </nav>
);
