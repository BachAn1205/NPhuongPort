import React from "react";
import { ImagePlaceholder } from "./ImagePlaceholder";

export function StatsSection() {
  return (
    <section className="w-full py-12 md:py-16">
      <div className="relative w-full rounded-3xl overflow-hidden min-h-[400px] p-6 sm:p-10 md:p-12 flex flex-col justify-between shadow-xl border border-black/10 bg-[#21151A] text-white">
        {/* Background Visual Placeholder */}
        <div className="absolute inset-0 z-0 opacity-40">
          <ImagePlaceholder
            label="Hình ảnh trường THPT Chuyên Hà Nội - Amsterdam / Không gian học tập"
            sublabel="[Đang đợi thông tin ảnh nền]"
            aspect="aspect-auto"
            className="w-full h-full bg-[#341F27] border-white/20 text-white/70"
          />
        </div>

        {/* Gradient overlay to ensure high readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#21151A] via-[#21151A]/60 to-transparent z-[1] pointer-events-none"></div>

        {/* Headline */}
        <div className="relative z-10 max-w-lg">
          <span className="font-mono text-xs uppercase tracking-wider text-[#EF6F8E] font-semibold">
            academic excellence
          </span>
          <h2 className="font-heading font-extrabold text-2xl sm:text-3xl md:text-4xl text-white leading-[1.2] drop-shadow-md mt-2">
            Commitment to rigor, intellectual curiosity &amp; leadership
          </h2>
        </div>

        {/* 3 Metric Cards */}
        <div className="relative z-10 grid grid-cols-1 sm:grid-cols-3 gap-4 pt-10 sm:pt-16">
          <div className="bg-[#FFF6F8]/95 backdrop-blur-md rounded-2xl p-5 shadow-md border border-white/50 text-[#21151A]">
            <div className="font-heading font-extrabold text-3xl sm:text-4xl text-[#D93863]">
              9.6 / 10
            </div>
            <p className="font-sans text-xs sm:text-sm text-[#756369] mt-2 font-medium leading-snug">
              GPA Học kỳ I Lớp 11 (GPA Lớp 10: 9.4)
            </p>
          </div>

          <div className="bg-[#FFF6F8]/95 backdrop-blur-md rounded-2xl p-5 shadow-md border border-white/50 text-[#21151A]">
            <div className="font-heading font-extrabold text-3xl sm:text-4xl text-[#21151A]">
              7.5
            </div>
            <p className="font-sans text-xs sm:text-sm text-[#756369] mt-2 font-medium leading-snug">
              IELTS Academic Overall
            </p>
          </div>

          <div className="bg-[#FFF6F8]/95 backdrop-blur-md rounded-2xl p-5 shadow-md border border-white/50 text-[#21151A]">
            <div className="font-heading font-extrabold text-3xl sm:text-4xl text-[#21151A]">
              2027
            </div>
            <p className="font-sans text-xs sm:text-sm text-[#756369] mt-2 font-medium leading-snug">
              Chuyên Sử • THPT Chuyên Hà Nội - Amsterdam
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
