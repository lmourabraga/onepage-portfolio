import rawGeneral from "@/data/general.json";
import rawHeader from "@/data/header.json";
import rawFooter from "@/data/footer.json";
import rawAbout from "@/data/about.json";
import rawExperience from "@/data/experience.json";
import rawSkills from "@/data/skills.json";
import rawProjects from "@/data/projects.json";
import rawArticles from "@/data/articles.json";
import rawContact from "@/data/contact.json";
import type {
  IAboutData,
  IArticlesData,
  IContactData,
  IExperienceData,
  IFooterData,
  IGeneralData,
  IHeaderData,
  ILocalizedText,
  IProjectsData,
  ISkillsData,
  ISocialProfile,
  Language,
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

export const ALL_LANGUAGES: Language[] = ["en", "pt", "fr"];

export const LANGUAGE_LABELS: Record<Language, string> = {
  en: "EN",
  pt: "PT",
  fr: "FR",
};

export const generalData: IGeneralData = rawGeneral as IGeneralData;
export const headerData: IHeaderData = rawHeader as IHeaderData;
export const footerData: IFooterData = rawFooter as IFooterData;
export const aboutData: IAboutData = rawAbout as IAboutData;
export const experienceData: IExperienceData = rawExperience as IExperienceData;
export const skillsData: ISkillsData = rawSkills as ISkillsData;
export const projectsData: IProjectsData = rawProjects as IProjectsData;
export const articlesData: IArticlesData = rawArticles as IArticlesData;
export const contactData: IContactData = rawContact as IContactData;

export const getEnabledLanguages = (): Language[] => {
  const configured = ALL_LANGUAGES.filter(
    (code) => generalData.languages?.[code] !== false,
  );
  return configured.length > 0 ? configured : ["en"];
};

export const getInitialLanguage = (): Language => {
  const enabled = getEnabledLanguages();
  const preferred = generalData.defaultLanguage || "en";
  return enabled.includes(preferred) ? preferred : enabled[0];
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

export const getHeaderSocialProfiles = (): ISocialProfile[] => {
  if (headerData.showSocialProfiles === false) return [];
  const source = headerData.socialProfiles || generalData.socialProfiles || [];
  return source.filter(
    (profile) => profile.enabled !== false && profile.showInHeader !== false,
  );
};

export const getContactSocialProfiles = (): ISocialProfile[] => {
  if (contactData.showSocialProfiles === false) return [];
  const source = contactData.socialProfiles || generalData.socialProfiles || [];
  return source.filter(
    (profile) => profile.enabled !== false && profile.showInContact !== false,
  );
};

export const resolveLocalizedText = (
  value: ILocalizedText | undefined,
  lang: Language,
  fallback = "",
): string => {
  if (!value) return fallback;
  if (typeof value === "string") return value;
  return value[lang] || value.en || Object.values(value)[0] || fallback;
};
