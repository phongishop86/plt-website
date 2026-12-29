import type { Metadata } from "next";

// page.tsx của /contact là "use client" nên không khai báo metadata được – đặt ở layout này
export const metadata: Metadata = {
  title: "Liên hệ & hợp tác | Phát Lộc Tech",
  description:
    "Liên hệ Phát Lộc Tech: 491/1 Trường Chinh, Phường Tân Bình, TP.HCM. Hotline 0932 685 794. Tư vấn, khảo sát và báo giá miễn phí.",
  alternates: { canonical: "/contact" },
  openGraph: {
    url: "/contact",
    title: "Liên hệ & hợp tác | Phát Lộc Tech",
    description: "Hotline 0932 685 794 – 491/1 Trường Chinh, Phường Tân Bình, TP.HCM.",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Phát Lộc Tech" }],
  },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
