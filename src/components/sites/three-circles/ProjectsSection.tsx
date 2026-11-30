"use client";

import React, { useState } from "react";
import { ImagePlaceholder } from "./ImagePlaceholder";

interface ProjectDetail {
  id: string;
  title: string;
  subtitle: string;
  role: string;
  timeline: string;
  overview: string;
  metrics: { label: string; value: string }[];
  responsibilities: string[];
  reflectionPrompt: string;
  imageLabel: string;
}

const projectsData: ProjectDetail[] = [
  {
    id: "hshk",
    title: "High School Help Kit (HSHK)",
    subtitle: "Tổ chức phi lợi nhuận về giáo dục dành cho học sinh THCS & THPT toàn quốc",
    role: "Head of Human Resources (Trưởng ban Nhân sự)",
    timeline: "2024 – Hiện tại",
    overview:
      "Tổ chức phi lợi nhuận về giáo dục dành cho học sinh THCS và THPT trên toàn quốc, đồng hành và hỗ trợ học sinh qua các kỳ thi tuyển sinh và định hướng tương lai.",
    metrics: [
      { value: "70.000+", label: "người theo dõi trên mạng xã hội" },
      { value: "14", label: "nhóm học tập chuyên biệt ôn thi" },
      { value: "600+", label: "học sinh & phụ huynh tại Unboxing Day 2025" },
      { value: "100+", label: "tài liệu, đề thi & bài viết xuất bản" },
    ],
    responsibilities: [
      "Lãnh đạo và quản lý nhân sự: Điều hành toàn bộ hoạt động tuyển dụng, đào tạo và gắn kết đội ngũ thành viên của tổ chức.",
      "Đồng tổ chức sự kiện 'Unboxing Day 2025': Sự kiện offline lớn nhất trong năm của HSHK với quy mô 600+ người tham dự; phụ trách điều phối nhân sự vận hành, quản lý tình nguyện viên và hỗ trợ trải nghiệm của người tham dự.",
      "Quản lý vận hành cộng đồng: Điều phối hoạt động của 14 nhóm học tập, đảm bảo môi trường học tập tích cực, an toàn và hiệu quả cho hàng nghìn học sinh.",
    ],
    reflectionPrompt:
      "Cần trả lời: Việc quản lý một đội ngũ trẻ và phục vụ cộng đồng 70k+ học sinh dạy bạn điều gì về lãnh đạo? Bài học lớn nhất là gì?",
    imageLabel: "Dự án High School Help Kit (HSHK) / Unboxing Day 2025",
  },
  {
    id: "advisor-advisee",
    title: "Dự án Advisor x Advisee 2025",
    subtitle: "Chương trình gia sư & cố vấn học tập môn Lịch sử chuyên",
    role: "Tutor / Mentor (Gia sư trực tiếp môn Lịch sử)",
    timeline: "2025",
    overview:
      "Chương trình đồng hành, hỗ trợ học sinh lớp 9 ôn thi vào lớp 10 chuyên Sử tại các trường THPT chuyên trên địa bàn Hà Nội.",
    metrics: [
      { value: "1-on-1", label: "cố vấn & định hướng cá nhân hóa" },
      { value: "100%", label: "tận tâm bám sát tiến độ học tập" },
      { value: "Chuyên Sử", label: "chuẩn đầu ra tuyển sinh lớp 10" },
    ],
    responsibilities: [
      "Hỗ trợ học sinh lớp 9 ôn thi vào lớp 10 chuyên Sử tại Hà Nội.",
      "Xây dựng lộ trình học tập cá nhân hóa, phương pháp ghi nhớ dòng sự kiện và kỹ năng viết luận lịch sử.",
      "Giúp học sinh đạt kết quả tốt trong kỳ thi tuyển sinh vào các trường THPT chuyên.",
    ],
    reflectionPrompt:
      "Chia sẻ cảm nhận khi từ một thí sinh đi thi trở thành người hướng dẫn, áp lực thi cử và sự đồng hành cùng các em học sinh lớp 9.",
    imageLabel: "Dự án Advisor x Advisee 2025 / Hoạt động giảng dạy & cố vấn",
  },
];

