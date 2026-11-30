import React from "react";

interface HonorItem {
  title: string;
  category: string;
  year: string;
}

interface LeadershipItem {
  title: string;
  role: string;
  timeline: string;
  description: string;
}

const honors: HonorItem[] = [
  {
    title: "Giải Nhất Kỳ thi HSG Lịch sử cấp Thành phố Hà Nội",
    category: "Lớp 9 • Sở Giáo dục & Đào tạo Hà Nội",
    year: "2023 – 2024",
  },
  {
    title: "Giải Ba Kỳ thi HSG Lịch sử cấp Thành phố Hà Nội (Thi vượt cấp)",
    category: "Lớp 11 • Kỳ thi HSG cấp Thành phố",
    year: "2025 – 2026",
  },
  {
    title: "Thủ khoa / Á khoa Kỳ thi HSG Lịch sử cấp Quận",
    category: "Kỳ thi chọn Học sinh Giỏi Lớp 9",
    year: "2023",
  },
  {
    title: "Học bổng Khuyến khích Học tập Chuyên Ams",
    category: "Trường THPT Chuyên Hà Nội - Amsterdam",
    year: "Các kỳ học",
  },
  {
    title: "Huy chương & Chứng nhận Hòa nhạc Piano Le Rythme",
    category: "Biểu diễn độc tấu & hòa tấu Piano Cổ điển",
    year: "2018, 2020, 2023",
  },
];

const leadershipRoles: LeadershipItem[] = [
  {
    title: "HoHA – Humans of Hanoi-Amsterdam",
    role: "Head of Human Resources (Trưởng ban Nhân sự)",
    timeline: "2025 – Hiện tại",
    description:
      "CLB nhiếp ảnh và nghệ thuật kể chuyện con người trường Ams. Lãnh đạo hoạt động tuyển dụng, đào tạo và gắn kết đội ngũ thành viên.",
  },
  {
    title: "Khối Chuyên Sử – THPT Chuyên Hà Nội - Amsterdam",
    role: "Phó Khối trưởng / Vice Head of Cohort",
    timeline: "2024 – Hiện tại",
    description:
      "Đại diện và điều phối các hoạt động của học sinh chuyên Sử toàn trường; kết nối các thế hệ học sinh chuyên Sử qua các hoạt động truyền thống, học thuật và giao lưu.",
  },
  {
    title: "Camp Blast 2025",
    role: "Tình nguyện viên / Camp Counselor",
    timeline: "2025",
    description:
      "Trại hè thanh thiếu niên; hướng dẫn và hỗ trợ các em trại viên trong các hoạt động rèn luyện kỹ năng mềm, làm việc nhóm và phát triển bản thân.",
  },
];

const affiliations = [
  "THPT Chuyên Hà Nội - Amsterdam",
  "Khối Chuyên Sử Ams",
  "Humans of Hanoi-Amsterdam (HoHA)",
  "High School Help Kit (HSHK)",
  "Le Rythme Concert Series",
  "Camp Blast 2025",
];

export function AwardsSection() {
  return (
    <section id="honors-section" className="w-full py-16 md:py-24 scroll-mt-20">
      {/* Section Header */}
      <div className="mb-12">
        <span className="font-mono text-xs uppercase tracking-wider text-[#D93863] font-semibold">
          04 leadership, activities &amp; honors
        </span>
        <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-[#21151A] tracking-tight mt-1">
          Honors &amp; extracurricular leadership
        </h2>
      </div>

      {/* Metric & Honors Table */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
        {/* Left Column: Number of honors */}
        <div className="md:col-span-4 flex flex-col justify-between bg-white rounded-3xl p-6 sm:p-8 border border-[#21151A]/10 shadow-sm">
          <span className="font-mono text-xs text-[#756369] uppercase tracking-wider">
            academic &amp; artistic
          </span>
          <div className="font-heading font-extrabold text-5xl sm:text-6xl text-[#D93863] my-2">
            6+
          </div>
          <p className="font-sans font-bold text-sm text-[#21151A]">
            Honors &amp; Awards
          </p>
          <span className="font-mono text-xs text-[#756369] mt-1">
            2018 — 2026
          </span>
        </div>

        {/* Right Column: Honors Table */}
        <div className="md:col-span-8 flex flex-col divide-y divide-[#21151A]/10 border-t border-b border-[#21151A]/10 bg-white/50 rounded-2xl p-2 sm:p-4">
          {honors.map((honor, idx) => (
            <div
              key={idx}
              className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-white px-3 rounded-xl transition-colors"
            >
              <div>
                <h4 className="font-heading font-bold text-base text-[#21151A]">
                  {honor.title}
                </h4>
                <p className="font-sans text-xs text-[#756369] mt-0.5">
                  {honor.category}
                </p>
              </div>
              <span className="font-mono text-xs text-[#D93863] font-semibold whitespace-nowrap self-start sm:self-auto bg-[#FFF0F3] px-2.5 py-1 rounded-md">
                {honor.year}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Leadership Positions Sub-grid */}
      <div className="mt-14">
        <h3 className="font-heading font-bold text-xl sm:text-2xl text-[#21151A] mb-6">
          Extracurricular Leadership &amp; Initiatives
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {leadershipRoles.map((role, rIdx) => (
            <div
              key={rIdx}
              className="bg-white rounded-3xl p-6 border border-[#21151A]/10 shadow-sm flex flex-col justify-between gap-4 hover:shadow-md transition-shadow"
            >
              <div>
                <span className="font-mono text-xs text-[#756369] block mb-1">
                  {role.timeline}
                </span>
                <h4 className="font-heading font-bold text-lg text-[#21151A]">
                  {role.title}
                </h4>
                <span className="inline-block mt-2 font-sans text-xs font-semibold text-[#D93863] bg-[#FFF0F3] px-2.5 py-1 rounded-md">
                  {role.role}
                </span>
                <p className="font-sans text-xs sm:text-sm text-[#756369] leading-relaxed mt-3">
                  {role.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Community & Organizations Marquee Pills */}
      <div className="mt-14 pt-8 border-t border-[#21151A]/10">
        <span className="font-mono text-xs uppercase tracking-wider text-[#756369] font-medium block mb-4 text-center sm:text-left">
          Organizations &amp; Cohorts
        </span>
        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3">
          {affiliations.map((item, idx) => (
            <div
              key={idx}
              className="px-4 py-2 bg-white rounded-2xl border border-[#21151A]/10 text-xs font-semibold text-[#21151A] shadow-sm hover:border-[#EF6F8E] transition-colors"
            >
              {item}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
