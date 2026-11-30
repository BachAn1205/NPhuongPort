"use client";

import React, { useState } from "react";
import Image from "next/image";

export function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [regarding, setRegarding] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact-section" className="w-full pt-16 pb-8 md:pt-24 md:pb-12 scroll-mt-20">
      <div className="relative max-w-3xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-10">
          <span className="font-mono text-xs uppercase tracking-wider text-[#D93863] font-semibold">
            05 contact &amp; cv
          </span>
          <h2 className="font-heading font-extrabold text-2xl sm:text-3xl md:text-4xl text-[#21151A] tracking-tight mt-1">
            Let&rsquo;s Connect &amp; Create Meaningful Stories
          </h2>
          <p className="font-sans text-xs sm:text-sm text-[#756369] mt-2 max-w-lg mx-auto">
            Mở rộng cơ hội hợp tác trong các dự án cộng đồng, nghiên cứu văn hóa – lịch sử, và hoạt động nghệ thuật.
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
                Cảm ơn bạn đã gửi lời nhắn!
              </h3>
              <p className="text-sm text-[#756369]">
                Nam Phương sẽ phản hồi tới bạn qua email sớm nhất có thể.
              </p>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="space-y-6 font-sans text-sm sm:text-base leading-loose text-[#21151A]"
            >
              <div className="flex flex-wrap items-baseline gap-2">
                <span>Xin chào Nam Phương, tôi là</span>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="họ và tên"
                  className="border-b border-[#21151A]/30 px-2 py-0.5 outline-none focus:border-[#EF6F8E] bg-transparent min-w-[140px] text-[#21151A] font-medium"
                />
                <span>, email của tôi là</span>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="địa chỉ email"
                  className="border-b border-[#21151A]/30 px-2 py-0.5 outline-none focus:border-[#EF6F8E] bg-transparent min-w-[180px] text-[#21151A] font-medium"
                />
              </div>

              <div className="flex flex-wrap items-baseline gap-2">
                <span>, tôi muốn liên hệ về</span>
                <input
                  type="text"
                  value={regarding}
                  onChange={(e) => setRegarding(e.target.value)}
                  placeholder="dự án cộng đồng, nghiên cứu, nghệ thuật..."
                  className="border-b border-[#21151A]/30 px-2 py-0.5 outline-none focus:border-[#EF6F8E] bg-transparent flex-1 min-w-[200px] text-[#21151A] font-medium"
                />
              </div>

              <div className="pt-2">
                <label className="block text-sm text-[#756369] mb-2 font-medium">
                  Nội dung chi tiết:
                </label>
                <textarea
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Chia sẻ ý tưởng, mục tiêu hoặc lời nhắn gửi của bạn..."
                  className="w-full p-4 rounded-2xl border border-dashed border-[#D4BAC2] bg-[#FFF6F8]/70 text-sm outline-none focus:border-[#EF6F8E] text-[#21151A] resize-none"
                />
              </div>

              <div className="pt-4 flex justify-center">
                <button
                  type="submit"
                  className="px-8 py-3.5 sm:px-10 sm:py-4 bg-[#21151A] text-white rounded-xl font-medium text-sm sm:text-base hover:bg-[#150D10] transition-all active:scale-95 shadow-md"
                >
                  Gửi lời nhắn
                </button>
              </div>
            </form>
          )}

          {/* Direct Contact & Waiting Info Bar */}
          <div className="mt-8 pt-8 border-t border-[#21151A]/10 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
            <div className="bg-[#FFF6F8] p-3 rounded-xl border border-[#EF6F8E]/20">
              <span className="font-mono text-[10px] text-[#756369] uppercase tracking-wider block mb-1">
                Email Liên Hệ
              </span>
              <span className="font-semibold text-[#D93863]">
                [Đang đợi thông tin: Email Address]
              </span>
            </div>

            <div className="bg-[#FFF6F8] p-3 rounded-xl border border-[#EF6F8E]/20">
              <span className="font-mono text-[10px] text-[#756369] uppercase tracking-wider block mb-1">
                Địa Điểm
              </span>
              <span className="font-semibold text-[#21151A]">
                Hà Nội, Việt Nam
              </span>
            </div>

            <div className="bg-[#FFF6F8] p-3 rounded-xl border border-[#EF6F8E]/20">
              <span className="font-mono text-[10px] text-[#756369] uppercase tracking-wider block mb-1">
                Resume / CV
              </span>
              <span className="font-semibold text-[#D93863]">
                [Đang đợi thông tin: Link to Resume]
              </span>
            </div>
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
