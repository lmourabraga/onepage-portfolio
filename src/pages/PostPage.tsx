import React, { useState, useEffect } from "react";
import { DynamicIcon } from "@/components/DynamicIcon";
import {
  generalData,
  articlesData,
  projectsData,
  resolveLocalizedText,
} from "@/data";
import { translations } from "@/data/translations";
import { Breadcrumb } from "@/components/Breadcrumb";
import { ArticleThumbnail } from "@/components/ArticleThumbnail";
import { ArticlesSidebar } from "@/components/ArticlesSidebar";
import { ErrorPage } from "@/pages/ErrorPage";
import type {
  IArticleComment,
  IArticleItem,
  IPostPageProps,
  IShareLink,
  PostCategory,
} from "@/interfaces";

const STORAGE_USER_KEY = "wp_comment_user_info";

const getCommentsStoragePrefix = (category: PostCategory): string =>
  category === "projects" ? "wp_comments_project_" : "wp_comments_post_";

const getStoredUserInfo = (): {
  name: string;
  email: string;
  website: string;
} => {
  try {
    const savedUser = localStorage.getItem(STORAGE_USER_KEY);
    if (savedUser) {
      const parsed = JSON.parse(savedUser) as {
        name?: string;
        email?: string;
        website?: string;
      };
      return {
        name: parsed.name || "",
        email: parsed.email || "",
        website: parsed.website || "",
      };
    }
  } catch {
    // Ignore localStorage errors
  }
  return { name: "", email: "", website: "" };
};

const getStoredComments = (
  category: PostCategory,
  article?: IArticleItem,
): IArticleComment[] => {
  if (!article) return [];
  try {
    const stored = localStorage.getItem(
      `${getCommentsStoragePrefix(category)}${article.slug}`,
    );
    if (stored) {
      return JSON.parse(stored) as IArticleComment[];
    }
  } catch {
    // Ignore localStorage errors
  }
  return article.comments || [];
};

