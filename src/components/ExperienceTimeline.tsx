import React from "react";
import { DynamicIcon } from "@/components/DynamicIcon";
import { experienceData, resolveLocalizedText } from "@/data";
import { translations } from "@/data/translations";
import type { IExperienceTimelineProps } from "@/interfaces";

export const ExperienceTimeline: React.FC<IExperienceTimelineProps> = ({
  lang,
}) => {
  const t = translations[lang].experience;
  const periodIcon = experienceData.periodIcon || "Calendar";
  const locationIcon = experienceData.locationIcon || "MapPin";

  return (
    <section
      id="experience"
      className="py-24 bg-slate-900/30 border-t border-slate-800/50 backdrop-blur-[2px]"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            {t.title}
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">{t.subtitle}</p>
        </div>

        <div className="relative pl-24 sm:pl-32">
          <div className="absolute left-[40px] top-4 bottom-0 w-px bg-slate-800" />

          <div className="space-y-12">
            {experienceData.items.map((exp, index) => {
              const rawPeriod = resolveLocalizedText(exp.period, lang);
              const periodText = rawPeriod.replace(/\bPresent\b/gi, t.present);
              const startYear = periodText.match(/\d{4}/)?.[0] || periodText;
              const roleText = resolveLocalizedText(exp.role, lang);
              const companyText = resolveLocalizedText(exp.company, lang);
              const locationText = resolveLocalizedText(exp.location, lang);
              const descriptionText = resolveLocalizedText(
                exp.description,
                lang,
              );

              return (
                <div key={exp.id} className="relative group">
                  <div
                    className={`absolute -left-24 sm:-left-32 top-0 w-20 py-2 rounded-xl bg-slate-950 border text-xs font-bold flex items-center justify-center shadow-xl transition-colors z-10 ${
                      index === 0
                        ? "border-emerald-500 text-emerald-300 animate-pulse shadow-emerald-500/20"
                        : "border-slate-700 text-brand-400 group-hover:border-brand-500"
                    }`}
                  >
                    <span>{startYear}</span>
                  </div>

                  <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 sm:p-8 hover:border-slate-700 transition-all shadow-xl backdrop-blur-sm">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                      <div>
                        <h3 className="text-xl font-bold text-white">
                          {roleText}
                        </h3>
                        <p className="text-brand-400 font-medium text-lg">
                          {companyText}
                        </p>
                      </div>
                      <div className="flex flex-col sm:items-end gap-1 text-xs sm:text-sm text-slate-400">
                        <div className="flex items-center gap-1">
                          <DynamicIcon
                            name={periodIcon}
                            className="w-3.5 h-3.5 text-brand-500"
                          />
                          <span>{periodText}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <DynamicIcon
                            name={locationIcon}
                            className="w-3.5 h-3.5 text-brand-500"
                          />
                          <span>{locationText}</span>
                        </div>
                      </div>
                    </div>

                    <p className="text-slate-300 mb-6 leading-relaxed">
                      {descriptionText}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {exp.skills.map((skill, skillIdx) => {
                        const skillLabel = resolveLocalizedText(skill, lang);
                        return (
                          <span
                            key={`${exp.id}-skill-${skillIdx}-${skillLabel}`}
                            className="text-xs px-3 py-1 rounded-full bg-slate-800 text-slate-300 border border-slate-700/60"
                          >
                            {skillLabel}
                          </span>
                        );
                      })}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
