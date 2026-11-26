import rawProfileData from "@/data/profile.json";
import type {
  ILocalizedText,
  IProfileData,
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

export const profileData: IProfileData = rawProfileData as IProfileData;

export const getEnabledLanguages = (): Language[] => {
  const configured = ALL_LANGUAGES.filter(
    (code) => profileData.languages?.[code] !== false,
  );
  return configured.length > 0 ? configured : ["en"];
};

export const getInitialLanguage = (): Language => {
  const enabled = getEnabledLanguages();
  const preferred = profileData.defaultLanguage || "en";
  return enabled.includes(preferred) ? preferred : enabled[0];
};

export const getSectionOrder = (): SectionId[] => {
  if (Array.isArray(profileData.sectionOrder)) {
    return profileData.sectionOrder;
  }
  if (typeof profileData.sectionOrder === "string" && profileData.sectionOrder) {
    return profileData.sectionOrder
      .split(",")
      .map((s) => s.trim() as SectionId)
      .filter(Boolean);
  }
  return DEFAULT_SECTION_ORDER;
};

export const isSectionEnabled = (sectionId: SectionId): boolean => {
  if (profileData.sections && profileData.sections[sectionId] === false) {
    return false;
  }

  switch (sectionId) {
    case "about":
      return profileData.sectionStatus !== "off";
    case "experience":
      return profileData.experienceSectionStatus !== "off";
    case "skills":
      return profileData.skillsSectionStatus !== "off";
    case "projects":
      return profileData.projectsSectionStatus !== "off";
    case "articles":
      return profileData.articlesSectionStatus !== "off";
    case "contact":
      return profileData.contactSectionStatus !== "off";
    default:
      return true;
  }
};

export const getActiveSections = (): SectionId[] =>
  getSectionOrder().filter((id) => isSectionEnabled(id));

export const resolveLocalizedText = (
  value: ILocalizedText | undefined,
  lang: Language,
  fallback = "",
): string => {
  if (!value) return fallback;
  if (typeof value === "string") return value;
  return value[lang] || value.en || Object.values(value)[0] || fallback;
};
