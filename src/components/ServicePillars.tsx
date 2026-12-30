import Link from "next/link";
import { ArrowRight, Server, Laptop, Shield, HeadphonesIcon, Cloud, Bot } from "lucide-react";

const PILLARS = [
  { icon: Server, title: "Hạ tầng mạng", items: ["Thiết kế LAN, WiFi", "Firewall, bảo mật mạng", "Server an toàn"] },
  { icon: Laptop, title: "Máy tính và thiết bị văn phòng", items: ["PC, laptop đồng bộ", "Máy in, máy chiếu", "Linh kiện, nâng cấp"] },
  { icon: Shield, title: "Camera giám sát", items: ["Văn phòng, cửa hàng", "Nhà xưởng, kho", "Xem từ xa trên điện thoại"] },
  { icon: HeadphonesIcon, title: "Dịch vụ IT", items: ["IT Helpdesk", "Bảo trì định kỳ", "Xử lý sự cố"] },
  { icon: Cloud, title: "Phần mềm và số hóa", items: ["Chữ ký số", "Hóa đơn điện tử", "Phần mềm quản lý"] },
  { icon: Bot, title: "Giải pháp AI", items: ["Trợ lý tra cứu kỹ thuật", "Tự động hóa việc lặp lại", "Dữ liệu bảo mật"] },
];

/** Lưới thẻ dịch vụ: biểu tượng, tiêu đề, danh sách gạch đầu dòng (học cách chia nhóm dịch vụ rõ ràng). */
export function ServicePillars() {
  return (
    <section id="dich-vu" className="scroll-mt-24 border-t border-slate-100 bg-slate-50 py-section">
      <div className="container mx-auto px-4">
        <div className="mb-12 max-w-2xl">
          <p className="mb-3 text-sm font-bold uppercase tracking-widest text-secondary">Dịch vụ</p>
          <h2 className="mb-4 text-3xl font-extrabold tracking-tight text-primary md:text-4xl lg:text-5xl">
            Sáu nhóm việc, <span className="italic text-secondary">một đầu mối</span>
          </h2>
          <p className="text-lg text-slate-600">Từ trang bị thiết bị đến vận hành hạ tầng và số hóa quy trình.</p>
        </div>
        <div data-reveal className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PILLARS.map(({ icon: Icon, title, items }, i) => (
            <article
              key={title}
              className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-7 transition-[transform,box-shadow] duration-200 ease-out-strong hover:-translate-y-1 hover:shadow-xl"
            >
              <span className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-secondary to-primary transition-transform duration-300 ease-out-strong group-hover:scale-x-100" aria-hidden="true" />
              <div className="mb-6 flex items-start justify-between">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-secondary transition-colors group-hover:bg-primary group-hover:text-white">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <span className="font-mono text-sm font-bold text-slate-300">{String(i + 1).padStart(2, "0")}</span>
              </div>
              <h3 className="mb-4 text-xl font-bold text-primary">{title}</h3>
              <ul className="mb-6 space-y-2 text-slate-600">
                {items.map((t) => (
                  <li key={t} className="flex gap-2.5"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />{t}</li>
                ))}
              </ul>
              <Link href="#bao-gia" className="inline-flex items-center gap-1.5 text-sm font-bold text-secondary transition-colors hover:text-primary">
                Nhận tư vấn <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
