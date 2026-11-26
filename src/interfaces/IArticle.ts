export interface IArticleComment {
  id: string;
  author: string;
  email: string;
  website?: string;
  content: string;
  date: string;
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
  title?: string;
  enabled?: boolean;
}

export interface IArticlesData {
  dateIcon?: string;
  readIcon?: string;
  viewAllIcon?: string;
  sharePlatforms: ISharePlatform[];
  items: IArticleItem[];
}

export interface ICompactTagsResult {
  visibleTags: string[];
  remaining: number;
}
