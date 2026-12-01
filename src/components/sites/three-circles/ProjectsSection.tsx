"use client";

import React, { useEffect, useState } from "react";
import { ImagePlaceholder } from "./ImagePlaceholder";
import { useLanguage } from "@/context/LanguageContext";
import { translations } from "@/lib/translations";
import { SHOW_PENDING_CONTENT } from "@/lib/site-config";

export function ProjectsSection() {
  const { language } = useLanguage();
  const t = translations[language];

  const [selectedProjectId, setSelectedProjectId] = useState<"hshk" | "advisor">("hshk");

  useEffect(() => {
    const handleSelectTab = (event: Event) => {
      const customEvent = event as CustomEvent<{ tab?: "hshk" | "advisor" }>;
      if (customEvent.detail?.tab === "hshk" || customEvent.detail?.tab === "advisor") {
        setSelectedProjectId(customEvent.detail.tab);
      }
    };
    window.addEventListener("three-circles:select-project-tab", handleSelectTab);
    return () => window.removeEventListener("three-circles:select-project-tab", handleSelectTab);
  }, []);

  const project = selectedProjectId === "hshk" ? t.projects.hshk : t.projects.advisor;

  return (
    <section
      id="education-impact-section"
      data-project-tab={selectedProjectId}
      className="w-full py-12 md:py-20 scroll-mt-20"
    >
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-[#21151A] tracking-tight">
            {t.projects.headlinePart1}
            <span className="text-[#D93863]">{t.projects.headlineHighlight}</span>
          </h2>
        </div>

        {/* Project Selector Tabs */}
        <div className="flex items-center gap-2 bg-white/70 p-1.5 rounded-2xl border border-[#21151A]/10 self-start sm:self-auto">
          <button
            onClick={() => setSelectedProjectId("hshk")}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
              selectedProjectId === "hshk"
                ? "bg-[#EF6F8E] text-white shadow-sm"
                : "text-[#756369] hover:text-[#21151A] hover:bg-black/5"
            }`}
          >
            {t.projects.tabHshk}
          </button>
          <button
            onClick={() => setSelectedProjectId("advisor")}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
              selectedProjectId === "advisor"
                ? "bg-[#EF6F8E] text-white shadow-sm"
                : "text-[#756369] hover:text-[#21151A] hover:bg-black/5"
            }`}
          >
            {t.projects.tabAdvisor}
          </button>
        </div>
      </div>

      {/* Main Project Card */}
      <div className="bg-white rounded-3xl p-6 sm:p-10 border border-[#21151A]/10 shadow-lg flex flex-col gap-8 transition-all">
        {/* Top: Metadata & Role Banner */}
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 pb-6 border-b border-[#21151A]/10">
          <div>
            <span className="font-mono text-xs uppercase tracking-wider text-[#EF6F8E] font-bold">
              {project.timeline}
            </span>
            <h3 className="font-heading font-extrabold text-2xl sm:text-3xl text-[#21151A] mt-1">
              {project.title}
            </h3>
            <p className="font-sans text-xs sm:text-sm text-[#756369] mt-1 max-w-xl">
              {project.subtitle}
            </p>
          </div>

          <div className="self-start md:self-auto px-4 py-2 bg-[#FFF0F3] rounded-2xl border border-[#EF6F8E]/30 text-xs sm:text-sm font-bold text-[#D93863]">
            {project.role}
          </div>
        </div>

        {/* Media Frame Placeholder */}
        <div className="w-full">
          <ImagePlaceholder
            slotKey={`project_${selectedProjectId}`}
            label={project.imageLabel}
            sublabel={`[${t.common.waitingPhoto}]`}
            aspect="aspect-[16/9]"
            height="h-56 sm:h-80 md:h-96"
            className="w-full"
          />
        </div>

        {/* Quantitative Metrics */}
        <div
          className={`grid gap-3 sm:gap-4 ${
            project.metrics.length === 3
              ? "grid-cols-1 sm:grid-cols-3"
              : "grid-cols-2 lg:grid-cols-4"
          }`}
        >
          {project.metrics.map((m, idx) => (
            <div
              key={idx}
              className="bg-[#FFF6F8] rounded-2xl p-4 sm:p-5 border border-[#21151A]/5 flex flex-col items-center justify-center text-center"
            >
              <div className="font-heading font-extrabold text-2xl sm:text-3xl text-[#21151A]">
                {m.value}
              </div>
              <p className="font-sans text-[11px] sm:text-xs text-[#756369] mt-2 font-medium leading-snug">
                {m.label}
              </p>
            </div>
          ))}
        </div>

        {/* Narrative & Responsibilities */}
        <div className="space-y-4">
          <h4 className="font-heading font-bold text-base sm:text-lg text-[#21151A]">
            {language === "vi" ? "Vai trò & Trách nhiệm chủ chốt" : "Key Roles & Core Responsibilities"}
          </h4>
          <ul className="space-y-2.5 font-sans text-xs sm:text-sm text-[#756369] leading-relaxed">
            {project.responsibilities.map((resp, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#EF6F8E] mt-2 flex-shrink-0"></span>
                <span>{resp}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Reflection Prompt Card */}
        {SHOW_PENDING_CONTENT && (
          <div className="p-4 sm:p-5 bg-[#FEE79A]/30 rounded-2xl border border-dashed border-[#FEE79A] text-xs sm:text-sm text-[#21151A] leading-relaxed">
            <span className="font-mono text-xs font-bold text-[#D93863] uppercase tracking-wider block mb-1">
              {language === "vi" ? "Góc nhìn phản tư & Bài học lãnh đạo" : "Leadership Reflection & Insights"}
            </span>
            <p className="italic text-[#756369]">
              &ldquo;{project.reflectionPrompt}&rdquo;
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
