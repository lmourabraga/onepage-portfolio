import type { Language, SectionId } from "@/interfaces/ICommon";
import type {
  IPostItem,
  IPostsData,
  IRawPostItem,
} from "@/interfaces/IPost";

export type ILocalizedText = string | Partial<Record<Language, string>>;

export type ILanguagesConfig = Partial<Record<Language, boolean>>;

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
  name: ILocalizedText;
  url: ILocalizedText;
  icon: string;
  enabled?: boolean;
  showInHeader?: boolean;
  showInContact?: boolean;
}

export interface IGeneralData {
  name: ILocalizedText;
  title: ILocalizedText;
  email: ILocalizedText;
  location: ILocalizedText;
  website: ILocalizedText;
  defaultLanguage?: Language;
  languages: ILanguagesConfig;
  sections: ISectionsConfig;
  sectionOrder: SectionId[] | string;
  socialProfiles: ISocialProfile[];
}

export interface IBrandConfig {
  name: ILocalizedText;
  icon: string;
  href: ILocalizedText;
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
  url: ILocalizedText;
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
  href: ILocalizedText;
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

export type IRawProjectItem = IRawPostItem;
export type IProjectItem = IPostItem;
export type IProjectsData = IPostsData;

export interface IContactData {
  emailIcon?: string;
  locationIcon?: string;
  submitIcon?: string;
  successIcon?: string;
  showSocialProfiles?: boolean;
  socialProfiles?: ISocialProfile[];
}
