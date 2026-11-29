import type { Language } from "@/interfaces/ICommon";

export type ILocalizedPostField =
  | string
  | Partial<Record<Language, string>>;

export interface IPostComment {
  id: string;
  author: string;
  email: string;
  website?: string;
  content: string;
  date: string;
}

export interface IRawPostItem {
  id: string | number;
  slug: string;
  title: ILocalizedPostField;
  excerpt: ILocalizedPostField;
  content?: ILocalizedPostField;
  date: string;
  image?: string;
  readTime?: ILocalizedPostField;
  author?: string;
  tags?: string[];
  popular?: boolean;
  link?: string;
  comments?: IPostComment[];
  category?: ILocalizedPostField;
  subtitle?: ILocalizedPostField;
  description?: ILocalizedPostField;
  github?: string;
  icon?: string;
}

export interface IPostItem {
  id: string | number;
  slug: string;
  title: string;
  excerpt: string;
  content?: string;
  date: string;
  image?: string;
  readTime?: string;
  author?: string;
  tags?: string[];
  popular?: boolean;
  link?: string;
  comments?: IPostComment[];
  category?: string;
  subtitle?: string;
  description?: string;
  github?: string;
  icon?: string;
}

export interface ISharePlatform {
  id: string;
  name: ILocalizedPostField;
  icon: string;
  urlTemplate: string;
  hoverClass: string;
  title?: ILocalizedPostField;
  enabled?: boolean;
}

export interface IPostsData {
  initialRows?: number;
  cardsPerRow?: number;
  rowsPerLoad?: number;
  dateIcon?: string;
  readIcon?: string;
  loadMoreIcon?: string;
  viewAllIcon?: string;
  sharePlatforms: ISharePlatform[];
  items: IRawPostItem[];
}

export interface ICompactTagsResult {
  visibleTags: string[];
  remaining: number;
}
