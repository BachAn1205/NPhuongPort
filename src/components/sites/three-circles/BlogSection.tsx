"use client";

import React from "react";
import { ImagePlaceholder } from "./ImagePlaceholder";
import { useLanguage } from "@/context/LanguageContext";
import { translations } from "@/lib/translations";
import { SHOW_PENDING_CONTENT } from "@/lib/site-config";

export function BlogSection() {
  const { language } = useLanguage();
  const t = translations[language];

  if (!SHOW_PENDING_CONTENT) {
    return null;
  }

  return (
    <section id="blog-section" className="w-full py-16 md:py-24 scroll-mt-20">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
        <div>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-[#21151A] tracking-tight">
            {t.blog.headlinePart1}
            <span className="text-[#D93863]">{t.blog.headlineHighlight}</span>
          </h2>
        </div>
        <p className="font-sans text-xs sm:text-sm text-[#756369] max-w-xs">
          {t.blog.subhead}
        </p>
      </div>

      {/* Grid of 3 posts */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {t.blog.posts.map((post, idx) => (
          <div
            key={idx}
            className="bg-white rounded-3xl p-5 border border-[#21151A]/10 shadow-sm hover:shadow-md transition-all group flex flex-col justify-between"
          >
            <div>
              {/* Media Placeholder */}
              <div className="mb-4">
                <ImagePlaceholder
                  slotKey={`blog_${idx}`}
                  label={post.imageLabel}
                  sublabel={`[${t.common.waitingPhoto}]`}
                  aspect="aspect-[16/10]"
                  height="h-36 sm:h-40"
                  className="w-full"
                />
              </div>

              {/* Category */}
              <span className="font-mono text-[11px] text-[#D93863] font-semibold uppercase tracking-wider">
                {post.category}
              </span>

              {/* Title */}
              <h3 className="font-heading font-bold text-base sm:text-lg text-[#21151A] group-hover:text-[#D93863] transition-colors mt-1.5 leading-snug">
                {post.title}
              </h3>
            </div>

            {/* Waiting info tag */}
            {SHOW_PENDING_CONTENT && (
              <div className="mt-5 pt-3 border-t border-[#21151A]/10">
                <span className="inline-block text-[11px] font-mono text-[#756369] italic">
                  {post.status}
                </span>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
