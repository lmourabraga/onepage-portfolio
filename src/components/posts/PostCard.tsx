import React from "react";
import { DynamicIcon } from "@/components/common/DynamicIcon";
import { PostThumbnail } from "@/components/posts/PostThumbnail";
import { CompactTagList } from "@/components/posts/CompactTagList";
import { getPostCategoryMeta } from "@/data";
import type { IPostCardProps } from "@/interfaces";

const isExternalHref = (url: string): boolean => /^https?:\/\//i.test(url);

export const PostCard: React.FC<IPostCardProps> = ({
  post,
  category,
  variant = "featured",
  dateIcon,
  readIcon,
  readLabel,
  defaultBadge,
  fallbackIcon,
  animationDelayMs = 0,
  animateIn = false,
  onSelectPost,
  onTagClick,
}) => {
  const { postBaseHash, searchHashPrefix } = getPostCategoryMeta(category);
  const targetHref = post.link || `${postBaseHash}${post.slug}`;
  const external = Boolean(post.link && isExternalHref(post.link));
  const isCompact = variant === "compact";

  const handlePostClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!post.link && onSelectPost) {
      e.preventDefault();
      onSelectPost(post.slug);
    }
  };

  const handleTagSelect = (tag: string) => {
    if (onTagClick) {
      onTagClick(tag);
    } else {
      const separator = searchHashPrefix.includes("?") ? "&" : "?";
      window.location.hash = `${searchHashPrefix}${separator}tag=${encodeURIComponent(tag)}`;
    }
  };

  return (
    <article
      style={
        animateIn && animationDelayMs > 0
          ? { animationDelay: `${animationDelayMs}ms` }
          : undefined
      }
      className={`bg-slate-900/70 border border-slate-800 rounded-2xl ${
        isCompact ? "p-4 sm:p-5" : "p-6 sm:p-8"
      } flex flex-col justify-between hover:border-slate-700 transition-all shadow-xl group h-full backdrop-blur-sm ${
        animateIn ? "animate-post-card-in" : ""
      }`}
    >
      <div>
        <a
          href={targetHref}
          target={external ? "_blank" : undefined}
          rel={external ? "noopener noreferrer" : undefined}
          onClick={handlePostClick}
          className={`block relative ${
            isCompact ? "h-36 mb-4" : "h-44 mb-6"
          } w-full bg-slate-950 rounded-xl overflow-hidden border border-slate-800/80 group-hover:border-slate-700 transition-colors`}
        >
          <PostThumbnail
            src={post.image}
            alt={post.title}
            iconSize={isCompact ? "sm" : "md"}
            fallbackIcon={fallbackIcon}
          />
        </a>

        <div
          className={`flex items-center justify-between gap-2 ${
            isCompact ? "text-[11px] mb-3" : "text-xs mb-4"
          } text-slate-400`}
        >
          <div className="flex items-center gap-1.5 min-w-0">
            <DynamicIcon
              name={dateIcon}
              className="w-3.5 h-3.5 text-brand-500 shrink-0"
            />
            <span className="truncate">{post.date}</span>
          </div>
          <span
            className={`px-2.5 py-0.5 rounded-full bg-slate-800/80 text-brand-400 border border-slate-700/60 font-medium ${
              isCompact ? "text-[10px]" : "text-[11px]"
            } shrink-0`}
          >
            {post.category || defaultBadge}
          </span>
        </div>

        <h3
          className={`${
            isCompact
              ? "text-base sm:text-lg mb-2 leading-snug"
              : "text-xl mb-3"
          } font-bold text-white group-hover:text-brand-400 transition-colors line-clamp-2`}
        >
          <a
            href={targetHref}
            target={external ? "_blank" : undefined}
            rel={external ? "noopener noreferrer" : undefined}
            onClick={handlePostClick}
          >
            {post.title}
          </a>
        </h3>

        <p
          className={`text-slate-300 ${
            isCompact ? "text-xs sm:text-[13px] mb-4" : "text-sm mb-6"
          } leading-relaxed line-clamp-3`}
        >
          {post.excerpt || post.description}
        </p>
      </div>

      <div
        className={`${
          isCompact ? "pt-3 gap-2.5" : "pt-4 gap-3"
        } border-t border-slate-800/80 flex items-center justify-between`}
      >
        <CompactTagList
          tags={post.tags}
          onTagClick={handleTagSelect}
          size={isCompact ? "sm" : "md"}
        />
        <a
          href={targetHref}
          target={external ? "_blank" : undefined}
          rel={external ? "noopener noreferrer" : undefined}
          onClick={handlePostClick}
          className={`inline-flex items-center ${
            isCompact ? "gap-1 text-xs sm:text-sm" : "gap-1.5 text-sm"
          } text-brand-400 hover:text-brand-300 font-medium group-hover:translate-x-1 transition-transform shrink-0 whitespace-nowrap`}
        >
          <span>{readLabel}</span>
          <DynamicIcon
            name={readIcon}
            className={isCompact ? "w-3.5 h-3.5" : "w-4 h-4"}
          />
        </a>
      </div>
    </article>
  );
};
