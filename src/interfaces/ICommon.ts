export type Language = "en" | "pt" | "fr";

export type SectionId =
  | "about"
  | "experience"
  | "skills"
  | "projects"
  | "articles"
  | "contact";

export type PostCategory = "articles" | "projects";

export type ViewType =
  | "home"
  | "all-articles"
  | "all-projects"
  | "post"
  | "project"
  | "search"
  | "project-search"
  | "error";

export interface IIconProps {
  className?: string;
}

export interface IDynamicIconProps {
  name: string;
  className?: string;
  "aria-hidden"?: boolean;
}

export interface ISeoMeta {
  title: string;
  description: string;
  canonicalUrl?: string;
  lang?: Language;
}
