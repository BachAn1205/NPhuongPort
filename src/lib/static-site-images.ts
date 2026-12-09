/**
 * Bundled image snapshots for records that were previously stored in the
 * database. These are available on the first render while newer uploads can
 * still be loaded from the database in the background.
 */
export const staticSiteImages: Record<
  string,
  { url: string; caption: string | null }
> = {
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
