"use client";

import React, { useEffect, useState } from "react";
import { Maximize2, ExternalLink, X } from "lucide-react";
import { ImagePlaceholder } from "./ImagePlaceholder";
import { useLanguage } from "@/context/LanguageContext";
import { translations } from "@/lib/translations";
import { SHOW_PENDING_CONTENT } from "@/lib/site-config";

function extractYoutubeId(url: string): string | null {
  const shortMatch = url.match(/youtu\.be\/([^?&#/]+)/i);
  if (shortMatch?.[1]) return shortMatch[1];

  const watchMatch = url.match(/[?&]v=([^&#]+)/i);
  if (watchMatch?.[1]) return watchMatch[1];

  const pathMatch = url.match(/youtube\.com\/(?:embed|shorts|live)\/([^?&#/]+)/i);
  if (pathMatch?.[1]) return pathMatch[1];

  return null;
}

function getVideoSource(
  url: string,
  autoplay = false
): { kind: "youtube" | "drive" | "video" | "iframe"; src: string } {
  const youtubeId = extractYoutubeId(url);
  if (youtubeId) {
    const params = new URLSearchParams({
      rel: "0",
      modestbranding: "1",
      playsinline: "1",
    });
    if (autoplay) {
      params.set("autoplay", "1");
    }
    return {
      kind: "youtube",
      src: `https://www.youtube.com/embed/${youtubeId}?${params.toString()}`,
    };
  }

  const driveFileMatch = url.match(/drive\.google\.com\/file\/d\/([^/?#]+)/i);
  const driveIdMatch = url.match(/drive\.google\.com\/.*[?&]id=([^&#]+)/i);
  const driveId = driveFileMatch?.[1] || driveIdMatch?.[1];
  if (driveId) {
    return {
      kind: "drive",
      src: `https://drive.google.com/file/d/${driveId}/preview`,
    };
  }

  if (/\.(mp4|webm|ogg)(\?.*)?$/i.test(url)) {
    return { kind: "video", src: url };
  }

  return { kind: "iframe", src: url };
}

export function ServicesSection() {
  const { language } = useLanguage();
  const t = translations[language];
  const [expandedWork, setExpandedWork] = useState<{
    title: string;
    videoUrl: string;
  } | null>(null);

  useEffect(() => {
    if (!expandedWork) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setExpandedWork(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [expandedWork]);

  return (
    <section id="artistic-works-section" className="w-full py-16 md:py-24 scroll-mt-20">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
        <div>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-[#21151A] tracking-tight">
            {t.services.headlinePart1}
            <span className="text-[#D93863]">{t.services.headlineHighlight}</span>
          </h2>
        </div>
        {t.services.subhead && (
          <p className="font-sans text-xs sm:text-sm text-[#756369] max-w-sm">
            {t.services.subhead}
          </p>
        )}
      </div>

      {/* 2x2 Grid of Artistic Works */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {t.services.works.map((work) => {
          const videoSource = work.videoUrl ? getVideoSource(work.videoUrl) : null;

          return (
            <div
              key={work.id}
              className="bg-white rounded-3xl p-6 sm:p-7 flex flex-col justify-between border border-[#21151A]/10 shadow-sm hover:shadow-md transition-all group"
            >
              <div>
                {/* Media Frame: Embedded YouTube/Video Player or Image Upload Placeholder */}
                <div className="mb-5">
                  {videoSource && work.videoUrl ? (
                    <div className="space-y-2">
                      <div className="relative w-full aspect-video rounded-2xl overflow-hidden border border-[#21151A]/10 bg-black shadow-sm">
                        {videoSource.kind === "video" ? (
                          <video
                            src={videoSource.src}
                            controls
                            playsInline
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <iframe
                            src={videoSource.src}
                            title={work.title}
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen"
                            referrerPolicy="strict-origin-when-cross-origin"
                            allowFullScreen
                            className="w-full h-full border-0"
                          />
                        )}
                      </div>

                      {/* Clean Action Bar below video (never blocks YouTube player controls) */}
                      <div className="flex items-center justify-between gap-2 px-1">
                        <button
                          type="button"
                          onClick={() =>
                            setExpandedWork({
                              title: work.title,
                              videoUrl: work.videoUrl!,
                            })
                          }
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#21151A] hover:bg-[#D93863] text-white text-[11px] font-bold shadow-sm transition-colors cursor-pointer"
                          title={language === "vi" ? "Phóng to video" : "Expand video"}
                        >
                          <Maximize2 className="w-3.5 h-3.5 text-[#FEE79A]" />
                          <span>{language === "vi" ? "Phóng to video" : "Expand Video"}</span>
                        </button>

                        <a
                          href={work.videoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#756369] hover:text-[#D93863] transition-colors"
                        >
                          <span>
                            {videoSource.kind === "youtube"
                              ? language === "vi"
                                ? "Mở trên YouTube"
                                : "Watch on YouTube"
                              : language === "vi"
                              ? "Mở liên kết gốc"
                              : "Open source"}
                          </span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                    </div>
                  ) : (
                    <ImagePlaceholder
                      slotKey={`art_${work.id}`}
                      label={work.imageLabel}
                      sublabel={`[${t.common.waitingPhoto}]`}
                      aspect="aspect-[16/10]"
                      height="h-44 sm:h-52"
                      className="w-full"
                    />
                  )}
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

              {/* Bottom: Tags & Reflection */}
              <div className="mt-6 pt-4 border-t border-[#21151A]/10 space-y-3">
                {work.reflection ? (
                  <div className="p-3.5 bg-[#FFF0F3] rounded-xl text-xs text-[#21151A]/85 italic border border-[#EF6F8E]/25 leading-relaxed">
                    <span className="font-bold text-[#D93863] not-italic block mb-1">
                      {language === "vi" ? "Góc nhìn phản tư:" : "Reflective Insight:"}
                    </span>
                    <span className="whitespace-pre-line">
                      &ldquo;{work.reflection}&rdquo;
                    </span>
                  </div>
                ) : (
                  SHOW_PENDING_CONTENT &&
                  work.reflectionPrompt && (
                    <div className="p-3 bg-[#FFF0F3] rounded-xl text-xs text-[#756369] italic border border-dashed border-[#EF6F8E]/30 leading-relaxed">
                      <span className="font-bold text-[#D93863] not-italic block mb-0.5">
                        {language === "vi" ? "Góc nhìn phản tư:" : "Reflective Insight:"}
                      </span>
                      &ldquo;{work.reflectionPrompt}&rdquo;
                    </div>
                  )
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
          );
        })}
      </div>

      {/* Expanded Video Theater Lightbox Modal */}
      {expandedWork && (
        <div
          onClick={() => setExpandedWork(null)}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8 animate-in fade-in duration-200 review-ignore"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-5xl bg-[#21151A] rounded-3xl overflow-hidden shadow-2xl border border-white/15 flex flex-col"
          >
            <div className="px-5 py-3.5 bg-[#21151A] border-b border-white/10 flex items-center justify-between gap-3">
              <h3 className="font-heading font-bold text-sm sm:text-base text-white truncate">
                {expandedWork.title}
              </h3>
              <div className="flex items-center gap-2 flex-shrink-0">
                <a
                  href={expandedWork.videoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold transition-colors"
                >
                  <span>
                    {extractYoutubeId(expandedWork.videoUrl)
                      ? language === "vi"
                        ? "Mở trên YouTube"
                        : "Open on YouTube"
                      : language === "vi"
                      ? "Mở liên kết gốc"
                      : "Open Source"}
                  </span>
                  <ExternalLink className="w-3 h-3" />
                </a>
                <button
                  type="button"
                  onClick={() => setExpandedWork(null)}
                  className="p-1.5 rounded-xl text-white/75 hover:text-white hover:bg-white/10 transition-colors"
                  aria-label={language === "vi" ? "Đóng video" : "Close video"}
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="w-full aspect-video bg-black">
              {(() => {
                const expandedSource = getVideoSource(expandedWork.videoUrl, true);
                return expandedSource.kind === "video" ? (
                  <video
                    src={expandedSource.src}
                    controls
                    autoPlay
                    playsInline
                    className="w-full h-full object-contain"
                  />
                ) : (
                  <iframe
                    src={expandedSource.src}
                    title={expandedWork.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                    className="w-full h-full border-0"
                  />
                );
              })()}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
