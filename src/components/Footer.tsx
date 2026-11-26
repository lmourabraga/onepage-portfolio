import React from "react";
import { DynamicIcon } from "@/components/DynamicIcon";
import { profileData, resolveLocalizedText } from "@/data/profile";
import { translations } from "@/data/translations";
import type { IFooterProps } from "@/interfaces";

const CURRENT_YEAR = new Date().getFullYear();
const isExternalHref = (url: string): boolean => /^https?:\/\//i.test(url);

export const Footer: React.FC<IFooterProps> = ({ lang, onNavigateHome }) => {
  const t = translations[lang].footer;

  const brandHref = profileData.brand?.href || "#";
  const brandName = profileData.brand?.name || profileData.name;
  const brandIcon =
    profileData.footer?.brandIcon || profileData.brand?.icon || "Code2";
  const cloneLink = profileData.footer?.cloneLink;

  const handleHomeClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (isExternalHref(brandHref)) return;
    e.preventDefault();
    if (onNavigateHome) {
      onNavigateHome();
    } else {
      window.location.hash = "";
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const cloneLabel =
    resolveLocalizedText(cloneLink?.label, lang) || t.cloneMsg;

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
            © {CURRENT_YEAR}
          </span>
        </div>

        {cloneLink?.enabled !== false && cloneLink?.url && (
          <div className="flex items-center gap-2 text-slate-300">
            {cloneLink.icon && (
              <DynamicIcon
                name={cloneLink.icon}
                className="w-4 h-4 text-brand-400"
              />
            )}
            <a
              href={cloneLink.url}
              target={isExternalHref(cloneLink.url) ? "_blank" : undefined}
              rel={
                isExternalHref(cloneLink.url) ? "noopener noreferrer" : undefined
              }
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
