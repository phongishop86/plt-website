import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FloatingContact } from "@/components/FloatingContact";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "vietnamese"],
});

const SITE_TITLE = "Phát Lộc Tech - Giải pháp CNTT toàn diện cho doanh nghiệp";
const SITE_DESCRIPTION = "Phát Lộc Tech cung cấp máy tính doanh nghiệp, camera giám sát, hạ tầng mạng, dịch vụ IT thuê ngoài và phần mềm quản lý chuyên nghiệp.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.phatloctech.vn"),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  alternates: { canonical: "/" },
  // Ảnh + tiêu đề hiện ra khi chia sẻ link lên Facebook, Zalo, Messenger
  openGraph: {
    type: "website",
    locale: "vi_VN",
    url: "/",
    siteName: "Phát Lộc Tech",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Phát Lộc Tech" }],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi">
      <body
        className={`${inter.variable} font-sans antialiased min-h-screen flex flex-col bg-background text-foreground`}
      >
        <Header />
        <main className="flex-grow">
          {children}
        </main>
        <Footer />
        <FloatingContact />
      </body>
    </html>
  );
}
