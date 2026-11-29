import React from "react";
import { DynamicIcon } from "@/components/common/DynamicIcon";
import { generalData, footerData, resolveLocalizedText } from "@/data";
import { translations } from "@/data/translations";
import type { IFooterProps } from "@/interfaces";

const CURRENT_YEAR = new Date().getFullYear();
const isExternalHref = (url: string): boolean => /^https?:\/\//i.test(url);

export const Footer: React.FC<IFooterProps> = ({ lang, onNavigateHome }) => {
  const t = translations[lang].footer;
  const brandHref = resolveLocalizedText(footerData.brand?.href, lang) || "#";
  const brandName =
    resolveLocalizedText(footerData.brand?.name, lang) ||
    resolveLocalizedText(generalData.name, lang);
  const brandIcon = footerData.brand?.icon || "Code2";
  const cloneLink = footerData.cloneLink;

  const handleHomeClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (isExternalHref(brandHref)) return;
    e.preventDefault();
    if (onNavigateHome) {
      onNavigateHome();
    } else {
      window.history.pushState(
        "",
        document.title,
        window.location.pathname + window.location.search,
      );
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const cloneUrl = resolveLocalizedText(cloneLink?.url, lang);
  const cloneLabel = resolveLocalizedText(cloneLink?.label, lang);
  const showCloneLink =
    cloneLink?.enabled !== false && Boolean(cloneUrl) && Boolean(cloneLabel);

  return (
    <footer className="bg-slate-950/80 backdrop-blur-md border-t border-slate-800 py-6 text-slate-400 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm">
        <div className="flex items-center gap-2 text-white font-bold">
          <a
            href={brandHref}
            onClick={handleHomeClick}
            target={isExternalHref(brandHref) ? "_blank" : undefined}
            rel={isExternalHref(brandHref) ? "noopener noreferrer" : undefined}
            className="inline-flex items-center gap-2 text-white hover:text-brand-400 transition-colors cursor-pointer"
          >
            <DynamicIcon name={brandIcon} className="w-4 h-4 text-brand-500" />
            <span>{brandName}</span>
          </a>
          <span className="text-xs text-slate-400 font-normal">
            © {CURRENT_YEAR} {t.rights}
          </span>
        </div>

        {showCloneLink && (
          <div className="flex items-center gap-2 text-slate-300">
            {cloneLink.icon && (
              <DynamicIcon
                name={cloneLink.icon}
                className="w-4 h-4 text-brand-400"
              />
            )}
            <a
              href={cloneUrl}
              target={isExternalHref(cloneUrl) ? "_blank" : undefined}
              rel={isExternalHref(cloneUrl) ? "noopener noreferrer" : undefined}
              className="hover:text-brand-400 transition-colors inline-flex items-center gap-1 font-medium"
            >
              <span>{cloneLabel}</span>
              {cloneLink.externalIcon && (
                <DynamicIcon
                  name={cloneLink.externalIcon}
                  className="w-3.5 h-3.5"
                />
              )}
            </a>
          </div>
        )}
      </div>
    </footer>
  );
};
