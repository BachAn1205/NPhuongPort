import type { Metadata } from "next";
import { Bricolage_Grotesque, Be_Vietnam_Pro, Anonymous_Pro } from "next/font/google";
import "./globals.css";

const bricolageGrotesque = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const beVietnamPro = Be_Vietnam_Pro({
  variable: "--font-be-vietnam",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const anonymousPro = Anonymous_Pro({
  variable: "--font-anonymous",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "three circles - One-Page Creative Studio Template",
  description: "we combine insight, strategy, and design to help you move forward confidently, achieving results that last and make an impact.",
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
      lang="en"
      className={`${bricolageGrotesque.variable} ${beVietnamPro.variable} ${anonymousPro.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full font-sans bg-[#FFFDEA] text-[#1C1B18] antialiased">
        {children}
      </body>
    </html>
  );
}
