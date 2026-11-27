import type { ReactNode } from "react";
import type { Language, PostCategory, ViewType } from "@/interfaces/ICommon";
import type { IArticleItem } from "@/interfaces/IArticle";

export interface IHomePageProps {
  lang: Language;
  onViewAllArticles: () => void;
  onSelectPost: (slug: string) => void;
  onSelectProject: (slug: string) => void;
  onArticleTagClick?: (tag: string) => void;
  onProjectTagClick?: (tag: string) => void;
}

export interface INavbarProps {
  currentLang: Language;
  onLanguageChange: (lang: Language) => void;
  currentView?: ViewType;
  onNavigateSection?: (sectionId: string) => void;
  onNavigateToHomeTop?: () => void;
}

export interface INavLink {
  name: string;
  href: string;
  id: string;
}

export interface IHeroProps {
  lang: Language;
}

export interface IExperienceTimelineProps {
  lang: Language;
}

export interface ISkillsMatrixProps {
  lang: Language;
}

export interface IProjectsGridProps {
  lang: Language;
  onSelectProject?: (slug: string) => void;
  onTagClick?: (tag: string) => void;
}

export interface IContactSectionProps {
  lang: Language;
}

export interface IContactFormData {
  name: string;
  email: string;
  message: string;
}

export interface IFooterProps {
  lang: Language;
  onNavigateHome?: () => void;
}

export interface IArticlesSectionProps {
  lang: Language;
  onViewAllArticles?: () => void;
  onSelectPost?: (slug: string) => void;
  onTagClick?: (tag: string) => void;
}

export interface ICompactTagListProps {
  tags?: string[];
  activeTag?: string;
  onTagClick?: (tag: string) => void;
  size?: "sm" | "md" | "lg";
}

export interface IAllArticlesPageProps {
  lang: Language;
  category?: PostCategory;
  onBackToHome: () => void;
  onSelectPost: (slug: string) => void;
  onSearch: (query: string) => void;
  onTagClick: (tag: string) => void;
}

export interface IArticlesSidebarProps {
  lang: Language;
  category?: PostCategory;
  onSearch: (query: string) => void;
  onTagClick: (tag: string) => void;
  onPostClick: (slug: string) => void;
  activeTag?: string | null;
  activeQuery?: string;
}

export interface IArticleThumbnailProps {
  src?: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  iconSize?: "sm" | "md" | "lg";
  fallbackIcon?: string;
}

export interface IBreadcrumbItem {
  label: string;
  href?: string;
  onClick?: () => void;
  isCurrent?: boolean;
}

export interface IBreadcrumbProps {
  items: IBreadcrumbItem[];
  className?: string;
}

export interface IPostPageProps {
  article?: IArticleItem;
  category?: PostCategory;
  lang?: Language;
  onBackToArticles?: () => void;
  onBackToHome?: () => void;
  onBack?: () => void;
  onNavigateHome?: () => void;
  onNavigateToPost?: (slug: string) => void;
  onSearch?: (query: string) => void;
  onTagClick?: (tag: string) => void;
}

export interface IShareLink {
  name: string;
  icon: ReactNode;
  url: string;
  color: string;
  title?: string;
}

export interface ISearchResultsPageProps {
  lang: Language;
  category?: PostCategory;
  query?: string;
  tag?: string;
  onBackToHome: () => void;
  onBackToArticles: () => void;
  onSelectPost: (slug: string) => void;
  onSearch: (query: string) => void;
  onTagClick: (tag: string) => void;
}

export interface IErrorPageProps {
  lang?: Language;
  title?: string;
  subtitle?: string;
  backToListLabel?: string;
  error?: Error | null;
  errorInfo?: string | null;
  onBackToHome?: () => void;
  onBackToArticles?: () => void;
  onTryAgain?: () => void;
}

export interface IErrorBoundaryProps {
  children: ReactNode;
  lang?: Language;
}

export interface IErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
  errorInfo: string | null;
}

export interface IParticleMouseState {
  x: number;
  y: number;
  radius: number;
  active: boolean;
}
