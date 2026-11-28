import React from "react";
import { DynamicIcon } from "@/components/DynamicIcon";
import {
  generalData,
  aboutData,
  isSectionEnabled,
  resolveLocalizedText,
  DEFAULT_SECTION_ORDER,
} from "@/data";
import { translations } from "@/data/translations";
import { scrollToSectionById } from "@/utils/scroll";
import type { IAboutButton, IHeroProps, SectionId } from "@/interfaces";

const isExternalHref = (url: string): boolean => /^https?:\/\//i.test(url);

const getButtonTypeClasses = (buttonType?: string): string => {
  const normalized = (buttonType || "solid").toLowerCase();
  if (normalized === "transparent") {
    return "bg-transparent hover:bg-slate-800/70 text-slate-200 hover:text-white border border-slate-700/80 backdrop-blur-sm";
  }
  if (normalized === "secondary") {
    return "bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white border border-slate-700 shadow-lg";
  }
  return "bg-brand-600 hover:bg-brand-500 text-white border border-brand-500/40 shadow-lg shadow-brand-600/20";
};

const isButtonTargetVisible = (btn: IAboutButton): boolean => {
  if (btn.enabled === false) return false;
  if (btn.href.startsWith("#")) {
    const targetId = btn.href.slice(1) as SectionId;
    if (DEFAULT_SECTION_ORDER.includes(targetId)) {
      return isSectionEnabled(targetId);
    }
  }
  return true;
};

export const Hero: React.FC<IHeroProps> = ({ lang }) => {
  const t = translations[lang].hero;
  const visibleButtons = (aboutData.buttons || []).filter(
    isButtonTargetVisible,
  );

  return (
    <section
      id="about"
      className="relative pt-20 pb-28 overflow-hidden bg-transparent"
    >
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-brand-500/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-72 h-72 bg-blue-500/10 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <div className="mb-8 flex justify-center">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-brand-500 to-emerald-400 rounded-full blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-250 animate-pulse" />
              <img
                src={aboutData.avatarUrl}
                alt={generalData.name}
                className="relative w-40 h-40 sm:w-48 sm:h-48 rounded-full object-cover border-2 border-slate-800 shadow-2xl"
              />
            </div>
          </div>

          <h1 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight mb-6 mt-4">
            {t.greeting}{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 via-brand-400 to-white">
              {generalData.name}
            </span>
          </h1>

          <p className="text-lg sm:text-xl text-slate-300 mb-10 leading-relaxed">
            {resolveLocalizedText(aboutData.summary, lang)}
          </p>

          {visibleButtons.length > 0 && (
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              {visibleButtons.map((btn) => {
                const label =
                  resolveLocalizedText(btn.label, lang) ||
                  (btn.labelKey ? t[btn.labelKey] : "");
                const alignRight =
                  (btn.alignIcon || "left").toLowerCase() === "right";
                const iconColorClass = btn.highlightedIcon
                  ? "text-brand-400"
                  : "text-white";
                const external = isExternalHref(btn.href);

                return (
                  <a
                    key={btn.id}
                    href={btn.href}
                    onClick={(e) => {
                      if (
                        btn.href.startsWith("#") &&
                        btn.href.length > 1 &&
                        !btn.download
                      ) {
                        if (scrollToSectionById(btn.href, "smooth")) {
                          e.preventDefault();
                        }
                      }
                    }}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noopener noreferrer" : undefined}
                    download={btn.download || undefined}
                    className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 py-3 px-6 rounded-xl font-medium transition-all cursor-pointer ${getButtonTypeClasses(btn.buttonType)}`}
                  >
                    {!alignRight && btn.icon && (
                      <DynamicIcon
                        name={btn.icon}
                        className={`w-4 h-4 ${iconColorClass}`}
                      />
                    )}
                    <span>{label}</span>
                    {alignRight && btn.icon && (
                      <DynamicIcon
                        name={btn.icon}
                        className={`w-4 h-4 ${iconColorClass}`}
                      />
                    )}
                  </a>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
