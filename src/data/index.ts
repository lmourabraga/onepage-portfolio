import rawGeneral from "@/data/general.json";
import rawHeader from "@/data/header.json";
import rawFooter from "@/data/footer.json";
import rawAbout from "@/data/about.json";
import rawExperience from "@/data/experience.json";
import rawSkills from "@/data/skills.json";
import rawProjects from "@/data/projects.json";
import rawArticles from "@/data/articles.json";
import rawContact from "@/data/contact.json";
import { translations } from "@/data/translations";
import { decodeHtmlEntities } from "@/utils/text";
import type {
  IAboutData,
  IContactData,
  IExperienceData,
  IFooterData,
  IGeneralData,
  IHeaderData,
  ILocalizedText,
  IPostItem,
  IPostsData,
  IRawPostItem,
  ISkillsData,
  ISocialProfile,
  Language,
  PostCategory,
  SectionId,
} from "@/interfaces";

export const DEFAULT_SECTION_ORDER: SectionId[] = [
  "about",
  "experience",
  "skills",
  "projects",
  "articles",
  "contact",
];

export const generalData: IGeneralData = rawGeneral as IGeneralData;
export const headerData: IHeaderData = rawHeader as IHeaderData;
export const footerData: IFooterData = rawFooter as IFooterData;
export const aboutData: IAboutData = rawAbout as IAboutData;
export const experienceData: IExperienceData = rawExperience as IExperienceData;
export const skillsData: ISkillsData = rawSkills as ISkillsData;
export const projectsData: IPostsData = rawProjects as IPostsData;
export const articlesData: IPostsData = rawArticles as IPostsData;
export const contactData: IContactData = rawContact as IContactData;

const translationKeys = Object.keys(translations) as Language[];
const configuredLanguageKeys = Object.keys(generalData.languages || {}).filter(
  (code): code is Language => code in translations,
);

export const ALL_LANGUAGES: Language[] = Array.from(
  new Set([...configuredLanguageKeys, ...translationKeys]),
);

export const getLanguageLabel = (code: Language): string => code.toUpperCase();

export const getEnabledLanguages = (): Language[] => {
  const configured = generalData.languages
    ? ALL_LANGUAGES.filter((code) => generalData.languages[code] === true)
    : ALL_LANGUAGES;
  return configured.length > 0 ? configured : [ALL_LANGUAGES[0]];
};

export const getInitialLanguage = (): Language => {
  const enabled = getEnabledLanguages();
  const preferred = generalData.defaultLanguage;
  return preferred && enabled.includes(preferred) ? preferred : enabled[0];
};

export const getSectionOrder = (): SectionId[] => {
  if (Array.isArray(generalData.sectionOrder)) {
    return generalData.sectionOrder;
  }
  if (
    typeof generalData.sectionOrder === "string" &&
    generalData.sectionOrder
  ) {
    return generalData.sectionOrder
      .split(",")
      .map((s) => s.trim() as SectionId)
      .filter(Boolean);
  }
  return DEFAULT_SECTION_ORDER;
};

export const isSectionEnabled = (sectionId: SectionId): boolean =>
  generalData.sections?.[sectionId] !== false;

export const getActiveSections = (): SectionId[] =>
  getSectionOrder().filter((id) => isSectionEnabled(id));

const lookupTranslationPath = (
  langObj: Record<string, unknown>,
  dotPath: string,
): string | undefined => {
  if (!dotPath.includes(".")) return undefined;
  const segments = dotPath.split(".");
  let current: unknown = langObj;
  for (const segment of segments) {
    if (current && typeof current === "object" && segment in current) {
      current = (current as Record<string, unknown>)[segment];
    } else {
      return undefined;
    }
  }
  return typeof current === "string" ? current : undefined;
};

export const resolveLocalizedText = (
  value: ILocalizedText | undefined,
  lang: Language,
  fallback = "",
): string => {
  if (!value) return fallback;
  if (typeof value === "string") {
    const fromActiveLang = lookupTranslationPath(
      translations[lang] as unknown as Record<string, unknown>,
      value,
    );
    if (fromActiveLang !== undefined) return fromActiveLang;

    const fromDefaultLang = lookupTranslationPath(
      translations.en as unknown as Record<string, unknown>,
      value,
    );
    if (fromDefaultLang !== undefined) return fromDefaultLang;

    return value;
  }
  return value[lang] || value.en || Object.values(value)[0] || fallback;
};

