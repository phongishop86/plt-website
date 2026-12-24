"use client";

import { useEffect, useId, useRef, useState } from "react";
import { ArrowUpRight, ChevronDown, Download, GraduationCap, Newspaper, Gamepad2, Ticket } from "lucide-react";
import type { SiteLink, IconKey } from "@/lib/ecosystem";

const ICONS = { edu: GraduationCap, news: Newspaper, game: Gamepad2, save: Download, lottery: Ticket } satisfies Record<IconKey, unknown>;

/** Desktop dropdown: trỏ ra các trang con của Phát Lộc Tech. */
export function SiteMenu({ label, heading, items }: { label: string; heading: string; items: SiteLink[] }) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const panelId = useId();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-1 rounded-md py-1 text-sm font-bold text-slate-600 transition-colors hover:text-secondary"
      >
        {label}
        <ChevronDown
          className={`h-4 w-4 transition-transform duration-200 ease-out-strong ${open ? "rotate-180" : ""}`}
        />
      </button>

      <div
        id={panelId}
        inert={!open}
        className={`absolute right-0 top-full z-50 mt-4 w-[22rem] origin-top-right rounded-2xl border border-slate-200 bg-white p-2 shadow-xl transition-[opacity,transform,visibility] ${
          open
            ? "visible scale-100 opacity-100 duration-200 ease-out-strong"
            : "invisible scale-95 opacity-0 duration-150 ease-out-strong"
        }`}
      >
        <p className="px-3 pb-1 pt-2 text-[11px] font-bold uppercase tracking-wider text-slate-500">
          {heading}
        </p>
        <ul>
          {items.map(({ name, desc, href, icon }) => {
            const Icon = ICONS[icon];
            return (
            <li key={href}>
              <a
                href={href}
                {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                onClick={() => setOpen(false)}
                className="group flex items-center gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-slate-50"
              >
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                  <Icon className="h-5 w-5" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-bold text-primary">{name}</span>
                  <span className="block truncate text-xs text-slate-500">{desc}</span>
                </span>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-400 transition-[transform,color] duration-200 ease-out-strong group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-secondary" />
              </a>
            </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
