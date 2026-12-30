"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowRight, Check, Play, RotateCcw } from "lucide-react";

type Tone = "orange" | "blue" | "green";
type NodeDef = { id: string; title: string; tone: Tone; rows: [string, string][] };

const TONE: Record<Tone, string> = {
  orange: "bg-accent",
  blue: "bg-secondary",
  green: "bg-success text-navy",
};
const SOCKET: Record<Tone, string> = {
  orange: "bg-accent",
  blue: "bg-secondary",
  green: "bg-success",
};

const A: NodeDef = {
  id: "a",
  title: "Tiếp nhận nhu cầu",
  tone: "orange",
  rows: [
    ["Kênh", "Điện thoại · Zalo · Form"],
    ["Nơi làm việc", "Văn phòng · Cửa hàng · Xưởng"],
    ["Phản hồi", "Nhân viên gọi lại"],
  ],
};
const B: NodeDef = {
  id: "b",
  title: "Khảo sát & thiết kế",
  tone: "blue",
  rows: [
    ["Khảo sát", "Tại chỗ"],
    ["Đề xuất", "Theo ngân sách"],
    ["Báo giá", "Rõ từng hạng mục"],
  ],
};
const C1: NodeDef = {
  id: "c1",
  title: "Hạ tầng",
  tone: "blue",
  rows: [
    ["Mạng", "LAN · WiFi"],
    ["An ninh", "Camera giám sát"],
    ["Dữ liệu", "Máy chủ · Sao lưu"],
    ["Thiết bị", "Máy tính · Máy in"],
  ],
};
const C2: NodeDef = {
  id: "c2",
  title: "Phần mềm & AI",
  tone: "green",
  rows: [
    ["Pháp lý số", "Chữ ký số · Hóa đơn điện tử"],
    ["Bản quyền", "Phần mềm chính hãng"],
    ["Trợ lý", "AI cho đội IT"],
  ],
};
const D: NodeDef = {
  id: "d",
  title: "Vận hành & bảo trì",
  tone: "orange",
  rows: [
    ["Hỗ trợ", "IT Helpdesk"],
    ["Bảo trì", "Định kỳ"],
    ["Bàn giao", "Hướng dẫn sử dụng"],
  ],
};

// Thứ tự chạy: 0 = A, 1 = B, 2 = C1 + C2 (song song), 3 = D, 4 = xong
const STEP_OF: Record<string, number> = { a: 0, b: 1, c1: 2, c2: 2, d: 3 };
const STEP_MS = 900;

function stateOf(id: string, step: number): "idle" | "running" | "done" {
  if (step < 0) return "idle";
  const s = STEP_OF[id];
  if (step > s) return "done";
  if (step === s) return "running";
  return "idle";
}