const localizeSocialProfiles = (
  profiles: ISocialProfile[],
  lang: Language,
): ISocialProfile[] =>
  profiles.map((profile) => ({
    ...profile,
    name: resolveLocalizedText(profile.name, lang),
    url: resolveLocalizedText(profile.url, lang),
  }));

export const getHeaderSocialProfiles = (
  lang: Language = getInitialLanguage(),
): ISocialProfile[] => {
  if (headerData.showSocialProfiles === false) return [];
  const source = headerData.socialProfiles || generalData.socialProfiles || [];
  const visible = source.filter(
    (profile) => profile.enabled !== false && profile.showInHeader !== false,
  );
  return localizeSocialProfiles(visible, lang);
};

export const getContactSocialProfiles = (
  lang: Language = getInitialLanguage(),
): ISocialProfile[] => {
  if (contactData.showSocialProfiles === false) return [];
  const source = contactData.socialProfiles || generalData.socialProfiles || [];
  const visible = source.filter(
    (profile) => profile.enabled !== false && profile.showInContact !== false,
  );
  return localizeSocialProfiles(visible, lang);
};

const resolveCategoryLabel = (
  categoryValue: ILocalizedText | undefined,
  lang: Language,
  defaultCategory: PostCategory,
): string => {
  if (!categoryValue) {
    return translations[lang][defaultCategory].badge;
  }
  const resolved = resolveLocalizedText(categoryValue, lang);
  const normalized = resolved.trim().toLowerCase();
  if (normalized === "projects" || normalized === "project") {
    return translations[lang].projects.badge;
  }
  if (normalized === "articles" || normalized === "article") {
    return translations[lang].articles.badge;
  }
  return resolved;
};

export const localizePostItem = (
  item: IRawPostItem,
  lang: Language,
  defaultCategory: PostCategory = "articles",
): IPostItem => ({
  ...item,
  title: decodeHtmlEntities(resolveLocalizedText(item.title, lang)),
  excerpt: decodeHtmlEntities(resolveLocalizedText(item.excerpt, lang)),
  content: item.content ? resolveLocalizedText(item.content, lang) : undefined,
  readTime: item.readTime
    ? decodeHtmlEntities(resolveLocalizedText(item.readTime, lang))
    : undefined,
  category: decodeHtmlEntities(
    resolveCategoryLabel(item.category, lang, defaultCategory),
  ),
  author: item.author
    ? decodeHtmlEntities(resolveLocalizedText(item.author, lang))
    : undefined,
  tags: item.tags?.map((tag) => decodeHtmlEntities(tag)),
  link: item.link ? resolveLocalizedText(item.link, lang) : undefined,
  subtitle: item.subtitle
    ? decodeHtmlEntities(resolveLocalizedText(item.subtitle, lang))
    : undefined,
  description: item.description
    ? decodeHtmlEntities(resolveLocalizedText(item.description, lang))
    : undefined,
});

export const getPostsDataByCategory = (category: PostCategory): IPostsData =>
  category === "projects" ? projectsData : articlesData;

export const getLocalizedPostsByCategory = (
  category: PostCategory,
  lang: Language,
): IPostItem[] =>
  getPostsDataByCategory(category).items.map((item) =>
    localizePostItem(item, lang, category),
  );

export const getPostCategoryMeta = (category: PostCategory) => {
  const isProjects = category === "projects";
  const data = getPostsDataByCategory(category);
  return {
    data,
    isProjects,
    postBaseHash: isProjects ? "#/project/" : "#/post/",
    routeSegment: isProjects ? "project" : "post",
    archiveHash: isProjects ? "#all-projects" : "#all-articles",
    searchHashPrefix: isProjects
      ? "#/search?category=projects"
      : "#/search",
    archiveIcon: isProjects ? "FolderGit2" : "BookOpen",
    fallbackIcon: isProjects ? "FolderGit2" : "Rss",
    dateIcon: data.dateIcon || "Calendar",
    readIcon: data.readIcon || "ArrowRight",
    loadMoreIcon: data.loadMoreIcon || "ChevronDown",
    viewAllIcon: data.viewAllIcon || "ArrowRight",
  };
};
