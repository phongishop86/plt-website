"use client";

import Link from "next/link";
import { useEffect, useId, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { UTILITY_LINKS, SHOW_VERIFIED_CASES } from "@/lib/ecosystem";

const links = [
  { href: "/", label: "Trang chủ" },
  { href: "/#giai-phap-ai", label: "Giải pháp AI" },
  { href: "/#dich-vu", label: "Hệ sinh thái CNTT" },
  ...(SHOW_VERIFIED_CASES ? [{ href: "/#du-an", label: "Dự án" }] : []),
  { href: "/contact", label: "Liên hệ" },
];

/** Navigation for screens below `lg`, where the desktop links are hidden. */
export function MobileNav() {
  const [open, setOpen] = useState(false);
  const panelId = useId();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const mq = window.matchMedia("(min-width: 1024px)");
    const onResize = () => mq.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onResize);
    };
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={open ? "Đóng menu" : "Mở menu"}
        onClick={() => setOpen((v) => !v)}
        className="relative grid h-11 w-11 place-items-center rounded-lg text-primary transition-[background-color,transform] duration-150 ease-out-strong hover:bg-slate-100 active:scale-95"
      >
        <Menu
          className={`absolute h-6 w-6 transition-[opacity,transform,filter] duration-200 ease-out-strong ${
            open ? "scale-50 opacity-0 blur-[2px]" : "scale-100 opacity-100 blur-0"
          }`}
        />
        <X
          className={`absolute h-6 w-6 transition-[opacity,transform,filter] duration-200 ease-out-strong ${
            open ? "scale-100 opacity-100 blur-0" : "scale-50 opacity-0 blur-[2px]"
          }`}
        />
      </button>

      <nav
        id={panelId}
        aria-label="Menu chính"
        aria-hidden={!open}
        inert={!open}
        className={`absolute inset-x-0 top-full border-b bg-white shadow-lg transition-[clip-path,visibility] ease-drawer ${
          open
            ? "visible [clip-path:inset(0_0_0_0)] duration-300"
            : "invisible [clip-path:inset(0_0_100%_0)] duration-200"
        }`}
      >
        <ul className="container mx-auto flex flex-col px-4 py-2">
          {links.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                onClick={() => setOpen(false)}
                className="flex min-h-12 items-center border-b border-slate-100 text-base font-bold text-primary last:border-b-0 hover:text-secondary"
              >
                {l.label}
              </Link>
            </li>
          ))}
          {UTILITY_LINKS.map(({ name, href }) => (
            <li key={href}>
              <a
                href={href}
                {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                onClick={() => setOpen(false)}
                className="flex min-h-12 items-center justify-between border-b border-slate-100 text-base font-bold text-primary hover:text-secondary"
              >
                {name}
                <ArrowUpRight className="h-4 w-4 text-slate-400" aria-hidden="true" />
              </a>
            </li>
          ))}
          <li className="py-3">
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="flex h-12 items-center justify-center rounded-lg bg-gradient-to-r from-secondary to-primary font-bold text-white transition-transform duration-150 ease-out-strong active:scale-[0.97]"
            >
              Nhận tư vấn
            </Link>
          </li>
        </ul>
      </nav>
    </div>
  );
}
