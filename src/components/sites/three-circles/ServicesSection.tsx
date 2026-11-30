"use client";

import React from "react";
import { ImagePlaceholder } from "./ImagePlaceholder";

interface ArtisticWork {
  id: string;
  title: string;
  role: string;
  timeline?: string;
  details: string[];
  tags: string[];
  imageLabel: string;
  reflectionPrompt?: string;
}

const artisticWorks: ArtisticWork[] = [
  {
    id: "gala25",
    title: "Nhạc kịch GALA'25: \"Hồi Ức Vỡ\"",
    role: "Nữ diễn viên chính / Lead Actress – Clara",
    timeline: "2025",
    imageLabel: "Hình ảnh biểu diễn Nhạc kịch GALA'25: Hồi Ức Vỡ (Vai Clara)",
    tags: ["Musical Theatre", "Lead Actress", "1.000+ Khán giả", "Chuyên Ams"],
    details: [
      "Vở nhạc kịch thường niên quy mô lớn của học sinh trường THPT Chuyên Hà Nội - Amsterdam.",
      "Hóa thân vào nhân vật chính Clara, thể hiện trọn vẹn diễn biến tâm lý phức tạp qua lời thoại, diễn xuất hình thể và giọng hát trực tiếp trước hơn 1.000 khán giả.",
      "Phối hợp cùng dàn diễn viên, ban nhạc và đội ngũ sản xuất trong suốt nhiều tháng tập luyện cường độ cao.",
    ],
    reflectionPrompt:
      "2–3 câu reflection về trải nghiệm hóa thân vào nhân vật Clara, cách nghệ thuật sân khấu giúp bạn thấu hiểu tâm lý con người và kết nối với khán giả.",
  },
  {
    id: "hanoi-culture",
    title: "Dự án Video Khám phá Văn hóa Hà Nội",
    role: "Người sáng tạo nội dung & Dẫn chuyện / Creator & Narrator",
    timeline: "2024 – 2025",
    imageLabel: "Hình ảnh Dự án Video Khám phá Văn hóa Hà Nội / Dẫn hiện trường",
    tags: ["Video Content", "Cultural Exploration", "Hanoi Heritage", "Storytelling"],
    details: [
      "Chuỗi video ngắn khám phá các địa điểm lịch sử, làng nghề truyền thống và nét đẹp văn hóa đặc trưng của Hà Nội (phố cổ, di tích lịch sử, không gian văn hóa cộng đồng).",
      "Tự nghiên cứu tư liệu lịch sử, viết kịch bản, trực tiếp dẫn hiện trường và tham gia biên tập video.",
      "Mục tiêu: Lan tỏa tình yêu lịch sử – văn hóa Hà Nội đến thế hệ trẻ bằng ngôn ngữ trực quan, hiện đại.",
    ],
  },
  {
    id: "historical-stage",
    title: "Tái hiện Lịch sử trên Sân khấu Học đường",
    role: "Diễn viên & Cố vấn Lịch sử / Actor & Historical Advisor",
    timeline: "2024 – 2025",
    imageLabel: "Hình ảnh Tái hiện Lịch sử trên Sân khấu Học đường Chuyên Sử Ams",
    tags: ["Historical Drama", "Stage Acting", "Advisor", "Ams History"],
    details: [
      "Các tiểu phẩm, hoạt cảnh lịch sử trong khuôn khổ các chương trình học tập và hoạt động ngoại khóa của khối Chuyên Sử trường Ams.",
      "Đóng góp vào việc thẩm định độ chính xác của trang phục, bối cảnh và lời thoại lịch sử.",
      "Tham gia diễn xuất để 'thổi hồn' và truyền tải cảm xúc chân thực vào các nhân vật lịch sử.",
    ],
  },
  {
    id: "classical-piano",
    title: "Nghệ thuật Piano Cổ điển – 12+ năm gắn bó",
    role: "Pianist",
    timeline: "2013 – Hiện tại",
    imageLabel: "Hình ảnh Biểu diễn Piano Cổ điển tại Le Rythme Concert",
    tags: ["Classical Music", "12+ Years Discipline", "Le Rythme Concert", "Pianist"],
    details: [
      "Học và rèn luyện piano cổ điển liên tục trong hơn 12 năm.",
      "Biểu diễn định kỳ tại các chương trình hòa nhạc thường niên của Le Rythme Concert (2018, 2020, 2023).",
      "Đạt huy chương / chứng nhận biểu diễn xuất sắc tại các kỳ hòa nhạc.",
    ],
    reflectionPrompt:
      "2–3 câu reflection về việc 12+ năm học piano cổ điển rèn luyện tính kiên trì, kỷ luật và cách tư duy âm nhạc ảnh hưởng đến khả năng cảm thụ lịch sử và văn hóa.",
  },
];

