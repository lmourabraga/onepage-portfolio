import React, { useState } from "react";
import { DynamicIcon } from "@/components/DynamicIcon";
import type { IArticleThumbnailProps } from "@/interfaces";

const ICON_SIZES = {
  sm: { box: "w-8 h-8 rounded-lg", icon: "w-4 h-4" },
  md: { box: "w-12 h-12 rounded-xl", icon: "w-5 h-5" },
  lg: { box: "w-14 h-14 rounded-2xl", icon: "w-6 h-6" },
} as const;

export const ArticleThumbnail: React.FC<IArticleThumbnailProps> = ({
  src,
  alt,
  className = "w-full h-full object-cover group-hover:scale-105 transition-transform duration-500",
  containerClassName = "w-full h-full relative overflow-hidden flex items-center justify-center bg-slate-950",
  iconSize = "md",
  fallbackIcon = "Rss",
}) => {
  const [hasError, setHasError] = useState(false);
  const currentSize = ICON_SIZES[iconSize] || ICON_SIZES.md;

  if (!src || hasError) {
    return (
      <div className={containerClassName}>
        <div className="absolute inset-0 bg-gradient-to-br from-brand-500/10 via-slate-950 to-emerald-500/10 flex items-center justify-center group-hover:scale-105 transition-transform duration-500">
          <div
            className={`${currentSize.box} bg-slate-900 border border-slate-800 flex items-center justify-center text-brand-400 shadow-inner`}
          >
            <DynamicIcon name={fallbackIcon} className={currentSize.icon} />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={containerClassName}>
      <img
        src={src}
        alt={alt}
        onError={() => setHasError(true)}
        className={className}
        loading="lazy"
      />
    </div>
  );
};
