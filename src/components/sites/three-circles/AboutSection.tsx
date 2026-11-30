import React from "react";
import Image from "next/image";
import { ImagePlaceholder } from "./ImagePlaceholder";

export function AboutSection() {
  const academicInterests = [
    "Vietnamese History & Culture",
    "Social Sciences",
    "Youth Education & Community Impact",
    "Theatre & Musical Arts",
    "Classical Piano",
  ];

  return (
    <section id="about-section" className="w-full py-16 md:py-24">
      {/* Big Impact Statement */}
      <div className="max-w-2xl">
        <span className="font-mono text-xs uppercase tracking-wider text-[#D93863] font-semibold">
          01 about
        </span>
        <h2 className="font-heading font-extrabold text-2xl sm:text-3xl md:text-4xl text-[#21151A] leading-[1.2] tracking-tight mt-2">
          Social sciences, history &amp;{" "}
          <span className="text-[#D93863]">human storytelling</span>.
        </h2>
      </div>

      {/* Narrative Card */}
      <div className="relative mt-12 bg-white rounded-3xl p-6 sm:p-10 md:p-12 border border-[#21151A]/10 shadow-xl">
        {/* Metal paperclip graphic accessory at top right */}
        <div className="absolute -top-4 right-8 sm:right-14 w-7 h-16 z-20 pointer-events-none drop-shadow">
          <Image
            src="/sites/three-circles/27-17DMTvim49YUVPrBQP9hPqmcaY.png"
            alt="Paperclip graphic"
            fill
            className="object-contain"
          />
        </div>

        {/* Card Header: Title & Portrait Placeholder */}
        <div className="flex flex-col-reverse sm:flex-row sm:items-start justify-between gap-6 pb-6 border-b border-[#21151A]/10">
          <div>
            <span className="font-mono text-xs text-[#756369] uppercase tracking-wider">
              short bio &amp; personal narrative
            </span>
            <h3 className="font-heading font-bold text-xl sm:text-2xl text-[#21151A] mt-1">
              Đỗ Vũ Nam Phương
            </h3>
            <p className="font-sans font-medium text-xs sm:text-sm text-[#D93863] mt-0.5">
              Hanoi - Amsterdam High School for the Gifted • Class of 2027
            </p>
          </div>

          <div className="w-24 h-24 sm:w-28 sm:h-28 flex-shrink-0">
            <ImagePlaceholder
              label="Ảnh chân dung"
              sublabel="[Đang đợi thông tin ảnh]"
              aspect="aspect-square"
              className="w-full h-full text-[11px]"
            />
          </div>
        </div>

        {/* Narrative Body Copy (Pending User Input) */}
        <div className="mt-8 space-y-4 font-sans text-sm sm:text-base text-[#756369] leading-relaxed">
          <div className="p-5 sm:p-6 bg-[#FFF6F8] rounded-2xl border-2 border-dashed border-[#EF6F8E]/40 text-[#21151A]">
            <div className="flex items-center gap-2 mb-2">
              <span className="inline-block w-2.5 h-2.5 rounded-full bg-[#EF6F8E] animate-pulse"></span>
              <span className="font-mono text-xs font-bold text-[#D93863] uppercase tracking-wider">
                [Đang đợi thông tin: Body Copy (150–220 từ tiếng Anh)]
              </span>
            </div>
            <p className="text-xs sm:text-sm text-[#756369] leading-relaxed mb-3">
              Cần trả lời 4 định hướng nội dung cốt lõi:
            </p>
            <ul className="text-xs sm:text-sm text-[#756369] list-disc list-inside space-y-1.5 ml-1">
              <li>
                <strong className="text-[#21151A]">Vì sao chọn Chuyên Sử?</strong> Điều gì về lịch sử và khoa học xã hội khiến bạn say mê (cách con người tư duy, cách xã hội vận hành qua các thời kỳ, bài học từ quá khứ)?
              </li>
              <li>
                <strong className="text-[#21151A]">Sự kết hợp học thuật &amp; ngoại khóa:</strong> Việc học Sử ảnh hưởng thế nào đến cách bạn làm dự án cộng đồng (HSHK) và hoạt động nghệ thuật?
              </li>
              <li>
                <strong className="text-[#21151A]">Góc nhìn toàn cầu:</strong> Bạn nhìn nhận vai trò của một học sinh chuyên Sử Việt Nam trong bối cảnh toàn cầu như thế nào (hiểu nguồn cội để bước ra thế giới)?
              </li>
              <li>
                <strong className="text-[#21151A]">Mục tiêu/hướng đi tương lai:</strong> Bạn muốn dùng nền tảng này để làm gì tiếp theo?
              </li>
            </ul>
          </div>
        </div>

        {/* Highlight Pull Quote Box */}
        <div className="mt-8 p-5 sm:p-6 bg-[#FEE79A]/30 rounded-2xl border border-dashed border-[#FEE79A] text-center sm:text-left">
          <span className="font-mono text-xs uppercase tracking-wider text-[#D93863] font-semibold block mb-1">
            Pull Quote / Highlight Text
          </span>
          <p className="font-sans font-semibold text-sm sm:text-base text-[#21151A] leading-relaxed italic">
            &ldquo;[Đang đợi thông tin: Một thói quen nhỏ hoặc góc nhìn cá nhân phản ánh con người thật]&rdquo;
          </p>
        </div>

        {/* Academic Interests Tags */}
        <div className="mt-8 pt-6 border-t border-[#21151A]/10">
          <span className="font-mono text-xs uppercase tracking-wider text-[#756369] font-medium block mb-3">
            Academic Interests Tags
          </span>
          <div className="flex flex-wrap gap-2">
            {academicInterests.map((interest, idx) => (
              <span
                key={idx}
                className="px-3.5 py-1.5 bg-[#FFF0F3] text-[#21151A] text-xs font-semibold rounded-xl border border-[#EF6F8E]/20 hover:border-[#EF6F8E]/50 transition-colors"
              >
                {interest}
              </span>
            ))}
          </div>
        </div>

        {/* Research & Independent Study */}
        <div className="mt-8 pt-6 border-t border-[#21151A]/10">
          <span className="font-mono text-xs uppercase tracking-wider text-[#756369] font-medium block mb-2">
            Research &amp; Independent Study
          </span>
          <div className="p-4 bg-[#FFF6F8] rounded-2xl border border-[#21151A]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h4 className="font-heading font-bold text-sm sm:text-base text-[#21151A]">
                Lịch sử và Văn hóa Việt Nam qua lăng kính người trẻ
              </h4>
              <p className="text-xs text-[#756369] mt-0.5">
                Đề tài nghiên cứu độc lập &amp; báo cáo chuyên sâu
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#EF6F8E]/10 text-[#D93863] text-xs font-semibold rounded-full border border-[#EF6F8E]/30 whitespace-nowrap self-start sm:self-auto">
              <span className="w-1.5 h-1.5 rounded-full bg-[#EF6F8E]"></span>
              [Đang đợi thông tin: Chờ bổ sung báo cáo/nghiên cứu sau]
            </span>
          </div>
        </div>

        {/* Sign-off */}
        <div className="mt-8 pt-4">
          <p className="text-xs text-[#756369]">sincerely,</p>
          <h4 className="font-heading font-bold text-lg sm:text-xl text-[#21151A] mt-0.5">
            Đỗ Vũ Nam Phương
          </h4>
          <p className="text-xs text-[#756369]">
            History-Specialized Student • Hanoi - Amsterdam High School for the Gifted
          </p>
        </div>
      </div>
    </section>
  );
}
