import type { Language, SectionId } from "@/interfaces/ICommon";
import type {
  IArticleItem,
  IRawArticleItem,
  ISharePlatform,
} from "@/interfaces/IArticle";

export type ILocalizedText = string | Partial<Record<Language, string>>;

export interface ILanguagesConfig {
  en: boolean;
  pt: boolean;
  fr: boolean;
}

export interface ISectionsConfig {
  about: boolean;
  experience: boolean;
  skills: boolean;
  projects: boolean;
  articles: boolean;
  contact: boolean;
}

export interface ISocialProfile {
  id: string;
  name: string;
  url: string;
  icon: string;
  enabled?: boolean;
  showInHeader?: boolean;
  showInContact?: boolean;
}

export interface IGeneralData {
  name: string;
  title: ILocalizedText;
  email: string;
  location: ILocalizedText;
  website: string;
  defaultLanguage?: Language;
  languages: ILanguagesConfig;
  sections: ISectionsConfig;
  sectionOrder: SectionId[] | string;
  socialProfiles: ISocialProfile[];
}

export interface IBrandConfig {
  name: string;
  icon: string;
  href: string;
  badgeText?: ILocalizedText;
  showBadge?: boolean;
}

export interface IHeaderData {
  brand: IBrandConfig;
  languageIcon?: string;
  menuOpenIcon?: string;
  menuCloseIcon?: string;
  showSocialProfiles?: boolean;
  socialProfiles?: ISocialProfile[];
}

export interface IFooterCloneLink {
  enabled: boolean;
  url: string;
  icon: string;
  externalIcon?: string;
  label?: ILocalizedText;
}

export interface IFooterData {
  brand: IBrandConfig;
  cloneLink: IFooterCloneLink;
}

export type IAboutButtonType = "solid" | "transparent" | "secondary";
export type IIconAlign = "left" | "right" | "Left" | "Right";

export interface IAboutButton {
  id: string;
  labelKey?: "exploreCareer" | "getInTouch";
  label?: ILocalizedText;
  href: string;
  icon?: string;
  alignIcon?: IIconAlign;
  highlightedIcon?: boolean;
  buttonType?: IAboutButtonType;
  enabled?: boolean;
  download?: boolean;
}

export interface IAboutData {
  avatarUrl: string;
  summary: ILocalizedText;
  buttons: IAboutButton[];
}

export interface IExperienceItem {
  id: string;
  role: ILocalizedText;
  company: ILocalizedText;
  period: ILocalizedText;
  location: ILocalizedText;
  description: ILocalizedText;
  skills: ILocalizedText[];
}

export interface IEducationItem {
  id: string;
  degree: ILocalizedText;
  institution: ILocalizedText;
  period: ILocalizedText;
  location: ILocalizedText;
}

export interface ICertificationItem {
  id: string;
  name: ILocalizedText;
  issuer: ILocalizedText;
  date: string;
  credentialUrl?: string;
}

export interface IExperienceData {
  periodIcon?: string;
  locationIcon?: string;
  items: IExperienceItem[];
  education: IEducationItem[];
  certifications: ICertificationItem[];
}

export interface ISkillCategory {
  id?: string;
  category: ILocalizedText;
  icon: string;
  itemIcon?: string;
  items: ILocalizedText[];
}

export interface ISkillsData {
  categories: ISkillCategory[];
}

export interface IRawProjectItem extends IRawArticleItem {
  subtitle?: ILocalizedText;
  description?: ILocalizedText;
  github?: string;
  icon?: string;
}

export interface IProjectItem extends IArticleItem {
  subtitle?: string;
  description?: string;
  github?: string;
  icon?: string;
}

export interface IProjectsData {
  initialRows?: number;
  cardsPerRow?: number;
  rowsPerLoad?: number;
  dateIcon?: string;
  readIcon?: string;
  loadMoreIcon?: string;
  sharePlatforms?: ISharePlatform[];
  items: IRawProjectItem[];
}

export interface IContactData {
  emailIcon?: string;
  locationIcon?: string;
  submitIcon?: string;
  successIcon?: string;
  showSocialProfiles?: boolean;
  socialProfiles?: ISocialProfile[];
}
