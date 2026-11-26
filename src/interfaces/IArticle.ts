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

export interface ICompactTagsResult {
  visibleTags: string[];
  remaining: number;
}