export const PostPage: React.FC<IPostPageProps> = ({
  article,
  category = "articles",
  lang = "en",
  onBackToArticles,
  onBackToHome,
  onBack,
  onNavigateHome,
  onNavigateToPost = () => {},
  onSearch = () => {},
  onTagClick = () => {},
}) => {
  const handleBackArticles = onBackToArticles ?? onBack ?? (() => {});
  const handleBackHome = onBackToHome ?? onNavigateHome ?? (() => {});

  const isProjects = category === "projects";
  const tCommon = translations[lang].common || translations.en.common;
  const tPost = translations[lang].post;
  const tArticles = translations[lang].articles;
  const tProjects = translations[lang].projects;

  const [copied, setCopied] = useState(false);

  const initialUser = getStoredUserInfo();
  const [name, setName] = useState(initialUser.name);
  const [email, setEmail] = useState(initialUser.email);
  const [website, setWebsite] = useState(initialUser.website);
  const [saveInfo, setSaveInfo] = useState(true);
  const [commentText, setCommentText] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const postIdentityKey = `${category}:${article?.slug ?? ""}`;
  const [prevPostKey, setPrevPostKey] = useState(postIdentityKey);
  const [comments, setComments] = useState<IArticleComment[]>(() =>
    getStoredComments(category, article),
  );

  if (prevPostKey !== postIdentityKey) {
    setPrevPostKey(postIdentityKey);
    setComments(getStoredComments(category, article));
    setSubmitSuccess(false);
    setCommentText("");
  }

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [postIdentityKey]);

  const backButtonLabel = isProjects
    ? tProjects.backToList
    : tPost.backToArticles;
  const breadcrumbCategoryLabel = isProjects
    ? tProjects.breadcrumbLabel
    : tArticles.breadcrumbLabel;
  const badgeIcon = isProjects ? "FolderGit2" : "BookOpen";
  const fallbackIcon = isProjects ? "FolderGit2" : "Rss";
  const dateIcon = isProjects
    ? projectsData.dateIcon || "Calendar"
    : articlesData.dateIcon || "Calendar";
  const tagCloudLabel = isProjects
    ? tProjects.tagCloudTitle
    : tArticles.tagCloudTitle;
  const shareHeading = isProjects ? tProjects.shareTitle : tPost.shareTitle;
  const routeSegment = isProjects ? "project" : "post";

  if (!article) {
    return (
      <ErrorPage
        lang={lang}
        title={isProjects ? tProjects.notFoundTitle : tPost.notFoundTitle}
        subtitle={
          isProjects ? tProjects.notFoundSubtitle : tPost.notFoundSubtitle
        }
        backToListLabel={backButtonLabel}
        onBackToHome={handleBackHome}
        onBackToArticles={handleBackArticles}
      />
    );
  }

  const siteBaseUrl = (generalData.website || "https://lmourabraga.com").replace(
    /\/$/,
    "",
  );
  const currentUrl =
    typeof window !== "undefined"
      ? `${window.location.origin}${window.location.pathname}#/${routeSegment}/${article.slug}`
      : `${siteBaseUrl}/#/${routeSegment}/${article.slug}`;

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(currentUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !commentText.trim()) return;

    setIsSubmitting(true);

    try {
      if (saveInfo) {
        localStorage.setItem(
          STORAGE_USER_KEY,
          JSON.stringify({
            name: name.trim(),
            email: email.trim(),
            website: website.trim(),
          }),
        );
      } else {
        localStorage.removeItem(STORAGE_USER_KEY);
      }
    } catch {
      // Ignore localStorage errors
    }

    const newComment: IArticleComment = {
      id: Date.now().toString(),
      author: name.trim(),
      email: email.trim(),
      website: website.trim() || undefined,
      content: commentText.trim(),
      date: new Date().toLocaleDateString(
        lang === "pt" ? "pt-BR" : lang === "fr" ? "fr-FR" : "en-US",
        {
          year: "numeric",
          month: "short",
          day: "numeric",
        },
      ),
    };

    setTimeout(() => {
      const updatedComments = [newComment, ...comments];
      setComments(updatedComments);
      try {
        localStorage.setItem(
          `${getCommentsStoragePrefix(category)}${article.slug}`,
          JSON.stringify(updatedComments),
        );
      } catch {
        // Ignore localStorage errors
      }

      setCommentText("");
      setIsSubmitting(false);
      setSubmitSuccess(true);
      setTimeout(() => setSubmitSuccess(false), 6000);
    }, 400);
  };

  const encodedUrl = encodeURIComponent(currentUrl);
  const encodedTitle = encodeURIComponent(article.title);

  const sharePlatformsSource = isProjects
    ? projectsData.sharePlatforms || articlesData.sharePlatforms
    : articlesData.sharePlatforms;

  const shareLinks: IShareLink[] = (sharePlatformsSource || [])
    .filter((platform) => platform.enabled !== false)
    .map((platform) => ({
      name: platform.name,
      icon: <DynamicIcon name={platform.icon} className="w-4 h-4" />,
      url: platform.urlTemplate
        .replace(/\{url\}/g, encodedUrl)
        .replace(/\{title\}/g, encodedTitle),
      color: platform.hoverClass,
      title:
        resolveLocalizedText(platform.title, lang) ||
        tPost.shareOn.replace("{platform}", platform.name),
    }));

  return (
    <div className="py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-center justify-between flex-wrap gap-4">
          <button
            type="button"
            onClick={handleBackArticles}
            className="inline-flex items-center justify-center gap-2 py-2 px-4 rounded-xl bg-slate-800 border border-slate-700 text-slate-200 hover:text-white hover:bg-slate-700 transition-colors cursor-pointer shadow-lg text-xs font-medium group"
          >
            <DynamicIcon
              name="ArrowLeft"
              className="w-3.5 h-3.5 text-brand-400 group-hover:-translate-x-1 transition-transform"
            />
            <span>{backButtonLabel}</span>
          </button>

          <Breadcrumb
            items={[
              { label: tCommon.home, onClick: handleBackHome },
              { label: breadcrumbCategoryLabel, onClick: handleBackArticles },
              { label: article.title, isCurrent: true },
            ]}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 lg:gap-10 items-stretch">
          <article className="lg:col-span-3 space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-400 text-xs font-medium">
                <DynamicIcon name={badgeIcon} className="w-3.5 h-3.5" />
                <span>
                  {article.category ||
                    (isProjects ? tProjects.badge : tArticles.categoryBadge)}
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
                {article.title}
              </h1>

              <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm text-slate-400 pt-1 pb-4 border-b border-slate-800">
                <div className="flex items-center gap-1.5">
                  <DynamicIcon
                    name={dateIcon}
                    className="w-4 h-4 text-brand-500 shrink-0"
                  />
                  <span>{article.date}</span>
                </div>

                {article.readTime && (
                  <>
                    <span className="text-slate-600 select-none">•</span>
                    <div className="flex items-center gap-1.5">
                      <DynamicIcon
                        name="Clock"
                        className="w-4 h-4 text-brand-400 shrink-0"
                      />
                      <span>{article.readTime}</span>
                    </div>
                  </>
                )}

                {article.author && (
                  <>
                    <span className="text-slate-600 select-none">•</span>
                    <div className="flex items-center gap-1.5 text-slate-300">
                      <DynamicIcon
                        name="User"
                        className="w-4 h-4 text-brand-400 shrink-0"
                      />
                      <span>{article.author}</span>
                    </div>
                  </>
                )}
              </div>
            </div>

            <div className="relative w-full rounded-2xl overflow-hidden bg-slate-950 border border-slate-800 shadow-2xl max-h-[460px] flex items-center justify-center">
              <ArticleThumbnail
                src={article.image}
                alt={article.title}
                className="w-full h-full object-cover max-h-115"
                containerClassName="w-full h-full min-h-[260px] sm:min-h-[380px] max-h-[460px] relative overflow-hidden flex items-center justify-center bg-slate-950"
                iconSize="lg"
                fallbackIcon={fallbackIcon}
              />
            </div>

            <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-6 sm:p-10 shadow-xl backdrop-blur-sm">
              {article.content ? (
                <div
                  className="prose prose-invert max-w-none text-slate-300 leading-relaxed space-y-4"
                  dangerouslySetInnerHTML={{ __html: article.content }}
                />
              ) : (
                <div className="space-y-4 text-slate-300 leading-relaxed">
                  <p className="text-lg text-slate-200">{article.excerpt}</p>
                </div>
              )}

              {article.tags && article.tags.length > 0 && (
                <div className="mt-10 pt-6 border-t border-slate-800 flex flex-wrap items-center gap-2">
                  <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-400 mr-2">
                    <DynamicIcon
                      name="Tag"
                      className="w-3.5 h-3.5 text-brand-400"
                    />
                    <span>{tagCloudLabel}</span>
                  </div>
                  {article.tags.map((tag) => (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => onTagClick(tag)}
                      className="text-xs px-3 py-1.5 rounded-full bg-slate-800 text-slate-300 border border-slate-700/60 hover:border-brand-500 hover:text-white hover:bg-brand-500/10 transition-colors cursor-pointer"
                    >
                      #{tag}
                    </button>
                  ))}
                </div>
              )}

              <div className="mt-8 pt-6 border-t border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-2 text-sm font-semibold text-white">
                  <DynamicIcon name="Share2" className="w-4 h-4 text-brand-400" />
                  <span>{shareHeading}</span>
                </div>

                <div className="flex items-center flex-wrap gap-2">
                  {shareLinks.map((share) => {
                    const external = /^https?:\/\//i.test(share.url);
                    return (
                      <a
                        key={share.name}
                        href={share.url}
                        target={external ? "_blank" : undefined}
                        rel={external ? "noopener noreferrer" : undefined}
                        title={share.title || `Share on ${share.name}`}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 border border-slate-700 text-xs text-slate-200 hover:text-white hover:bg-slate-700 transition-colors ${share.color}`}
                      >
                        {share.icon}
                        <span className="hidden sm:inline">{share.name}</span>
                      </a>
                    );
                  })}

                  <button
                    type="button"
                    onClick={handleCopyLink}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-medium transition-colors cursor-pointer ${
                      copied
                        ? "bg-emerald-500/20 border-emerald-500/50 text-emerald-300"
                        : "bg-slate-800 border-slate-700 text-slate-200 hover:text-white hover:bg-slate-700"
                    }`}
                  >
                    <DynamicIcon
                      name={copied ? "Check" : "Copy"}
                      className={`w-3.5 h-3.5 ${copied ? "text-emerald-400" : ""}`}
                    />
                    <span>{copied ? tPost.copied : tPost.copyLink}</span>
                  </button>
                </div>
              </div>
            </div>

            <section
              id="comments"
              className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-6 sm:p-10 shadow-xl backdrop-blur-sm space-y-8"
            >
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2.5 mb-2">
                  <DynamicIcon
                    name="MessageSquare"
                    className="w-5 h-5 text-brand-400"
                  />
                  <span>{tPost.commentsTitle}</span>
                </h3>
                <p className="text-xs sm:text-sm text-slate-400">
                  {tPost.commentsSubtitle}
                </p>
              </div>

              {submitSuccess && (
                <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-sm flex items-center gap-2.5">
                  <DynamicIcon
                    name="Check"
                    className="w-4 h-4 text-emerald-400 shrink-0"
                  />
                  <span>{tPost.commentSuccess}</span>
                </div>
              )}

              <form onSubmit={handleCommentSubmit} className="space-y-5">
                <div>
                  <label
                    htmlFor="comment"
                    className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2"
                  >
                    {tPost.commentLabel}{" "}
                    <span className="text-brand-400">*</span>
                  </label>
                  <textarea
                    id="comment"
                    rows={5}
                    required
                    value={commentText}
                    onChange={(e) => setCommentText(e.target.value)}
                    placeholder={tPost.commentPlaceholder}
                    className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-700/80 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-all resize-y"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label
                      htmlFor="comment-name"
                      className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2"
                    >
                      {tPost.nameLabel}{" "}
                      <span className="text-brand-400">*</span>
                    </label>
                    <input
                      type="text"
                      id="comment-name"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={tPost.namePlaceholder}
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-700/80 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-all"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="comment-email"
                      className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2"
                    >
                      {tPost.emailLabel}{" "}
                      <span className="text-brand-400">*</span>
                    </label>
                    <input
                      type="email"
                      id="comment-email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={tPost.emailPlaceholder}
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-700/80 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-all"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="comment-website"
                      className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2"
                    >
                      {tPost.websiteLabel}
                    </label>
                    <input
                      type="url"
                      id="comment-website"
                      value={website}
                      onChange={(e) => setWebsite(e.target.value)}
                      placeholder={tPost.websitePlaceholder}
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-700/80 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-all"
                    />
                  </div>
                </div>

                <div className="flex items-start gap-3 pt-1">
                  <input
                    type="checkbox"
                    id="wp-comment-cookies-consent"
                    checked={saveInfo}
                    onChange={(e) => setSaveInfo(e.target.checked)}
                    className="mt-1 h-4 w-4 rounded border-slate-700 bg-slate-950 text-brand-500 focus:ring-brand-500 focus:ring-offset-slate-900 cursor-pointer"
                  />
                  <label
                    htmlFor="wp-comment-cookies-consent"
                    className="text-xs text-slate-400 leading-normal cursor-pointer select-none"
                  >
                    {tPost.saveInfo}
                  </label>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex items-center justify-center gap-2 py-3 px-6 rounded-xl bg-slate-800 border border-slate-700 text-slate-200 hover:text-white hover:bg-slate-700 disabled:opacity-60 disabled:cursor-not-allowed transition-colors cursor-pointer shadow-lg font-medium"
                  >
                    <span>
                      {isSubmitting ? tPost.submitting : tPost.submitComment}
                    </span>
                    <DynamicIcon name="Send" className="w-4 h-4" />
                  </button>
                </div>
              </form>

              {comments.length > 0 && (
                <div className="mt-12 pt-8 border-t border-slate-800 space-y-4">
                  <h4 className="text-sm font-bold uppercase tracking-wider text-slate-400">
                    {tPost.commentsListTitle} ({comments.length})
                  </h4>
                  <div className="space-y-4">
                    {comments.map((comm) => (
                      <div
                        key={comm.id}
                        className="p-4 rounded-xl bg-slate-950/70 border border-slate-800/80 space-y-2"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <div className="w-7 h-7 rounded-full bg-brand-500/20 text-brand-400 flex items-center justify-center font-bold text-xs uppercase border border-brand-500/30">
                              {comm.author.charAt(0)}
                            </div>
                            <div>
                              <span className="text-sm font-semibold text-white">
                                {comm.website ? (
                                  <a
                                    href={comm.website}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="hover:text-brand-400 transition-colors"
                                  >
                                    {comm.author}
                                  </a>
                                ) : (
                                  comm.author
                                )}
                              </span>
                            </div>
                          </div>
                          <span className="text-[11px] text-slate-500">
                            {comm.date}
                          </span>
                        </div>
                        <p className="text-sm text-slate-300 leading-relaxed pl-9">
                          {comm.content}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </section>
          </article>

          <div className="lg:col-span-1">
            <ArticlesSidebar
              lang={lang}
              category={category}
              onSearch={onSearch}
              onTagClick={onTagClick}
              onPostClick={onNavigateToPost}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
