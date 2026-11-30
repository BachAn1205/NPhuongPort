import React from "react";
import { ImagePlaceholder } from "./ImagePlaceholder";

interface ReflectionItem {
  name: string;
  role: string;
  quotePrompt: string;
}

const communityReflections: ReflectionItem[] = [
  {
    name: "[Đang đợi thông tin: Họ tên]",
    role: "Cố vấn / Giáo viên hướng dẫn",
    quotePrompt:
      "[Đang đợi thông tin: Cảm nhận và nhận xét từ thầy cô, cố vấn học thuật môn Lịch sử]",
  },
  {
    name: "[Đang đợi thông tin: Họ tên]",
    role: "Đồng nghiệp ban điều hành High School Help Kit",
    quotePrompt:
      "[Đang đợi thông tin: Chia sẻ về trải nghiệm làm việc cùng Nam Phương tại HSHK và sự kiện Unboxing Day]",
  },
  {
    name: "[Đang đợi thông tin: Họ tên]",
    role: "Học sinh được cố vấn (Dự án Advisor x Advisee)",
    quotePrompt:
      "[Đang đợi thông tin: Cảm nhận của học sinh lớp 9 về sự đồng hành và phương pháp ôn thi chuyên Sử]",
  },
  {
    name: "[Đang đợi thông tin: Họ tên]",
    role: "Thành viên Khối Chuyên Sử / CLB HoHA Ams",
    quotePrompt:
      "[Đang đợi thông tin: Đánh giá về tinh thần trách nhiệm và khả năng kết nối trong các hoạt động ngoại khóa]",
  },
];

export function TestimonialsSection() {
  return (
    <section id="testimonial-section" className="w-full py-16 md:py-24 scroll-mt-20">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
        <div>
          <span className="font-mono text-xs uppercase tracking-wider text-[#D93863] font-semibold">
            community &amp; mentorship
          </span>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-[#21151A] tracking-tight mt-1">
            Voices &amp; collaborative reflections
          </h2>
        </div>
        <p className="font-sans text-xs sm:text-sm text-[#756369] max-w-xs">
          Góc nhìn và chia sẻ từ thầy cô, đồng đội và học sinh đồng hành
        </p>
      </div>

      {/* Grid of Testimonial Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {communityReflections.map((item, idx) => (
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
                  label="Avatar"
                  sublabel="[Chờ ảnh]"
                  aspect="aspect-square"
                  className="w-full h-full text-[9px] p-1"
                />
              </div>
            </div>

            {/* Waiting Quote */}
            <div className="p-3.5 bg-white/70 rounded-xl border border-dashed border-[#EF6F8E]/30 text-xs sm:text-sm text-[#756369] italic leading-relaxed">
              &ldquo;{item.quotePrompt}&rdquo;
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