export function ProjectsSection() {
  const [selectedProjectId, setSelectedProjectId] = useState<string>("hshk");
  const activeProject =
    projectsData.find((p) => p.id === selectedProjectId) || projectsData[0];

  return (
    <section id="education-impact-section" className="w-full py-12 md:py-20 scroll-mt-20">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <span className="font-mono text-xs uppercase tracking-wider text-[#D93863] font-semibold">
            02 education &amp; community impact
          </span>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-[#21151A] tracking-tight mt-1">
            Empowering youth &amp; education
          </h2>
        </div>

        {/* Project Selector Tabs */}
        <div className="flex items-center gap-2 bg-white/70 p-1.5 rounded-2xl border border-[#21151A]/10 self-start sm:self-auto">
          {projectsData.map((proj) => (
            <button
              key={proj.id}
              onClick={() => setSelectedProjectId(proj.id)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                selectedProjectId === proj.id
                  ? "bg-[#EF6F8E] text-white shadow-sm"
                  : "text-[#756369] hover:text-[#21151A] hover:bg-black/5"
              }`}
            >
              {proj.id === "hshk" ? "High School Help Kit" : "Advisor x Advisee"}
            </button>
          ))}
        </div>
      </div>

      {/* Flagship Project Card */}
      <div className="relative w-full rounded-3xl overflow-hidden bg-white shadow-xl border border-[#21151A]/10 p-6 sm:p-10">
        {/* Top Badges */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-6 border-b border-[#21151A]/10">
          <div className="flex items-center gap-2">
            <span className="inline-block px-3.5 py-1.5 bg-[#FEE79A] text-[#21151A] text-xs font-bold rounded-full shadow-sm">
              Featured Initiative
            </span>
            <span className="font-mono text-xs text-[#756369] font-medium">
              {activeProject.timeline}
            </span>
          </div>

          <span className="font-sans text-xs sm:text-sm text-[#D93863] font-semibold">
            {activeProject.role}
          </span>
        </div>

        {/* Visual Media Placeholder */}
        <div className="mt-6 mb-8">
          <ImagePlaceholder
            label={activeProject.imageLabel}
            sublabel="[Đang đợi thông tin ảnh dự án]"
            aspect="aspect-[16/9]"
            height="h-[260px] sm:h-[380px] md:h-[440px]"
            className="w-full shadow-inner"
          />
        </div>

        {/* Project Title & Overview */}
        <div className="space-y-4">
          <h3 className="font-heading font-extrabold text-2xl sm:text-3xl text-[#21151A]">
            {activeProject.title}
          </h3>
          <p className="font-sans text-sm sm:text-base text-[#756369] leading-relaxed max-w-3xl">
            {activeProject.overview}
          </p>
        </div>

        {/* Impact Metrics Grid */}
        <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {activeProject.metrics.map((metric, idx) => (
            <div
              key={idx}
              className="bg-[#FFF6F8] rounded-2xl p-4 sm:p-5 border border-[#EF6F8E]/20 flex flex-col justify-between"
            >
              <div className="font-heading font-extrabold text-2xl sm:text-3xl text-[#21151A]">
                {metric.value}
              </div>
              <p className="font-sans text-xs text-[#756369] mt-2 font-medium leading-snug">
                {metric.label}
              </p>
            </div>
          ))}
        </div>

        {/* Key Responsibilities & Achievements */}
        <div className="mt-8 pt-6 border-t border-[#21151A]/10">
          <h4 className="font-mono text-xs uppercase tracking-wider text-[#756369] font-bold mb-3">
            Key Responsibilities &amp; Achievements
          </h4>
          <ul className="space-y-2.5">
            {activeProject.responsibilities.map((resp, rIdx) => (
              <li
                key={rIdx}
                className="flex items-start gap-3 font-sans text-xs sm:text-sm text-[#21151A] leading-relaxed"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#EF6F8E] mt-2 flex-shrink-0"></span>
                <span>{resp}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Reflection / Key Takeaway (Pending User Input) */}
        <div className="mt-8 p-5 bg-[#FEE79A]/25 rounded-2xl border-2 border-dashed border-[#FEE79A] text-[#21151A]">
          <div className="flex items-center gap-2 mb-2">
            <span className="w-2 h-2 rounded-full bg-[#D93863] animate-pulse"></span>
            <span className="font-mono text-xs font-bold text-[#D93863] uppercase tracking-wider">
              [Đang đợi thông tin: Reflection / Key Takeaway (2–3 câu)]
            </span>
          </div>
          <p className="font-sans text-xs sm:text-sm text-[#756369] italic leading-relaxed">
            &ldquo;{activeProject.reflectionPrompt}&rdquo;
          </p>
        </div>
      </div>
    </section>
  );
}
