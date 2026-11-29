import { describe, expect, it, beforeEach } from "vitest";
import {
  ALL_LANGUAGES,
  getActiveSections,
  getEnabledLanguages,
  getInitialLanguage,
  getLanguageLabel,
  getLocalizedPostsByCategory,
  isSectionEnabled,
  resolveLocalizedText,
} from "@/data";
import { translations } from "@/data/translations";
import { updateSeoMeta } from "@/utils/seo";
import { getCompactTags } from "@/utils/tags";

describe("Translation & Data Resolvers", () => {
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
});

describe("Tag Utilities (getCompactTags)", () => {
  it("handles empty and single-tag lists", () => {
    expect(getCompactTags([])).toEqual({ visibleTags: [], remaining: 0 });
    expect(getCompactTags(["React"])).toEqual({
      visibleTags: ["React"],
      remaining: 0,
    });
  });

  it("limits tags when the first tag is very long", () => {
    const result = getCompactTags([
      "AI-assisted Development",
      "React",
      "TypeScript",
    ]);
    expect(result.visibleTags).toEqual(["AI-assisted Development"]);
    expect(result.remaining).toBe(2);
  });

  it("packs multiple short tags up to maxChars and maxCount", () => {
    const result = getCompactTags(
      ["React", ".NET", "PHP", "Docker", "AWS"],
      20,
      3,
    );
    expect(result.visibleTags).toEqual(["React", ".NET", "PHP"]);
    expect(result.remaining).toBe(2);
  });
});

describe("Dynamic SEO Metadata (updateSeoMeta)", () => {
  beforeEach(() => {
    document.head.innerHTML = "";
    document.title = "";
    document.documentElement.lang = "en";
  });

  it("builds document title, html lang, Open Graph tags, and canonical link dynamically", () => {
    updateSeoMeta({
      title: "Architecture Deep Dive",
      description: "Exploring scalable React architectures.",
      canonicalUrl: "https://lmourabraga.com/#/post/architecture",
      lang: "pt",
    });

    expect(document.documentElement.lang).toBe("pt");
    expect(document.title).toBe(
      `Architecture Deep Dive | ${translations.pt.general.name} — ${translations.pt.general.title}`,
    );
    expect(
      document
        .querySelector('meta[name="description"]')
        ?.getAttribute("content"),
    ).toBe("Exploring scalable React architectures.");
    expect(
      document
        .querySelector('meta[property="og:title"]')
        ?.getAttribute("content"),
    ).toBe(`Architecture Deep Dive | ${translations.pt.general.name}`);
    expect(
      document.querySelector('link[rel="canonical"]')?.getAttribute("href"),
    ).toBe("https://lmourabraga.com/#/post/architecture");
  });

  it("avoids duplicating site identity when home title already matches author + role", () => {
    const homeIdentity = `${translations.en.general.name} — ${translations.en.general.title}`;
    updateSeoMeta({
      title: homeIdentity,
      description: translations.en.about.summary,
      lang: "en",
    });

    expect(document.title).toBe(homeIdentity);
  });
});
