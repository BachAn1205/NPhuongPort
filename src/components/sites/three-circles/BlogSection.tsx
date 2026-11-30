import React from "react";
import Image from "next/image";
import Link from "next/link";

interface BlogPost {
  title: string;
  category: string;
  date: string;
  image: string;
  href: string;
}

const posts: BlogPost[] = [
  {
    title: "why your brand needs a story before a logo",
    category: "branding",
    date: "nov 12, 2025",
    image: "/sites/three-circles/63-rAhx0TkmcnYYZFtki4VKhJbO4.jpg",
    href: "#",
  },
  {
    title: "2025 branding trends that actually matter",
    category: "ui design",
    date: "nov 5, 2025",
    image: "/sites/three-circles/64-A8W14ZlHcpS9tEOuuRNFj5MIuw.jpg",
    href: "#",
  },
  {
    title: "the power of minimalist design in bold branding",
    category: "ui design",
    date: "oct 30, 2025",
    image: "/sites/three-circles/65-MiynMkH9DwYlJHcGF0ByXn84Vww.jpg",
    href: "#",
  },
];

export function BlogSection() {
  return (
    <section id="blog-section" className="w-full py-16 md:py-24">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-[#21151A] tracking-tight">
          our blog
        </h2>
        <Link
          href="#blog-section"
          className="group inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#21151A] hover:text-[#D93863] transition-colors"
        >
          <span>view all blogs</span>
          <span className="group-hover:translate-x-0.5 transition-transform">→</span>
        </Link>
      </div>

      {/* Grid of 3 posts */}
      <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
        {posts.map((post, idx) => (
          <div
            key={idx}
            className="bg-white rounded-3xl p-5 border border-[#21151A]/10 shadow-sm hover:shadow-md transition-all group flex flex-col justify-between"
          >
            <div>
              <h3 className="font-heading font-bold text-base sm:text-lg text-[#21151A] group-hover:text-[#D93863] transition-colors leading-snug">
                {post.title}
              </h3>
              <div className="flex items-center gap-3 mt-2 text-xs text-[#756369]">
                <span className="font-semibold text-[#21151A]">{post.category}</span>
                <span>•</span>
                <span className="font-mono">{post.date}</span>
              </div>
            </div>

            <div className="relative w-full h-44 rounded-2xl overflow-hidden mt-6 bg-[#FCE8ED]/40">
              <Image
                src={post.image}
                alt={post.title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