export function ServicesSection() {
  return (
    <section id="artistic-works-section" className="w-full py-16 md:py-24 scroll-mt-20">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
        <div>
          <span className="font-mono text-xs uppercase tracking-wider text-[#D93863] font-semibold">
            03 artistic &amp; cultural works
          </span>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-[#21151A] tracking-tight mt-1">
            Storytelling through art &amp; music
          </h2>
        </div>
        <p className="font-sans text-xs sm:text-sm text-[#756369] max-w-sm">
          Kết hợp lăng kính lịch sử với nhạc kịch, nghệ thuật biểu diễn và piano cổ điển
        </p>
      </div>

      {/* 2x2 Grid of Artistic Works */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {artisticWorks.map((work) => (
          <div
            key={work.id}
            className="bg-white rounded-3xl p-6 sm:p-7 flex flex-col justify-between border border-[#21151A]/10 shadow-sm hover:shadow-md transition-all group"
          >
            <div>
              {/* Header Badges */}
              <div className="flex items-center justify-between gap-2 mb-4">
                <span className="font-sans text-xs font-semibold text-[#D93863] bg-[#FFF0F3] px-3 py-1 rounded-full border border-[#EF6F8E]/20">
                  {work.role}
                </span>
                {work.timeline && (
                  <span className="font-mono text-xs text-[#756369]">
                    {work.timeline}
                  </span>
                )}
              </div>

              {/* Media Placeholder */}
              <div className="mb-5">
                <ImagePlaceholder
                  label={work.imageLabel}
                  sublabel="[Đang đợi thông tin ảnh]"
                  aspect="aspect-[16/10]"
                  height="h-44 sm:h-52"
                  className="w-full"
                />
              </div>

              {/* Title */}
              <h3 className="font-heading font-bold text-xl text-[#21151A] group-hover:text-[#D93863] transition-colors mb-3">
                {work.title}
              </h3>

              {/* Bullet Details */}
              <ul className="space-y-2 mb-4">
                {work.details.map((detail, dIdx) => (
                  <li
                    key={dIdx}
                    className="flex items-start gap-2.5 text-xs sm:text-sm text-[#756369] leading-relaxed"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#EF6F8E] mt-1.5 flex-shrink-0"></span>
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Bottom Section: Reflection (if pending) & Tags */}
            <div className="mt-4 pt-4 border-t border-[#21151A]/10 space-y-3">
              {work.reflectionPrompt && (
                <div className="p-3.5 bg-[#FFF6F8] rounded-xl border border-dashed border-[#EF6F8E]/40 text-[#21151A]">
                  <span className="font-mono text-[11px] font-bold text-[#D93863] uppercase tracking-wider block mb-1">
                    [Đang đợi thông tin: Reflection]
                  </span>
                  <p className="font-sans text-xs text-[#756369] italic leading-relaxed">
                    &ldquo;{work.reflectionPrompt}&rdquo;
                  </p>
                </div>
              )}

              {/* Tags */}
              <div className="flex flex-wrap gap-1.5">
                {work.tags.map((tag, tIdx) => (
                  <span
                    key={tIdx}
                    className="px-2.5 py-1 bg-[#FFF0F3] rounded-lg text-xs text-[#756369] font-medium"
                  >
                    {tag}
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
