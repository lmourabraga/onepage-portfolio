import React, { useState, useMemo } from "react";
import { DynamicIcon } from "@/components/DynamicIcon";
import {
  generalData,
  contactData,
  getContactSocialProfiles,
  resolveLocalizedText,
} from "@/data";
import { translations } from "@/data/translations";
import type { IContactSectionProps, IContactFormData } from "@/interfaces";

const isExternalHref = (url: string): boolean => /^https?:\/\//i.test(url);

export const ContactSection: React.FC<IContactSectionProps> = ({ lang }) => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState<IContactFormData>({
    name: "",
    email: "",
    message: "",
  });
  const t = translations[lang].contact;

  const contactSocials = useMemo(() => getContactSocialProfiles(), []);

  const emailIcon = contactData.emailIcon || "Mail";
  const locationIcon = contactData.locationIcon || "MapPin";
  const submitIcon = contactData.submitIcon || "Send";
  const successIcon = contactData.successIcon || "CheckCircle2";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      className="py-24 bg-slate-900/50 border-t border-slate-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            {t.title}
          </h2>
          <p className="text-slate-400">{t.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-5xl mx-auto items-start">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 shadow-xl space-y-8">
            <h3 className="text-2xl font-bold text-white">{t.infoTitle}</h3>

            <div className="space-y-6 text-slate-300">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-brand-500/10 border border-brand-500/20 flex items-center justify-center text-brand-400 shrink-0">
                  <DynamicIcon name={emailIcon} className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-slate-400 font-medium">
                    {t.emailMe}
                  </p>
                  <a
                    href={`mailto:${generalData.email}`}
                    className="text-white font-semibold hover:text-brand-400 transition-colors"
                  >
                    {generalData.email}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-brand-500/10 border border-brand-500/20 flex items-center justify-center text-brand-400 shrink-0">
                  <DynamicIcon name={locationIcon} className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-slate-400 font-medium">
                    {t.location}
                  </p>
                  <p className="text-white font-semibold">
                    {resolveLocalizedText(generalData.location, lang)}
                  </p>
                </div>
              </div>
            </div>

            {contactSocials.length > 0 && (
              <div className="pt-6 border-t border-slate-800">
                <p className="text-xs text-slate-400 mb-4 font-medium uppercase tracking-wider">
                  {t.socialProfiles}
                </p>
                <div className="flex items-center flex-wrap gap-4">
                  {contactSocials.map((social) => {
                    const external = isExternalHref(social.url);
                    return (
                      <a
                        key={social.id}
                        href={social.url}
                        target={external ? "_blank" : undefined}
                        rel={external ? "noopener noreferrer" : undefined}
                        className="w-10 h-10 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-300 hover:text-white hover:bg-slate-700 transition-colors"
                        aria-label={social.name}
                      >
                        <DynamicIcon name={social.icon} className="w-5 h-5" />
                      </a>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 shadow-xl">
            {submitted ? (
              <div className="text-center py-12 space-y-4">
                <div className="w-16 h-16 bg-brand-500/10 border border-brand-500/20 rounded-full flex items-center justify-center text-brand-400 mx-auto">
                  <DynamicIcon name={successIcon} className="w-8 h-8" />
                </div>
                <h4 className="text-2xl font-bold text-white">
                  {t.successTitle}
                </h4>
                <p className="text-slate-300">
                  {t.successText.replace("{name}", generalData.name)}
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <h3 className="text-2xl font-bold text-white mb-2">
                  {t.sendMessageTitle}
                </h3>

                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-slate-300 mb-2"
                  >
                    {t.nameLabel}
                  </label>
                  <input
                    type="text"
                    id="name"
                    required
                    value={formData.name}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, name: e.target.value }))
                    }
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-brand-500 transition-colors"
                    placeholder={t.namePlaceholder}
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-slate-300 mb-2"
                  >
                    {t.emailLabel}
                  </label>
                  <input
                    type="email"
                    id="email"
                    required
                    value={formData.email}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        email: e.target.value,
                      }))
                    }
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-brand-500 transition-colors"
                    placeholder={t.emailPlaceholder}
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-slate-300 mb-2"
                  >
                    {t.messageLabel}
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        message: e.target.value,
                      }))
                    }
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-brand-500 transition-colors resize-none"
                    placeholder={t.messagePlaceholder.replace(
                      "{name}",
                      generalData.name,
                    )}
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-6 rounded-xl bg-slate-800 border border-slate-700 text-slate-200 hover:text-white hover:bg-slate-700 transition-colors cursor-pointer shadow-lg font-medium"
                >
                  <span>{t.sendButton}</span>
                  <DynamicIcon name={submitIcon} className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
