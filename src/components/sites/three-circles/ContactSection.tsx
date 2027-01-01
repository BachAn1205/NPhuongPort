"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import { translations } from "@/lib/translations";
import { submitContactMessage } from "@/app/actions/contact";
import { SHOW_PENDING_CONTENT } from "@/lib/site-config";

export function ContactSection() {
  const { language } = useLanguage();
  const t = translations[language];

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [regarding, setRegarding] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");

    try {
      const res = await submitContactMessage({ name, email, regarding, message });
      if (res.success) {
        setSubmitted(true);
      } else {
        setErrorMsg(language === "vi" ? "Có lỗi xảy ra khi gửi tin nhắn, vui lòng thử lại." : "Failed to send message, please try again.");
      }
    } catch {
      setErrorMsg(language === "vi" ? "Không thể kết nối đến máy chủ." : "Could not connect to the server.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact-section" className="w-full pt-16 pb-8 md:pt-24 md:pb-12 scroll-mt-20">
      <div className="relative max-w-3xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-10">
          <h2 className="font-heading font-extrabold text-2xl sm:text-3xl md:text-4xl text-[#21151A] tracking-tight">
            {t.contact.headline}
          </h2>
          <p className="font-sans text-xs sm:text-sm text-[#756369] mt-2 max-w-lg mx-auto">
            {t.contact.subhead}
          </p>
        </div>

        {/* White Letter Sheet Form */}
        <div className="relative z-10 bg-white rounded-3xl p-6 sm:p-10 md:p-12 border border-[#21151A]/10 shadow-2xl transition-all">
          {submitted ? (
            <div className="text-center py-12 space-y-3">
              <div className="w-12 h-12 rounded-full bg-[#EF6F8E]/20 text-[#EF6F8E] flex items-center justify-center mx-auto text-xl font-bold">
                ✓
              </div>
              <h3 className="font-heading font-bold text-xl text-[#21151A]">
                {t.contact.form.successTitle}
              </h3>
              <p className="text-sm text-[#756369]">
                {t.contact.form.successMessage}
              </p>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="space-y-6 font-sans text-sm sm:text-base leading-loose text-[#21151A]"
            >
              <div className="space-y-3 text-[#21151A]">
                <div className="flex flex-wrap sm:flex-nowrap items-baseline gap-2">
                  <span className="whitespace-nowrap">{t.contact.form.greeting}</span>
                  <div className="flex items-baseline gap-1 flex-1 min-w-[180px]">
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={t.contact.form.namePlaceholder}
                      className="border-b border-[#21151A]/30 px-2 py-0.5 outline-none focus:border-[#EF6F8E] bg-transparent w-full text-[#21151A] font-medium"
                    />
                    <span>,</span>
                  </div>
                </div>

                <div className="flex flex-wrap sm:flex-nowrap items-baseline gap-2">
                  <span className="whitespace-nowrap">{t.contact.form.emailConnector}</span>
                  <div className="flex items-baseline gap-1 flex-1 min-w-[180px]">
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={t.contact.form.emailPlaceholder}
                      className="border-b border-[#21151A]/30 px-2 py-0.5 outline-none focus:border-[#EF6F8E] bg-transparent w-full text-[#21151A] font-medium"
                    />
                    <span>,</span>
                  </div>
                </div>

                <div className="flex flex-wrap sm:flex-nowrap items-baseline gap-2">
                  <span className="whitespace-nowrap">{t.contact.form.regardingConnector}</span>
                  <div className="flex items-baseline gap-1 flex-1 min-w-[180px]">
                    <input
                      type="text"
                      value={regarding}
                      onChange={(e) => setRegarding(e.target.value)}
                      placeholder={t.contact.form.regardingPlaceholder}
                      className="border-b border-[#21151A]/30 px-2 py-0.5 outline-none focus:border-[#EF6F8E] bg-transparent w-full text-[#21151A] font-medium"
                    />
                    <span>,</span>
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <label className="block text-sm text-[#756369] mb-2 font-medium">
                  {t.contact.form.messageLabel}
                </label>
                <textarea
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={t.contact.form.messagePlaceholder}
                  className="w-full p-4 rounded-2xl border border-dashed border-[#D4BAC2] bg-[#FFF6F8]/70 text-sm outline-none focus:border-[#EF6F8E] text-[#21151A] resize-none"
                />
              </div>

              {errorMsg && (
                <div className="p-3 bg-red-50 text-red-600 rounded-xl text-xs font-medium border border-red-200 text-center">
                  {errorMsg}
                </div>
              )}

              <div className="pt-4 flex justify-center">
                <button
                  type="submit"
                  disabled={loading}
                  className="px-8 py-3.5 sm:px-10 sm:py-4 bg-[#21151A] text-white rounded-xl font-medium text-sm sm:text-base hover:bg-[#150D10] transition-all active:scale-95 shadow-md disabled:opacity-60 disabled:cursor-not-allowed flex items-center gap-2"
                >
                  {loading && (
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                  )}
                  <span>
                    {loading
                      ? language === "vi"
                        ? "Đang gửi..."
                        : "Sending..."
                      : t.contact.form.submitButton}
                  </span>
                </button>
              </div>
            </form>
          )}

          {/* Direct Contact & Waiting Info Bar */}
          <div
            className={`mt-8 pt-8 border-t border-[#21151A]/10 grid grid-cols-1 gap-4 text-xs ${
              SHOW_PENDING_CONTENT ? "sm:grid-cols-3" : "sm:grid-cols-2"
            }`}
          >
            <div className="bg-[#FFF6F8] p-3 rounded-xl border border-[#EF6F8E]/20">
              <span className="font-mono text-[10px] text-[#756369] uppercase tracking-wider block mb-1">
                {t.contact.directCards.emailLabel}
              </span>
              <a
                href={`mailto:${t.contact.directCards.emailValue}`}
                className="font-semibold text-[#D93863] hover:underline break-all"
              >
                {t.contact.directCards.emailValue}
              </a>
            </div>

            <div className="bg-[#FFF6F8] p-3 rounded-xl border border-[#EF6F8E]/20">
              <span className="font-mono text-[10px] text-[#756369] uppercase tracking-wider block mb-1">
                {t.contact.directCards.locationLabel}
              </span>
              <span className="font-semibold text-[#21151A]">
                {t.contact.directCards.locationValue}
              </span>
            </div>

            <a
              href="/cv/nam-phuong-resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#FFF6F8] p-3 rounded-xl border border-[#EF6F8E]/20 hover:border-[#EF6F8E] transition-colors block"
            >
              <span className="font-mono text-[10px] text-[#756369] uppercase tracking-wider block mb-1">
                {t.contact.directCards.cvLabel}
              </span>
              <span className="font-semibold text-[#D93863] hover:underline">
                {t.common.downloadCv}
              </span>
            </a>
          </div>
        </div>

        {/* Envelope graphics below the card */}
        <div className="relative -mt-16 sm:-mt-24 pointer-events-none select-none z-0 overflow-hidden rounded-b-3xl">
          <div className="relative w-full h-44 sm:h-56">
            <Image
              src="/sites/three-circles/68-d0DkyP0q2p03a0Z3b1hL6yK24.png"
              alt="Envelope envelope art illustration"
              fill
              className="object-contain object-bottom"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
