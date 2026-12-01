"use client";

import React from "react";
import { ImagePlaceholder } from "./ImagePlaceholder";
import { useLanguage } from "@/context/LanguageContext";
import { translations } from "@/lib/translations";

export function ServicesSection() {
  const { language } = useLanguage();
  const t = translations[language];

  return (
    <section id="artistic-works-section" className="w-full py-16 md:py-24 scroll-mt-20">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
        <div>
          <span className="font-mono text-xs uppercase tracking-wider text-[#D93863] font-semibold">
            {t.services.badge}
          </span>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-[#21151A] tracking-tight mt-1">
            {t.services.headline}
          </h2>
        </div>
        <p className="font-sans text-xs sm:text-sm text-[#756369] max-w-sm">
          {t.services.subhead}
        </p>
      </div>

      {/* 2x2 Grid of Artistic Works */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {t.services.works.map((work) => (
          <div
            key={work.id}
            className="bg-white rounded-3xl p-6 sm:p-7 flex flex-col justify-between border border-[#21151A]/10 shadow-sm hover:shadow-md transition-all group"
          >
            <div>
              {/* Media Frame Placeholder */}
              <div className="mb-5">
                <ImagePlaceholder
                  slotKey={`art_${work.id}`}
                  label={work.imageLabel}
                  sublabel={`[${t.common.waitingPhoto}]`}
                  aspect="aspect-[16/10]"
                  height="h-44 sm:h-52"
                  className="w-full"
                />
              </div>

              {/* Title & Role */}
              <div className="space-y-1">
                <div className="flex items-center justify-between text-xs text-[#756369] font-mono">
                  <span>{work.timeline}</span>
                  <span className="text-[#D93863] font-semibold">{work.role}</span>
                </div>
                <h3 className="font-heading font-bold text-lg sm:text-xl text-[#21151A] group-hover:text-[#D93863] transition-colors pt-1">
                  {work.title}
                </h3>
              </div>

              {/* Bullet Details */}
              <ul className="mt-4 space-y-2 text-xs sm:text-sm text-[#756369] leading-relaxed">
                {work.details.map((detail, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#EF6F8E] mt-1.5 flex-shrink-0"></span>
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Bottom: Tags & Reflection Prompt */}
            <div className="mt-6 pt-4 border-t border-[#21151A]/10 space-y-3">
              {work.reflectionPrompt && (
                <div className="p-3 bg-[#FFF0F3] rounded-xl text-xs text-[#756369] italic border border-dashed border-[#EF6F8E]/30 leading-relaxed">
                  <span className="font-bold text-[#D93863] not-italic block mb-0.5">
                    {language === "vi" ? "Góc nhìn phản tư:" : "Reflective Insight:"}
                  </span>
                  &ldquo;{work.reflectionPrompt}&rdquo;
                </div>
              )}

              <div className="flex flex-wrap gap-1.5">
                {work.tags.map((tag, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 py-1 bg-[#FFF6F8] rounded-lg text-[11px] font-medium text-[#756369] border border-[#21151A]/5"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
