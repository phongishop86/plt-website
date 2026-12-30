"use client";

import { useState } from "react";
import { Building2, Store, Factory, ArrowRight, RotateCw, type LucideIcon } from "lucide-react";

type Need = { title: string; hint: string; icon: LucideIcon; items: string[] };

const NEEDS: Need[] = [
  {
    title: "Văn phòng nhỏ",
    hint: "5–30 nhân sự",
    icon: Building2,
    items: ["Mạng LAN, WiFi ổn định", "Máy tính, máy in, thiết bị văn phòng", "Email, chữ ký số, hóa đơn điện tử", "IT Helpdesk xử lý sự cố"],
  },
  {
    title: "Cửa hàng, quán",
    hint: "Bán lẻ, dịch vụ",
    icon: Store,
    items: ["Camera an ninh giám sát", "Máy tính tiền, máy in hóa đơn", "WiFi cho khách, mạng nội bộ", "Phần mềm quản lý bán hàng"],
  },
  {
    title: "Xưởng, kho",
    hint: "Nhiều khu vực",
    icon: Factory,
    items: ["Camera nhiều điểm, lưu trữ lâu", "Hạ tầng mạng diện rộng", "Máy chủ, sao lưu dữ liệu", "Bảo trì định kỳ"],
  },
];

function NeedCard({ need }: { need: Need }) {
  const [flipped, setFlipped] = useState(false);
  const Icon = need.icon;
  return (
    <div className="flip h-72" data-flipped={flipped}>
      <div className="flip-inner">
        <button
          type="button"
          aria-pressed={flipped}
          onClick={() => setFlipped((v) => !v)}
          className="flip-face flex flex-col items-start justify-between rounded-2xl border border-slate-200 bg-white p-7 text-left shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
        >
          <span className="flex h-14 w-14 items-center justify-center rounded-xl bg-blue-50 text-secondary">
            <Icon className="h-7 w-7" aria-hidden="true" />
          </span>
          <span>
            <span className="block text-2xl font-black italic text-primary">{need.title}</span>
            <span className="mt-1 block text-sm text-slate-500">{need.hint}</span>
          </span>
          <span className="inline-flex items-center gap-2 text-sm font-bold text-secondary">
            <RotateCw className="h-4 w-4" aria-hidden="true" /> Lật xem cần gì
          </span>
        </button>
        <div className="flip-face flip-back flex flex-col justify-between rounded-2xl bg-gradient-to-br from-primary to-navy p-7 text-white">
          <p className="text-sm font-bold uppercase tracking-widest text-blue-200">{need.title}</p>
          <ul className="space-y-2 text-sm text-slate-200">
            {need.items.map((i) => (
              <li key={i} className="flex gap-2">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-secondary" aria-hidden="true" />
                {i}
              </li>
            ))}
          </ul>
          <a
            href="#bao-gia"
            tabIndex={flipped ? 0 : -1}
            className="inline-flex items-center gap-2 text-sm font-bold text-white underline-offset-4 hover:underline"
          >
            Nhận tư vấn cho {need.title.toLowerCase()} <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}

export function NeedCards() {
  return (
    <div className="mx-auto grid max-w-5xl grid-cols-1 gap-6 md:grid-cols-3" data-reveal>
      {NEEDS.map((n) => (
        <NeedCard key={n.title} need={n} />
      ))}
    </div>
  );
}
