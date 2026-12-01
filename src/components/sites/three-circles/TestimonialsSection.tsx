"use client";

import React from "react";
import { ImagePlaceholder } from "./ImagePlaceholder";
import { useLanguage } from "@/context/LanguageContext";
import { translations } from "@/lib/translations";

export function TestimonialsSection() {
  const { language } = useLanguage();
  const t = translations[language];

  return (
    <section id="testimonial-section" className="w-full py-16 md:py-24 scroll-mt-20">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
        <div>
          <span className="font-mono text-xs uppercase tracking-wider text-[#D93863] font-semibold">
            {t.testimonials.badge}
          </span>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-[#21151A] tracking-tight mt-1">
            {t.testimonials.headline}
          </h2>
        </div>
        <p className="font-sans text-xs sm:text-sm text-[#756369] max-w-xs">
          {t.testimonials.subhead}
        </p>
      </div>

      {/* Grid of Testimonial Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {t.testimonials.items.map((item, idx) => (
          <div
            key={idx}
            className="bg-[#FFF0F3] rounded-3xl p-6 sm:p-7 border border-[#21151A]/10 shadow-sm flex flex-col justify-between gap-5 hover:shadow-md transition-shadow"
          >
            {/* Header: Name, Role & Avatar Placeholder */}
            <div className="flex items-center justify-between gap-4">
              <div>
                <h3 className="font-heading font-bold text-base sm:text-lg text-[#21151A]">
                  {item.name}
                </h3>
                <p className="font-sans text-xs text-[#756369] font-medium mt-0.5">
                  {item.role}
                </p>
              </div>

              <div className="w-12 h-12 flex-shrink-0">
                <ImagePlaceholder
                  slotKey={`testimonial_${idx}`}
                  label="Avatar"
                  sublabel={`[${t.common.waitingPhoto}]`}
                  aspect="aspect-square"
                  compact
                  className="w-full h-full text-[9px] p-1"
                />
              </div>
            </div>

            {/* Waiting Quote */}
            <div className="p-3.5 bg-white/70 rounded-xl border border-dashed border-[#EF6F8E]/30 text-xs sm:text-sm text-[#756369] italic leading-relaxed">
              &ldquo;[{t.common.waitingInfo}: {item.quotePrompt}]&rdquo;
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
