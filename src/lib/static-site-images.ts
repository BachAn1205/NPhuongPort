export interface StaticSiteImage {
  url: string;
  caption: string | null;
}

/**
 * Hardcoded static image mapping for all uploaded site images.
 * Add new entries here pointing to files in `public/site-images/`.
 */
export const staticSiteImages: Record<string, StaticSiteImage> = {
  about_portrait: {
    url: "/site-images/about_portrait.webp",
    caption: "Ảnh chân dung",
  },
  project_hshk: {
    url: "/site-images/project_hshk.webp",
    caption: "Dự án High School Help Kit (HSHK) / Unboxing Day 2025",
  },
  "art_classical-piano": {
    url: "/site-images/art_classical-piano.webp",
    caption: "Hình ảnh Biểu diễn Piano Cổ điển tại Le Rythme Concert",
  },
};
