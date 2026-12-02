import { Download, GraduationCap, Newspaper, Ticket, type LucideIcon } from "lucide-react";

export type UtilityLink = {
  name: string;
  desc: string;
  href: string;
  icon: LucideIcon;
};

/** Các trang tiện ích miễn phí của Phát Lộc Tech (subdomain riêng). */
export const UTILITIES: UtilityLink[] = [
  {
    name: "PLT Save",
    desc: "Tải video Facebook, YouTube, Douyin",
    href: "https://save.phatloctech.vn",
    icon: Download,
  },
  {
    name: "PLT News",
    desc: "Tin công nghệ mỗi ngày, nghe được",
    href: "https://news.phatloctech.vn",
    icon: Newspaper,
  },
  {
    name: "PLT Edu",
    desc: "Góc học tập và tài liệu",
    href: "https://edu.phatloctech.vn",
    icon: GraduationCap,
  },
  {
    name: "PLT Xổ Số",
    desc: "Kết quả xổ số, dò vé nhanh",
    href: "https://kqxs.phatloctech.vn",
    icon: Ticket,
  },
];
