import Link from "next/link";
import { ArrowRight, FileText, Handshake, Wrench, Building2 } from "lucide-react";

const FACTS = [
  ["Tên đơn vị", "Công ty TNHH Phát Lộc Tech"],
  ["Mã số thuế", "0319347662"],
  ["Đại diện", "Nguyễn Thanh Phong"],
  ["Địa chỉ", "491/1 Trường Chinh, P. Tân Bình, TP. Hồ Chí Minh"],
];

const PRINCIPLES = [
  { icon: FileText, title: "Báo giá rõ ràng", desc: "Chi tiết từng hạng mục, không phát sinh chi phí ẩn." },
  { icon: Handshake, title: "Một đầu mối", desc: "Từ thiết bị đến vận hành, chỉ cần làm việc với một đội ngũ." },
  { icon: Wrench, title: "Đồng hành sau triển khai", desc: "Bảo trì, xử lý sự cố và nâng cấp khi doanh nghiệp lớn lên." },
];

/** Khối giới thiệu hai cột: nội dung bên trái, hồ sơ pháp lý bên phải (chỉ dữ liệu có thật). */
export function AboutBlock() {
  return (
    <section id="gioi-thieu" className="scroll-mt-24 bg-white py-section">
      <div className="container mx-auto grid items-start gap-12 px-4 lg:grid-cols-12 lg:gap-16">
        <div data-reveal className="lg:col-span-7">
          <p className="mb-3 text-sm font-bold uppercase tracking-widest text-secondary">Về Phát Lộc Tech</p>
          <h2 className="mb-6 text-3xl font-extrabold tracking-tight text-primary md:text-4xl lg:text-5xl">
            Đối tác công nghệ cho <span className="italic text-secondary">doanh nghiệp vừa và nhỏ</span>
          </h2>
          <p className="mb-8 max-w-2xl text-lg leading-relaxed text-slate-600">
            Chúng tôi trang bị thiết bị, dựng hạ tầng mạng, vận hành hệ thống và đưa AI vào công việc hằng ngày để đội ngũ của bạn tập trung vào kinh doanh.
          </p>
          <ul className="mb-8 grid gap-5 sm:grid-cols-3">
            {PRINCIPLES.map(({ icon: Icon, title, desc }) => (
              <li key={title} className="border-t-2 border-secondary pt-4">
                <Icon className="mb-3 h-6 w-6 text-primary" aria-hidden="true" />
                <h3 className="mb-1 font-bold text-primary">{title}</h3>
                <p className="text-sm leading-relaxed text-slate-600">{desc}</p>
              </li>
            ))}
          </ul>
          <Link href="/contact" className="inline-flex items-center gap-2 font-bold text-primary underline decoration-secondary decoration-2 underline-offset-8 transition-colors hover:text-secondary">
            Liên hệ với chúng tôi <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <aside data-reveal className="rounded-2xl bg-navy p-8 text-white shadow-xl lg:col-span-5">
          <div className="mb-6 flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-white/10"><Building2 className="h-6 w-6 text-secondary" aria-hidden="true" /></span>
            <h3 className="text-lg font-bold">Thông tin doanh nghiệp</h3>
          </div>
          <dl className="divide-y divide-navy-line">
            {FACTS.map(([k, v]) => (
              <div key={k} className="grid grid-cols-3 gap-3 py-3.5">
                <dt className="text-sm text-blue-200">{k}</dt>
                <dd className="col-span-2 text-sm font-semibold">{v}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>
    </section>
  );
}
