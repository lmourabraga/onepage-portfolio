import React, { useState } from "react";
import { DynamicIcon } from "@/components/common/DynamicIcon";
import { isSectionEnabled } from "@/data";
import { translations } from "@/data/translations";
import type { IErrorPageProps } from "@/interfaces";

export const ErrorPage: React.FC<IErrorPageProps> = ({
  lang = "en",
  title,
  subtitle,
  backToListLabel,
  error,
  errorInfo,
  onBackToHome,
  onBackToPosts,
  onTryAgain,
}) => {
  const tError = translations[lang]?.error || translations.en.error;
  const [showDetails, setShowDetails] = useState(false);
  const showBackToList = Boolean(onBackToPosts) || isSectionEnabled("articles");

  const handleReload = () => {
    if (onTryAgain) {
      onTryAgain();
    } else {
      window.location.reload();
    }
  };

  const handleGoHome = () => {
    if (onBackToHome) {
      onBackToHome();
    } else {
      window.location.hash = "";
      window.location.href = import.meta.env.BASE_URL || "./";
    }
  };

  const handleGoPosts = () => {
    if (onBackToPosts) {
      onBackToPosts();
    } else {
      window.location.hash = "#all-articles";
    }
  };

  return (
    <div className="min-h-[75vh] flex items-center justify-center py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-xl w-full text-center space-y-8">
        <div className="relative inline-flex items-center justify-center">
          <div className="absolute inset-0 rounded-full bg-red-500/20 blur-xl animate-pulse" />
          <div className="relative w-20 h-20 rounded-2xl bg-slate-900 border border-red-500/30 flex items-center justify-center text-red-400 shadow-2xl">
            <DynamicIcon name="AlertTriangle" className="w-10 h-10" />
          </div>
        </div>

        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-semibold tracking-wider uppercase">
            <span>{tError.badge}</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            {title || tError.title}
          </h1>

          <p className="text-slate-400 text-base leading-relaxed max-w-md mx-auto">
            {subtitle || tError.subtitle}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={handleGoHome}
            className="inline-flex items-center justify-center gap-2 py-3 px-6 rounded-xl bg-slate-800 border border-slate-700 text-slate-200 hover:text-white hover:bg-slate-700 transition-colors cursor-pointer shadow-lg font-medium text-sm"
          >
            <DynamicIcon name="Home" className="w-4 h-4 text-brand-400" />
            <span>{tError.backHome}</span>
          </button>

          {showBackToList && (
            <button
              type="button"
              onClick={handleGoPosts}
              className="inline-flex items-center justify-center gap-2 py-3 px-6 rounded-xl bg-slate-800 border border-slate-700 text-slate-200 hover:text-white hover:bg-slate-700 transition-colors cursor-pointer shadow-lg font-medium text-sm"
            >
              <DynamicIcon name="BookOpen" className="w-4 h-4 text-brand-400" />
              <span>{backToListLabel || tError.backToPosts}</span>
            </button>
          )}

          <button
            type="button"
            onClick={handleReload}
            className="inline-flex items-center justify-center gap-2 py-3 px-6 rounded-xl bg-slate-800 border border-slate-700 text-slate-200 hover:text-white hover:bg-slate-700 transition-colors cursor-pointer shadow-lg font-medium text-sm"
          >
            <DynamicIcon name="RotateCcw" className="w-4 h-4 text-brand-400" />
            <span>{tError.tryAgain}</span>
          </button>
        </div>

        {(error || errorInfo) && (
          <div className="pt-6 border-t border-slate-800/80 text-left">
            <button
              type="button"
              onClick={() => setShowDetails((prev) => !prev)}
              className="inline-flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-300 transition-colors mx-auto cursor-pointer"
            >
              <span>{tError.diagnostics}</span>
              <DynamicIcon
                name={showDetails ? "ChevronUp" : "ChevronDown"}
                className="w-3.5 h-3.5"
              />
            </button>

            {showDetails && (
              <div className="mt-4 p-4 rounded-xl bg-slate-950 border border-red-500/20 font-mono text-xs text-red-300 overflow-x-auto space-y-2 text-left">
                {error && <p className="font-bold">{error.toString()}</p>}
                {errorInfo && (
                  <pre className="text-[11px] text-slate-400 whitespace-pre-wrap">
                    {errorInfo}
                  </pre>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
