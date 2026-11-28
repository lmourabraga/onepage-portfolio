import type { Language } from "@/interfaces/ICommon";

export type ILocalizedArticleField =
  | string
  | Partial<Record<Language, string>>;

export interface IArticleComment {
  id: string;
  author: string;
  email: string;
  website?: string;
  content: string;
  date: string;
}

export interface IRawArticleItem {
  id: string | number;
  slug: string;
  title: ILocalizedArticleField;
  excerpt: ILocalizedArticleField;
  content?: ILocalizedArticleField;
  date: string;
  image?: string;
  readTime?: ILocalizedArticleField;
  author?: string;
  tags?: string[];
  popular?: boolean;
  link?: string;
  comments?: IArticleComment[];
  category?: ILocalizedArticleField;
}

export interface IArticleItem {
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
  comments?: IArticleComment[];
  category?: string;
}

export interface ISharePlatform {
  id: string;
  name: string;
  icon: string;
  urlTemplate: string;
  hoverClass: string;
  title?: ILocalizedArticleField;
  enabled?: boolean;
}

export interface IArticlesData {
  dateIcon?: string;
  readIcon?: string;
  viewAllIcon?: string;
  sharePlatforms: ISharePlatform[];
  items: IRawArticleItem[];
}

export interface ICompactTagsResult {
  visibleTags: string[];
  remaining: number;
}
