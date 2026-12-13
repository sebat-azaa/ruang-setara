"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { NAV_ITEMS, SITE_INFO } from "@/data/workshop";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  const isRouteActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-50 bg-[#0A0A0A]/80 backdrop-blur-md border-b border-white/10 font-gilroy">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-6">
        <Link
          href="/"
          onClick={() => setMobileOpen(false)}
          className="flex items-center gap-3 group focus:outline-none"
          aria-label="Ruang Setara — Beranda"
        >
          <span className="w-7 h-7 border border-white/25 flex items-center justify-center bg-[#141414] text-white font-mono text-xs font-semibold tracking-tighter">
            RS
          </span>
          <div className="flex flex-col">
            <span className="text-sm font-semibold tracking-tight text-white leading-none">
              {SITE_INFO.brand}
            </span>
            <span className="font-mono text-[10px] tracking-widest uppercase text-neutral-400 mt-1 leading-none">
              Metalwork · DIY
            </span>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-7" aria-label="Navigasi utama">
          {NAV_ITEMS.map((item) => {
            const active = isRouteActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`relative py-1 text-[13px] font-medium transition-colors whitespace-nowrap ${
                  active
                    ? "text-white"
                    : "text-neutral-300 hover:text-white"
                }`}
              >
                <span>{item.label}</span>
                {active ? (
                  <span
                    className="absolute left-0 right-0 -bottom-[21px] h-[2px] bg-[#D97706]"
                    aria-hidden="true"
                  />
                ) : null}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/kontak"
            className={`hidden sm:inline-flex items-center justify-center px-4 py-2 text-[13px] font-medium transition-colors ${
              pathname === "/kontak"
                ? "bg-[#92400E] text-white ring-1 ring-[#D97706]"
                : "bg-[#B45309] text-white hover:bg-[#92400E]"
            }`}
          >
            Minta Penawaran
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden p-2 border border-white/20 text-white hover:bg-white/10 transition-colors"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Tutup menu" : "Buka menu"}
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <div className="lg:hidden border-t border-white/10 bg-[#0A0A0A]/95 backdrop-blur-md">
          <nav className="max-w-7xl mx-auto px-5 py-4 flex flex-col divide-y divide-white/10">
            {NAV_ITEMS.map((item) => {
              const active = isRouteActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  onClick={() => setMobileOpen(false)}
                  className={`py-3 flex items-center justify-between text-sm font-medium transition-colors ${
                    active
                      ? "text-[#D97706]"
                      : "text-neutral-200 hover:text-[#D97706]"
                  }`}
                >
                  <span>{item.label}</span>
                  {active ? (
                    <span className="w-1.5 h-1.5 bg-[#D97706]" aria-hidden="true" />
                  ) : null}
                </Link>
              );
            })}
            <div className="pt-4">
              <Link
                href="/kontak"
                onClick={() => setMobileOpen(false)}
                className="w-full inline-flex items-center justify-center px-4 py-3 text-sm font-medium bg-[#B45309] text-white hover:bg-[#92400E] transition-colors"
              >
                Minta Penawaran
              </Link>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
