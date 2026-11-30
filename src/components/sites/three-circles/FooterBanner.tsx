"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import { translations } from "@/lib/translations";

export function FooterBanner() {
  const { language } = useLanguage();
  const t = translations[language];

  const scrollToContact = () => {
    const el = document.getElementById("contact-section");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="w-full mt-12 bg-[#21151A] text-white rounded-3xl p-6 sm:p-10 md:p-12 shadow-2xl border border-black/30">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left Column: Headline & CTA */}
        <div className="lg:col-span-5 flex flex-col justify-between">
          <span className="font-mono text-xs uppercase tracking-wider text-[#EF6F8E] font-semibold">
            {t.footer.badge}
          </span>
          <h2 className="font-heading font-extrabold text-2xl sm:text-3xl md:text-4xl text-white leading-[1.15] tracking-tight mt-2">
            {t.footer.headline}
          </h2>
          <p className="font-sans text-xs sm:text-sm text-white/70 mt-3 leading-relaxed">
            {t.footer.desc}
          </p>
          <div className="pt-6">
            <button
              onClick={scrollToContact}
              className="px-7 py-3.5 bg-[#FEE79A] text-[#21151A] rounded-xl font-bold text-sm hover:bg-[#FEDC70] transition-colors shadow-sm active:scale-95"
            >
              {t.footer.ctaButton}
            </button>
          </div>
        </div>

        {/* Middle Column: Contact Info & Waiting Placeholders */}
        <div className="lg:col-span-4 flex flex-col gap-5 text-sm text-white/80">
          <div>
            <span className="font-mono text-[10px] uppercase tracking-wider text-white/40 block mb-1">
              {t.footer.emailLabel}
            </span>
            <span className="text-[#EF6F8E] font-medium block">
              {t.contact.directCards.emailValue}
            </span>
          </div>

          <div>
            <span className="font-mono text-[10px] uppercase tracking-wider text-white/40 block mb-1">
              {t.footer.locationLabel}
            </span>
            <span className="text-white block font-medium">
              {t.common.hanoiVietnam}
            </span>
            <p className="text-xs text-white/50 mt-1">
              {t.footer.locationSub}
            </p>
          </div>

          <div>
            <span className="font-mono text-[10px] uppercase tracking-wider text-white/40 block mb-1">
              {t.footer.cvLabel}
            </span>
            <span className="text-[#FEE79A] text-xs font-medium block">
              {t.contact.directCards.cvValue}
            </span>
          </div>
        </div>

        {/* Right Column: Social Links & Tagline */}
        <div className="lg:col-span-3 flex flex-col justify-between h-full gap-6">
          <div>
            <span className="font-mono text-[10px] uppercase tracking-wider text-white/40 block mb-2">
              {t.footer.socialLabel}
            </span>
            <div className="space-y-1.5 text-xs text-white/70">
              <p className="text-[#EF6F8E] font-medium">
                {t.footer.socialValue}
              </p>
            </div>
          </div>

          <div className="pt-4 border-t border-white/10">
            <p className="font-sans text-xs italic text-white/80 leading-relaxed">
              &ldquo;{t.footer.quote}&rdquo;
            </p>
            <p className="font-heading font-bold text-xs text-white mt-1">
              {t.common.name}
            </p>
            <p className="font-mono text-[10px] text-white/50">
              {t.common.cohort}
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Copyright */}
      <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/40 font-mono">
        <p>{t.common.copyrightYear}. {t.common.allRightsReserved}</p>
        <p>{t.common.school}</p>
      </div>
    </footer>
  );
}
