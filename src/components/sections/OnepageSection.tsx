import React from "react";
import { translations } from "@/data/translations";
import type { IOnepageSectionProps, SectionId } from "@/interfaces";

const SECTION_VARIANTS: Record<
  SectionId,
  { section: string; container: string }
> = {
  about: {
    section: "relative pt-20 pb-28 overflow-hidden bg-transparent",
    container: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10",
  },
  experience: {
    section:
      "py-24 bg-slate-900/30 border-t border-slate-800/50 backdrop-blur-[2px]",
    container: "max-w-5xl mx-auto px-4 sm:px-6 lg:px-8",
  },
  skills: {
    section: "py-24 bg-transparent border-t border-slate-800/50",
    container: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
  },
  projects: {
    section:
      "py-24 bg-slate-900/20 border-t border-slate-800/50 backdrop-blur-[2px]",
    container: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
  },
  articles: {
    section: "py-24 bg-transparent border-t border-slate-800/50",
    container: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
  },
  contact: {
    section: "py-24 bg-slate-900/50 border-t border-slate-800",
    container: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
  },
};

export const OnepageSection: React.FC<IOnepageSectionProps> = ({
  id,
  lang,
  title = true,
  subtitle = true,
  className,
  containerClassName,
  children,
}) => {
  const variant = SECTION_VARIANTS[id];
  const sectionCopy = translations[lang][id] || translations.en[id];
  const showHeader = (title && Boolean(sectionCopy.title)) ||
    (subtitle && Boolean(sectionCopy.subtitle));

  return (
    <section id={id} className={className || variant.section}>
      <div className={containerClassName || variant.container}>
        {showHeader && (
          <div className="text-center mb-16">
            {title && sectionCopy.title && (
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                {sectionCopy.title}
              </h2>
            )}
            {subtitle && sectionCopy.subtitle && (
              <p className="text-slate-400 max-w-2xl mx-auto">
                {sectionCopy.subtitle}
              </p>
            )}
          </div>
        )}

        {children}
      </div>
    </section>
  );
};
