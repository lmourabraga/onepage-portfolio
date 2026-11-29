import React, { useState, useEffect, useRef, useMemo } from "react";
import { DynamicIcon } from "@/components/common/DynamicIcon";
import {
  generalData,
  headerData,
  getActiveSections,
  getEnabledLanguages,
  getHeaderSocialProfiles,
  getLanguageLabel,
  resolveLocalizedText,
} from "@/data";
import { translations } from "@/data/translations";
import { scrollToSectionElement } from "@/utils/scroll";
import type { INavbarProps, INavLink, Language } from "@/interfaces";

const isExternalHref = (url: string): boolean => /^https?:\/\//i.test(url);

export const Navbar: React.FC<INavbarProps> = ({
  currentLang,
  onLanguageChange,
  currentView = "home",
  onNavigateSection,
  onNavigateToHomeTop,
}) => {
  const activeSections = useMemo(() => getActiveSections(), []);
  const enabledLanguages = useMemo(() => getEnabledLanguages(), []);
  const navbarSocials = useMemo(
    () => getHeaderSocialProfiles(currentLang),
    [currentLang],
  );

  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>(
    activeSections[0] || "about",
  );
  const isScrollingRef = useRef(false);
  const scrollTimeoutRef = useRef<number | null>(null);
  const t = translations[currentLang].nav;

  const navLinks: INavLink[] = useMemo(
    () =>
      activeSections.map((id) => ({
        name: t[id],
        href: `#${id}`,
        id,
      })),
    [activeSections, t],
  );

  useEffect(() => {
    if (currentView !== "home" || navLinks.length === 0) return;

    const handleScroll = () => {
      if (isScrollingRef.current) return;

      const sections = navLinks.map((link) => document.getElementById(link.id));
      const scrollPosition = window.scrollY + 200;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(navLinks[i].id);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [currentLang, currentView, navLinks]);

  const brandHref =
    resolveLocalizedText(headerData.brand?.href, currentLang) || "#";
  const brandName =
    resolveLocalizedText(headerData.brand?.name, currentLang) ||
    resolveLocalizedText(generalData.name, currentLang);
  const brandIcon = headerData.brand?.icon || "Code2";
  const brandBadgeText = resolveLocalizedText(
    headerData.brand?.badgeText,
    currentLang,
  );
  const showBrandBadge =
    headerData.brand?.showBadge !== false && Boolean(brandBadgeText);

  const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (isExternalHref(brandHref)) return;
    e.preventDefault();
    setIsOpen(false);
    setActiveSection(activeSections[0] || "about");
    if (onNavigateToHomeTop) {
      onNavigateToHomeTop();
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    e.preventDefault();
    const targetId = href.replace("#", "");
    setActiveSection(targetId);
    setIsOpen(false);

    if (currentView !== "home" && onNavigateSection) {
      onNavigateSection(targetId);
      return;
    }

    const element = document.getElementById(targetId);
    if (element) {
      isScrollingRef.current = true;
      scrollToSectionElement(element, "smooth");

      if (scrollTimeoutRef.current) {
        clearTimeout(scrollTimeoutRef.current);
      }

      const handleScrollEnd = () => {
        isScrollingRef.current = false;
        window.removeEventListener("scrollend", handleScrollEnd);
      };

      if ("onscrollend" in window) {
        window.addEventListener("scrollend", handleScrollEnd, { once: true });
      }

      scrollTimeoutRef.current = window.setTimeout(() => {
        isScrollingRef.current = false;
      }, 1000);
    } else if (onNavigateSection) {
      onNavigateSection(targetId);
    }
  };

  const isArticleRoute =
    currentView === "all-articles" ||
    currentView === "post" ||
    currentView === "search";

  const isProjectRoute =
    currentView === "all-projects" ||
    currentView === "project" ||
    currentView === "project-search";

  const showLanguageSelector = enabledLanguages.length > 1;
  const languageIcon = headerData.languageIcon || "Globe";
  const menuOpenIcon = headerData.menuOpenIcon || "Menu";
  const menuCloseIcon = headerData.menuCloseIcon || "X";
  const hasMobileMenuContent = navLinks.length > 0 || navbarSocials.length > 0;

  return (
    <header className="sticky top-0 z-50 bg-slate-950/80 backdrop-blur-md border-b border-slate-800">
      <nav
        aria-label="Main Navigation"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between"
      >
        <a
          href={brandHref}
          onClick={handleLogoClick}
          target={isExternalHref(brandHref) ? "_blank" : undefined}
          rel={isExternalHref(brandHref) ? "noopener noreferrer" : undefined}
          className="flex items-center gap-2 text-brand-500 font-bold text-lg hover:opacity-95 transition-opacity"
        >
          <DynamicIcon name={brandIcon} className="w-6 h-6" />
          <span className="text-white">{brandName}</span>
          {showBrandBadge && (
            <div className="items-center gap-1.5 px-2.5 py-0.5 bg-emerald-500/10 text-emerald-400 rounded-full border border-emerald-500/20 text-xs hidden sm:inline-flex">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span>{brandBadgeText}</span>
            </div>
          )}
        </a>

        {navLinks.length > 0 && (
          <div className="hidden md:flex items-center gap-2">
            {navLinks.map((link) => {
              const isActive = isArticleRoute
                ? link.id === "articles"
                : isProjectRoute
                  ? link.id === "projects"
                  : currentView === "home" && activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`text-sm font-medium transition-all px-3 py-1.5 rounded-lg ${
                    isActive
                      ? "bg-slate-900 text-brand-400"
                      : "text-slate-300 hover:text-brand-400 hover:bg-slate-900/50"
                  }`}
                >
                  {link.name}
                </a>
              );
            })}
          </div>
        )}

        <div className="hidden lg:flex items-center gap-4">
          {showLanguageSelector && (
            <div className="flex items-center gap-1.5 bg-slate-900 px-2.5 py-1 rounded-lg border border-slate-800 text-xs font-medium text-slate-300">
              <DynamicIcon
                name={languageIcon}
                className="w-4 h-4 text-brand-400"
              />
              <select
                value={currentLang}
                onChange={(e) => onLanguageChange(e.target.value as Language)}
                aria-label="Select Language"
                className="bg-transparent text-white focus:outline-none cursor-pointer"
              >
                {enabledLanguages.map((code) => (
                  <option
                    key={code}
                    value={code}
                    className="bg-slate-900 text-white"
                  >
                    {getLanguageLabel(code)}
                  </option>
                ))}
              </select>
            </div>
          )}

          {showLanguageSelector && navbarSocials.length > 0 && (
            <div className="h-4 w-px bg-slate-800" />
          )}

          {navbarSocials.length > 0 && (
            <div className="flex items-center gap-2">
              {navbarSocials.map((social) => {
                const socialUrl = String(social.url);
                const socialName = String(social.name);
                const external = isExternalHref(socialUrl);
                return (
                  <a
                    key={social.id}
                    href={socialUrl}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noopener noreferrer" : undefined}
                    aria-label={socialName}
                    className="w-9 h-9 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-300 hover:text-white hover:bg-slate-800 hover:border-slate-700 transition-colors"
                  >
                    <DynamicIcon name={social.icon} className="w-4.5 h-4.5" />
                  </a>
                );
              })}
            </div>
          )}
        </div>

        <div className="flex items-center gap-2 md:hidden">
          {showLanguageSelector && (
            <div className="flex items-center gap-1 bg-slate-900 px-2 py-1 rounded-lg border border-slate-800 text-xs text-slate-300">
              <DynamicIcon
                name={languageIcon}
                className="w-3.5 h-3.5 text-brand-400"
              />
              <select
                value={currentLang}
                onChange={(e) => onLanguageChange(e.target.value as Language)}
                aria-label="Select Language"
                className="bg-transparent text-white focus:outline-none"
              >
                {enabledLanguages.map((code) => (
                  <option
                    key={code}
                    value={code}
                    className="bg-slate-900 text-white"
                  >
                    {getLanguageLabel(code)}
                  </option>
                ))}
              </select>
            </div>
          )}

          {hasMobileMenuContent && (
            <button
              type="button"
              onClick={() => setIsOpen((prev) => !prev)}
              aria-expanded={isOpen}
              aria-label="Toggle Navigation Menu"
              className="text-slate-400 hover:text-white p-2"
            >
              <DynamicIcon
                name={isOpen ? menuCloseIcon : menuOpenIcon}
                className="w-6 h-6"
              />
            </button>
          )}
        </div>
      </nav>

      {isOpen && hasMobileMenuContent && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-slate-900/95 backdrop-blur-md border-b border-slate-800 px-4 pt-2 pb-4 space-y-2 shadow-2xl z-50">
          {navLinks.map((link) => {
            const isActive = isArticleRoute
              ? link.id === "articles"
              : isProjectRoute
                ? link.id === "projects"
                : currentView === "home" && activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={`block px-3 py-2 rounded-md text-base font-medium transition-colors ${
                  isActive
                    ? "bg-slate-800 text-brand-400 border border-slate-700/60"
                    : "text-slate-300 hover:text-white hover:bg-slate-800/60"
                }`}
              >
                {link.name}
              </a>
            );
          })}

          {navbarSocials.length > 0 && (
            <div className="flex items-center gap-3 pt-4 border-t border-slate-800 px-3">
              {navbarSocials.map((social) => {
                const socialUrl = String(social.url);
                const socialName = String(social.name);
                const external = isExternalHref(socialUrl);
                return (
                  <a
                    key={social.id}
                    href={socialUrl}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noopener noreferrer" : undefined}
                    aria-label={socialName}
                    className="w-9 h-9 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-300 hover:text-white hover:bg-slate-800 hover:border-slate-700 transition-colors"
                  >
                    <DynamicIcon name={social.icon} className="w-4.5 h-4.5" />
                  </a>
                );
              })}
            </div>
          )}
        </div>
      )}
    </header>
  );
};
