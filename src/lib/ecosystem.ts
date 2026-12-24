export type IconKey = "edu" | "news" | "game" | "save" | "lottery";
export type SiteLink = { name: string; desc: string; href: string; icon: IconKey };

/**
 * Bật lại khối "Dự án tiêu biểu" và "Khách hàng nói gì" CHỈ KHI có dữ liệu thật
 * đã được khách đồng ý công khai (tên đơn vị, nội dung, liên kết chi tiết).
 */
export const SHOW_VERIFIED_CASES = false;

/** Tầng 2 – Học tập & tri thức: hiện trên menu chính. */
export const LEARN_LINKS: SiteLink[] = [
  { name: "PLT Edu", desc: "Học tập, luyện thi, học AI", href: "https://edu.phatloctech.vn", icon: "edu" },
  { name: "PLT News", desc: "Tin công nghệ mỗi ngày, nghe được", href: "https://news.phatloctech.vn", icon: "news" },
];

/** Tầng 3 – Sản phẩm cộng đồng: chỉ đặt ở chân trang. */
export const COMMUNITY_LINKS: SiteLink[] = [
  { name: "PLT Logic (game)", desc: "Cờ Cá Ngựa, Tỉ Phú Việt", href: "/game/index.html", icon: "game" },
  { name: "PLT Save", desc: "Công cụ tải video", href: "https://save.phatloctech.vn", icon: "save" },
  { name: "PLT Xổ Số", desc: "Kết quả xổ số, dò vé", href: "https://kqxs.phatloctech.vn", icon: "lottery" },
];
