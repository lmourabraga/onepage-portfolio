import type { Language, SectionId } from "@/interfaces/ICommon";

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

export interface IBrandConfig {
  name: string;
  icon: string;
  href: string;
  badgeText?: string;
  showBadge?: boolean;
}

export interface INavbarConfig {
  languageIcon?: string;
  menuOpenIcon?: string;
  menuCloseIcon?: string;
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

export interface IExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  description: string;
  skills: string[];
}

export interface IExperienceConfig {
  periodIcon?: string;
  locationIcon?: string;
}

export interface IEducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  location: string;
}

export interface ICertificationItem {
  id: string;
  name: string;
  issuer: string;
  date: string;
  credentialUrl?: string;
}

export interface ISkillCategory {
  id?: string;
  category: string;
  icon: string;
  itemIcon?: string;
  items: string[];
}

export interface IProjectItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  link?: string;
  github?: string;
  icon?: string;
}

export interface IContactConfig {
  emailIcon?: string;
  locationIcon?: string;
  submitIcon?: string;
  successIcon?: string;
}

export interface ISocialProfile {
  id: string;
  name: string;
  url: string;
  icon: string;
  enabled?: boolean;
  showInNavbar?: boolean;
  showInContact?: boolean;
}

export interface ISharePlatform {
  id: string;
  name: string;
  icon: string;
  urlTemplate: string;
  hoverClass: string;
  title?: string;
  enabled?: boolean;
}

export interface IFooterCloneLink {
  enabled: boolean;
  url: string;
  icon: string;
  externalIcon?: string;
  label?: ILocalizedText;
}

export interface IFooterConfig {
  brandIcon?: string;
  cloneLink: IFooterCloneLink;
}

export interface IProfileData {
  name: string;
  title: string;
  email: string;
  location: string;
  website: string;
  avatarUrl: string;
  summary: string;
  defaultLanguage?: Language;
  languages: ILanguagesConfig;
  sections: ISectionsConfig;
  sectionOrder: SectionId[] | string;
  brand: IBrandConfig;
  navbar?: INavbarConfig;
  aboutButtons: IAboutButton[];
  experiences: IExperienceItem[];
  experienceConfig?: IExperienceConfig;
  education: IEducationItem[];
  certifications: ICertificationItem[];
  skills: ISkillCategory[];
  projects: IProjectItem[];
  contactConfig?: IContactConfig;
  socialProfiles: ISocialProfile[];
  sharePlatforms?: ISharePlatform[];
  footer: IFooterConfig;
  sectionStatus?: string;
  experienceSectionStatus?: string;
  skillsSectionStatus?: string;
  projectsSectionStatus?: string;
  articlesSectionStatus?: string;
  contactSectionStatus?: string;
}
