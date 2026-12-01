import { describe, expect, it } from "vitest";
import {
  ALL_LANGUAGES,
  getActiveSections,
  getEnabledLanguages,
  getInitialLanguage,
  getLanguageLabel,
  getLocalizedPostsByCategory,
  isSectionEnabled,
  localizePostItem,
  resolveLocalizedText,
} from "@/data";
import { translations } from "@/data/translations";

describe("Data & Translation Resolvers", () => {
  it("resolves dot-path translation keys across en, pt, and fr", () => {
    expect(resolveLocalizedText("footer.cloneLink.label", "en")).toBe(
      translations.en.footer.cloneLink.label,
    );
    expect(resolveLocalizedText("footer.cloneLink.label", "pt")).toBe(
      translations.pt.footer.cloneLink.label,
    );
    expect(resolveLocalizedText("footer.cloneLink.label", "fr")).toBe(
      translations.fr.footer.cloneLink.label,
    );
  });

  it("returns literal non-key strings untouched and handles fallbacks", () => {
    expect(resolveLocalizedText("React.js", "en")).toBe("React.js");
    expect(resolveLocalizedText("https://lmourabraga.com", "pt")).toBe(
      "https://lmourabraga.com",
    );
    expect(resolveLocalizedText(undefined, "en", "Default")).toBe("Default");
    expect(
      resolveLocalizedText(
        { en: "English", pt: "Português", fr: "Français" },
        "pt",
      ),
    ).toBe("Português");
  });

  it("exposes enabled languages, uppercase labels, and active sections", () => {
    const enabled = getEnabledLanguages();
    expect(enabled.length).toBeGreaterThan(0);
    expect(ALL_LANGUAGES).toEqual(expect.arrayContaining(["en", "pt", "fr"]));
    expect(getLanguageLabel("pt")).toBe("PT");
    expect(enabled).toContain(getInitialLanguage());

    const activeSections = getActiveSections();
    expect(activeSections.length).toBeGreaterThan(0);
    activeSections.forEach((section) => {
      expect(isSectionEnabled(section)).toBe(true);
    });
  });

  it("resolves all project and article posts in every language without raw keys", () => {
    for (const lang of ALL_LANGUAGES) {
      const projects = getLocalizedPostsByCategory("projects", lang);
      const articles = getLocalizedPostsByCategory("articles", lang);

      expect(projects.length).toBeGreaterThan(0);
      expect(articles.length).toBeGreaterThan(0);

      for (const project of projects) {
        expect(project.title).not.toContain("projects.posts.");
        expect(project.excerpt).not.toContain("projects.posts.");
        expect(project.content).not.toContain("projects.posts.");
        expect(project.category).toBe(translations[lang].projects.badge);
        expect(project.author).toBe(translations[lang].general.name);
      }

      for (const article of articles) {
        expect(article.title).not.toContain("articles.posts.");
        expect(article.excerpt).not.toContain("articles.posts.");
        expect(article.content).not.toContain("articles.posts.");
        expect(article.category).toBe(translations[lang].articles.badge);
        expect(article.author).toBe(translations[lang].general.name);
      }
    }
  });

  it("decodes HTML entities in plain-text post fields while preserving HTML content", () => {
    const localized = localizePostItem(
      {
        id: 99,
        slug: "react-portfolio-github-pages",
        title: "Free React Developer Portfolio &#038; Blog on GitHub Pages",
        excerpt: "Deploy React &#038; Tailwind &amp; Vite in minutes&#8230;",
        content: "<p>Click &amp; Collect</p>",
        date: "01/12/2026",
        category: "React &amp; CMS",
        tags: ["React &#038; Vite", "CI&amp;CD"],
      },
      "en",
    );

    expect(localized.title).toBe(
      "Free React Developer Portfolio & Blog on GitHub Pages",
    );
    expect(localized.excerpt).toBe("Deploy React & Tailwind & Vite in minutes…");
    expect(localized.category).toBe("React & CMS");
    expect(localized.tags).toEqual(["React & Vite", "CI&CD"]);
    expect(localized.content).toBe("<p>Click &amp; Collect</p>");
  });
});
