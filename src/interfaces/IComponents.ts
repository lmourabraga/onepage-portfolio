import type { ReactNode } from "react";
import type {
  Language,
  PostCategory,
  PostListingType,
  SectionId,
  ViewType,
} from "@/interfaces/ICommon";
import type { IPostItem } from "@/interfaces/IPost";

export interface IOnepageSectionProps {
  id: SectionId;
  lang: Language;
  title?: boolean;
  subtitle?: boolean;
  className?: string;
  containerClassName?: string;
  children: ReactNode;
}

export interface IHomePageProps {
  lang: Language;
  onViewAllArticles: () => void;
  onViewAllProjects?: () => void;
  onSelectArticle: (slug: string) => void;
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

export interface IAboutSectionProps {
  lang: Language;
}

export interface IExperienceSectionProps {
  lang: Language;
}

export interface ISkillsSectionProps {
  lang: Language;
}

export interface IPostsSectionProps {
  lang: Language;
  category: PostCategory;
  listingType: PostListingType;
  onSelectPost?: (slug: string) => void;
  onTagClick?: (tag: string) => void;
  onViewAll?: () => void;
}

export interface IPostCardProps {
  post: IPostItem;
  category: PostCategory;
  variant?: "compact" | "featured";
  dateIcon: string;
  readIcon: string;
  readLabel: string;
  defaultBadge: string;
  fallbackIcon: string;
  animationDelayMs?: number;
  animateIn?: boolean;
  onSelectPost?: (slug: string) => void;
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

export interface ICompactTagListProps {
  tags?: string[];
  activeTag?: string;
  onTagClick?: (tag: string) => void;
  size?: "sm" | "md" | "lg";
}

export interface IAllPostsPageProps {
  lang: Language;
  category?: PostCategory;
  onBackToHome: () => void;
  onSelectPost: (slug: string) => void;
  onSearch: (query: string) => void;
  onTagClick: (tag: string) => void;
}

export interface IPostsSidebarProps {
  lang: Language;
  category?: PostCategory;
  onSearch: (query: string) => void;
  onTagClick: (tag: string) => void;
  onPostClick: (slug: string) => void;
  activeTag?: string | null;
  activeQuery?: string;
}

export interface IPostThumbnailProps {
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
  post?: IPostItem;
  category?: PostCategory;
  lang?: Language;
  onBackToPosts?: () => void;
  onBackToHome?: () => void;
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
  onBackToPosts: () => void;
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
  onBackToPosts?: () => void;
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
