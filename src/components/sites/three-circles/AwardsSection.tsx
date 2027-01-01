"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import { translations } from "@/lib/translations";

export function AwardsSection() {
  const { language } = useLanguage();
  const t = translations[language];

  return (
    <section id="honors-section" className="w-full py-16 md:py-24 scroll-mt-20">
      {/* Section Header */}
      <div className="mb-10">
        <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-[#21151A] tracking-tight">
          {t.awards.headlinePart1}
          <span className="text-[#D93863]">{t.awards.headlineHighlight}</span>
        </h2>
      </div>

      <div className="flex flex-col gap-8">
        {/* Part A: Honors Editorial Table (Image 1 Layout in Brand Pink Palette) */}
        <div className="bg-white rounded-3xl p-6 sm:p-9 border border-[#EF6F8E]/20 shadow-sm">
          {/* Table Top Summary Row */}
          <div className="flex flex-wrap items-end justify-between gap-4 pb-6">
            <div>
              <span className="font-sans text-xs font-medium text-[#756369] block">
                {t.awards.counterLabel}
              </span>
              <div className="font-heading font-extrabold text-4xl sm:text-5xl text-[#D93863] leading-none mt-1.5">
                6+
              </div>
            </div>

            <div className="flex items-center gap-2 font-mono text-xs font-bold text-[#D93863]">
              <span className="px-3 py-1 rounded-lg bg-[#FFF0F3] border border-[#EF6F8E]/25">
                2022
              </span>
              <span className="text-[#756369]">–</span>
              <span className="px-3 py-1 rounded-lg bg-[#FFF0F3] border border-[#EF6F8E]/25">
                2026
              </span>
            </div>
          </div>

          {/* 3-Column Dashed-Divider Table */}
          <div className="border-y border-dashed border-[#D4BAC2] divide-y divide-dashed divide-[#D4BAC2]">
            {t.awards.honorsList.map((item, idx) => (
              <div
                key={idx}
                className="grid grid-cols-1 md:grid-cols-12 gap-1.5 md:gap-6 items-baseline py-4 px-2 -mx-2 rounded-xl hover:bg-[#FFF0F3]/60 transition-colors"
              >
                <div className="md:col-span-5 font-heading font-bold text-sm sm:text-[15px] text-[#21151A] leading-snug">
                  {item.title}
                </div>
                <div className="md:col-span-5 font-sans text-xs sm:text-sm text-[#756369] leading-snug">
                  {item.category}
                </div>
                <div className="md:col-span-2 md:text-right font-mono text-xs font-semibold text-[#D93863] whitespace-nowrap pt-0.5 md:pt-0">
                  {item.year}
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Rosy Pink Affiliations Infinite Marquee (borderless) */}
          <div className="mt-6 bg-[#FFF0F3] rounded-2xl py-3.5 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
            <div className="animate-awards-marquee">
              {[0, 1].map((dupIdx) => (
                <div
                  key={dupIdx}
                  aria-hidden={dupIdx === 1}
                  className="flex items-center gap-8 pr-8 flex-shrink-0"
                >
                  {t.awards.affiliations.map((aff, idx) => (
                    <span
                      key={`${dupIdx}-${idx}`}
                      className="inline-flex items-center gap-2 font-heading font-bold text-xs sm:text-sm text-[#21151A]/85 whitespace-nowrap"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#EF6F8E] flex-shrink-0" />
                      <span>{aff}</span>
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Part B: Extracurricular Roles & Leadership (Matching Editorial Pink Table) */}
        <div className="bg-white rounded-3xl p-6 sm:p-9 border border-[#EF6F8E]/20 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-5">
            <h3 className="font-heading font-bold text-lg sm:text-xl text-[#21151A]">
              {t.awards.leadershipTitlePart1}
              <span className="text-[#D93863]">{t.awards.leadershipTitleHighlight}</span>
            </h3>
            <span className="px-3 py-1 rounded-lg bg-[#FFF0F3] border border-[#EF6F8E]/25 font-mono text-xs font-bold text-[#D93863]">
              2024 – {language === "vi" ? "Hiện tại" : "Present"}
            </span>
          </div>

          <div className="border-y border-dashed border-[#D4BAC2] divide-y divide-dashed divide-[#D4BAC2]">
            {t.awards.leadershipList.map((role, idx) => (
              <div
                key={idx}
                className="grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 items-start py-4 px-2 -mx-2 rounded-xl hover:bg-[#FFF0F3]/60 transition-colors"
              >
                <div className="md:col-span-4 space-y-0.5">
                  <h4 className="font-heading font-bold text-sm sm:text-[15px] text-[#21151A] leading-snug">
                    {role.title}
                  </h4>
                  <span className="block font-sans text-xs font-semibold text-[#D93863]">
                    {role.role}
                  </span>
                </div>

                <p className="md:col-span-6 font-sans text-xs sm:text-sm text-[#756369] leading-relaxed">
                  {role.description}
                </p>

                <div className="md:col-span-2 md:text-right font-mono text-xs font-semibold text-[#D93863] whitespace-nowrap">
                  {role.timeline}
                </div>
              </div>
            ))}
          </div>

          {/* Languages & Core Skills */}
          <div className="mt-6 pt-5 border-t border-[#21151A]/10 flex flex-col gap-3">
            <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-3 text-xs sm:text-sm">
              <span className="font-heading font-bold text-[#21151A]">
                {t.awards.languagesLabel}
              </span>
              <span className="font-sans text-[#756369]">
                {t.awards.languagesValue}
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-heading font-bold text-xs sm:text-sm text-[#21151A] mr-1">
                {t.awards.coreSkillsLabel}
              </span>
              {t.awards.coreSkills.map((skill, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1 bg-[#FFF0F3] text-[#21151A] text-xs font-semibold rounded-xl border border-[#EF6F8E]/20"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
