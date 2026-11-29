import { beforeEach, describe, expect, it } from "vitest";
import { translations } from "@/data/translations";
import { updateSeoMeta } from "@/utils/seo";

describe("SEO Metadata Utility (updateSeoMeta)", () => {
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
