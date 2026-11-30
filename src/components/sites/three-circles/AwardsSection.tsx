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
      <div className="mb-12">
        <span className="font-mono text-xs uppercase tracking-wider text-[#D93863] font-semibold">
          {t.awards.badge}
        </span>
        <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-[#21151A] tracking-tight mt-1">
          {t.awards.headline}
        </h2>
      </div>

      {/* Metric & Honors Table */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
        {/* Left Column: Number of honors */}
        <div className="md:col-span-4 flex flex-col justify-between bg-white rounded-3xl p-6 sm:p-8 border border-[#21151A]/10 shadow-sm">
          <span className="font-mono text-xs text-[#756369] uppercase tracking-wider">
            {t.awards.counterBadge}
          </span>
          <div className="font-heading font-extrabold text-5xl sm:text-6xl text-[#D93863] my-2">
            6+
          </div>
          <p className="font-sans font-bold text-sm text-[#21151A]">
            {t.awards.counterLabel}
          </p>

          <div className="mt-8 pt-6 border-t border-[#21151A]/10">
            <span className="font-mono text-xs text-[#756369] uppercase tracking-wider block mb-2">
              {t.awards.affiliationsTitle}
            </span>
            <div className="flex flex-wrap gap-1.5">
              {t.awards.affiliations.map((aff, idx) => (
                <span
                  key={idx}
                  className="px-2.5 py-1 bg-[#FFF0F3] text-[#21151A] rounded-lg text-xs font-medium border border-[#EF6F8E]/20"
                >
                  {aff}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Honors & Extracurricular Leadership */}
        <div className="md:col-span-8 flex flex-col gap-10">
          {/* Part A: Academic & Artistic Honors */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#21151A]/10 shadow-sm">
            <h3 className="font-heading font-bold text-lg sm:text-xl text-[#21151A] mb-4 pb-3 border-b border-[#21151A]/10">
              {t.awards.honorsTitle}
            </h3>
            <div className="divide-y divide-[#21151A]/10">
              {t.awards.honorsList.map((item, idx) => (
                <div
                  key={idx}
                  className="py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                >
                  <div>
                    <h4 className="font-heading font-bold text-sm sm:text-base text-[#21151A]">
                      {item.title}
                    </h4>
                    <p className="font-sans text-xs text-[#756369] mt-0.5">
                      {item.category}
                    </p>
                  </div>
                  <span className="font-mono text-xs font-semibold text-[#D93863] whitespace-nowrap self-start sm:self-auto px-2.5 py-1 bg-[#FFF0F3] rounded-lg">
                    {item.year}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Part B: Extracurricular Leadership Roles */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#21151A]/10 shadow-sm">
            <h3 className="font-heading font-bold text-lg sm:text-xl text-[#21151A] mb-4 pb-3 border-b border-[#21151A]/10">
              {t.awards.leadershipTitle}
            </h3>
            <div className="space-y-6">
              {t.awards.leadershipList.map((role, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-2xl bg-[#FFF6F8] border border-[#21151A]/5 flex flex-col gap-2"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <h4 className="font-heading font-bold text-sm sm:text-base text-[#21151A]">
                      {role.title}
                    </h4>
                    <span className="font-mono text-xs text-[#756369]">
                      {role.timeline}
                    </span>
                  </div>
                  <span className="text-xs font-bold text-[#D93863]">
                    {role.role}
                  </span>
                  <p className="font-sans text-xs text-[#756369] leading-relaxed">
                    {role.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
