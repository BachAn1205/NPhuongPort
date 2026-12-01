import type { Metadata } from "next";
import { Bricolage_Grotesque, Be_Vietnam_Pro, JetBrains_Mono } from "next/font/google";
import { LanguageProvider } from "@/context/LanguageContext";
import { SiteImagesProvider } from "@/context/SiteImagesContext";
import "./globals.css";

const bricolageGrotesque = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const beVietnamPro = Be_Vietnam_Pro({
  variable: "--font-be-vietnam",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Đỗ Vũ Nam Phương | History, Social Sciences & Arts Portfolio",
  description:
    "Portfolio cá nhân của Đỗ Vũ Nam Phương - Học sinh Chuyên Sử, Trường THPT Chuyên Hà Nội - Amsterdam (Niên khóa 2024 - 2027).",
  icons: {
    icon: "/sites/three-circles/0-FINFuWlDrvdTGrMGIQHG2CfiNQ.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="vi"
      className={`${bricolageGrotesque.variable} ${beVietnamPro.variable} ${jetbrainsMono.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full font-sans bg-[#FFF6F8] text-[#21151A] antialiased">
        <LanguageProvider>
          <SiteImagesProvider>{children}</SiteImagesProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
