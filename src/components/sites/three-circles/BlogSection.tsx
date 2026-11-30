import React from "react";
import { ImagePlaceholder } from "./ImagePlaceholder";

interface WritingPost {
  title: string;
  category: string;
  status: string;
  imageLabel: string;
}

const posts: WritingPost[] = [
  {
    title: "Lịch sử và Văn hóa Việt Nam qua lăng kính người trẻ",
    category: "Nghiên cứu độc lập",
    status: "[Đang đợi thông tin: Báo cáo nghiên cứu]",
    imageLabel: "Hình ảnh nghiên cứu Lịch sử & Văn hóa Việt Nam",
  },
  {
    title: "Hồi Ức Vỡ: Góc nhìn lịch sử & tâm lý nhân vật qua nghệ thuật sân khấu",
    category: "Tiểu luận nghệ thuật",
    status: "[Đang đợi thông tin: Bài viết phản tư]",
    imageLabel: "Hình ảnh sân khấu kịch & tư liệu nhân vật",
  },
  {
    title: "Phương pháp tư duy dòng sự kiện & kỹ năng viết luận chuyên Sử",
    category: "Tài liệu học thuật",
    status: "[Đang đợi thông tin: Bài viết chia sẻ]",
    imageLabel: "Hình ảnh tài liệu & sơ đồ tư duy Lịch sử",
  },
];

export function BlogSection() {
  return (
    <section id="blog-section" className="w-full py-16 md:py-24 scroll-mt-20">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
        <div>
          <span className="font-mono text-xs uppercase tracking-wider text-[#D93863] font-semibold">
            writings &amp; research
          </span>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-[#21151A] tracking-tight mt-1">
            Historical reflections &amp; essays
          </h2>
        </div>
        <p className="font-sans text-xs sm:text-sm text-[#756369] max-w-xs">
          Các bài viết, góc nhìn học thuật và tài liệu nghiên cứu độc lập
        </p>
      </div>

      {/* Grid of 3 posts */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {posts.map((post, idx) => (
          <div
            key={idx}
            className="bg-white rounded-3xl p-5 border border-[#21151A]/10 shadow-sm hover:shadow-md transition-all group flex flex-col justify-between"
          >
            <div>
              {/* Media Placeholder */}
              <div className="mb-4">
                <ImagePlaceholder
                  label={post.imageLabel}
                  sublabel="[Đang đợi thông tin ảnh]"
                  aspect="aspect-[16/10]"
                  height="h-36 sm:h-40"
                  className="w-full"
                />
              </div>

              {/* Category */}
              <span className="font-mono text-[11px] text-[#D93863] font-semibold uppercase tracking-wider">
                {post.category}
              </span>

              {/* Title */}
              <h3 className="font-heading font-bold text-base sm:text-lg text-[#21151A] group-hover:text-[#D93863] transition-colors mt-1.5 leading-snug">
                {post.title}
              </h3>
            </div>

            {/* Waiting info tag */}
            <div className="mt-5 pt-3 border-t border-[#21151A]/10">
              <span className="inline-block text-[11px] font-mono text-[#756369] italic">
                {post.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