function Node({ def, step }: { def: NodeDef; step: number }) {
  const state = stateOf(def.id, step);
  return (
    <div
      data-state={state}
      className="node-card relative w-full rounded-xl border border-navy-line bg-navy-2 text-left shadow-lg lg:h-56"
    >
      <span className={`absolute -left-1.5 top-1/2 hidden h-3 w-3 -translate-y-1/2 rounded-full border-2 border-navy-2 lg:block ${SOCKET[def.tone]} ${def.id === "a" ? "lg:hidden" : ""}`} aria-hidden="true" />
      <span className={`absolute -right-1.5 top-1/2 hidden h-3 w-3 -translate-y-1/2 rounded-full border-2 border-navy-2 lg:block ${SOCKET[def.tone]} ${def.id === "d" ? "lg:hidden" : ""}`} aria-hidden="true" />
      <div className={`flex items-center justify-between rounded-t-xl px-4 py-2.5 text-sm font-black text-white ${TONE[def.tone]}`}>
        <span>{def.title}</span>
        {state === "done" && <Check className="h-4 w-4" aria-label="Hoàn tất" />}
      </div>
      <div className="relative h-0.5 bg-navy-line">
        {state === "running" && <span key={step} className="node-bar absolute inset-0 bg-success" />}
      </div>
      <ul className="space-y-2 p-4">
        {def.rows.map(([k, v]) => (
          <li key={k} className="flex items-center justify-between gap-3 text-xs">
            <span className="shrink-0 text-slate-400">{k}</span>
            <span className="rounded-md border border-navy-line bg-navy px-2 py-1 text-right font-semibold text-slate-100">{v}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Wires({ paths, activeFrom }: { paths: string[]; activeFrom: boolean }) {
  return (
    <svg className="hidden h-full w-full lg:block" viewBox="0 0 72 480" preserveAspectRatio="none" aria-hidden="true">
      {paths.map((d) => (
        <path key={d} d={d} className="wire" vectorEffect="non-scaling-stroke" stroke={activeFrom ? "#00D084" : "rgba(6,147,227,0.55)"} />
      ))}
    </svg>
  );
}

function Down({ show }: { show: boolean }) {
  return show ? <ArrowDown className="mx-auto h-5 w-5 text-secondary lg:hidden" aria-hidden="true" /> : null;
}

export function WorkflowGraph() {
  const [step, setStep] = useState(-1);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

  const run = () => {
    if (timer.current) clearTimeout(timer.current);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setStep(4);
      return;
    }
    const tick = (s: number) => {
      setStep(s);
      if (s < 4) timer.current = setTimeout(() => tick(s + 1), STEP_MS);
    };
    tick(0);
  };
  const reset = () => {
    if (timer.current) clearTimeout(timer.current);
    setStep(-1);
  };

  const running = step >= 0 && step < 4;
  const finished = step === 4;

  return (
    <div className="mx-auto max-w-6xl">
      <div className="relative overflow-hidden rounded-3xl border border-navy-line bg-navy p-5 md:p-8 [background-image:radial-gradient(rgba(255,255,255,0.07)_1px,transparent_1px)] [background-size:24px_24px]">
        <div className="relative grid grid-cols-1 items-center gap-3 lg:grid-cols-[1fr_72px_1fr_72px_1fr_72px_1fr] lg:gap-0">
          <Node def={A} step={step} />
          <Down show />
          <Wires paths={["M0 240 C36 240 36 240 72 240"]} activeFrom={step > 0} />

          <Node def={B} step={step} />
          <Down show />
          <Wires paths={["M0 240 C36 240 36 112 72 112", "M0 240 C36 240 36 368 72 368"]} activeFrom={step > 1} />

          <div className="flex flex-col gap-3 lg:gap-8">
            <Node def={C1} step={step} />
            <Node def={C2} step={step} />
          </div>
          <Down show />
          <Wires paths={["M0 112 C36 112 36 240 72 240", "M0 368 C36 368 36 240 72 240"]} activeFrom={step > 2} />

          <Node def={D} step={step} />
        </div>

        <div className="relative mt-8 flex flex-col items-center justify-between gap-4 rounded-xl border border-navy-line bg-navy-2/80 px-5 py-4 md:flex-row">
          <p className="text-sm text-slate-300" aria-live="polite">
            {finished ? (
              <span className="font-bold text-success">Hoàn tất: hệ thống chạy ổn định, có người hỗ trợ lâu dài.</span>
            ) : running ? (
              "Đang chạy quy trình…"
            ) : (
              "Bấm chạy để xem một dự án đi qua từng bước."
            )}
          </p>
          <div className="flex flex-wrap items-center gap-3">
            {(running || finished) && (
              <button type="button" onClick={reset} className="inline-flex items-center gap-2 rounded-lg border border-navy-line px-4 py-2.5 text-sm font-bold text-slate-200 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
                <RotateCcw className="h-4 w-4" aria-hidden="true" /> Làm lại
              </button>
            )}
            <button type="button" onClick={run} disabled={running} className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-black text-white hover:bg-accent-hover disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
              <Play className="h-4 w-4" aria-hidden="true" /> Chạy quy trình
            </button>
            <a href="#bao-gia" className="inline-flex items-center gap-2 rounded-lg border border-secondary px-5 py-2.5 text-sm font-bold text-white hover:bg-secondary/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
              Nhận tư vấn <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
