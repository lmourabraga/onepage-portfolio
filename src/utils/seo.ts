import { generalData, getInitialLanguage, resolveLocalizedText } from "@/data";
import type { ISeoMeta } from "@/interfaces";

export const updateSeoMeta = ({
  title,
  description,
  canonicalUrl,
  lang,
}: ISeoMeta): void => {
  const activeLang = lang || getInitialLanguage();
  const authorName = resolveLocalizedText(generalData.name, activeLang);
  const authorRole = resolveLocalizedText(generalData.title, activeLang);
  const siteIdentity = authorRole
    ? `${authorName} — ${authorRole}`
    : authorName;

  document.documentElement.lang = activeLang;
  document.title =
    !title || title === siteIdentity
      ? siteIdentity
      : `${title} | ${siteIdentity}`;

  let metaDesc = document.querySelector('meta[name="description"]');
  if (!metaDesc) {
    metaDesc = document.createElement("meta");
    metaDesc.setAttribute("name", "description");
    document.head.appendChild(metaDesc);
  }
  metaDesc.setAttribute("content", description);

  let ogTitle = document.querySelector('meta[property="og:title"]');
  if (!ogTitle) {
    ogTitle = document.createElement("meta");
    ogTitle.setAttribute("property", "og:title");
    document.head.appendChild(ogTitle);
  }
  const ogTitleValue =
    !title || title === siteIdentity || (authorName && title.includes(authorName))
      ? title || siteIdentity
      : authorName
        ? `${title} | ${authorName}`
        : title;
  ogTitle.setAttribute("content", ogTitleValue);

  let ogDesc = document.querySelector('meta[property="og:description"]');
  if (!ogDesc) {
    ogDesc = document.createElement("meta");
    ogDesc.setAttribute("property", "og:description");
    document.head.appendChild(ogDesc);
  }
  ogDesc.setAttribute("content", description);

  if (canonicalUrl) {
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", canonicalUrl);
  }
};
