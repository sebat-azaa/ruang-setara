"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_ITEMS, SERVICES, SITE_INFO } from "@/data/workshop";

export function Footer() {
  const pathname = usePathname();

  return (
    <footer className="bg-[#0A0A0A]/88 backdrop-blur-md text-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#262626]">
          <div className="md:col-span-4 space-y-3">
            <Link href="/" className="inline-flex items-center gap-3">
              <span className="w-7 h-7 border border-[#262626] flex items-center justify-center bg-[#141414] text-white font-mono text-xs font-semibold">
                RS
              </span>
              <span className="font-gilroy text-base font-semibold tracking-tight">
                {SITE_INFO.brand}
              </span>
            </Link>
            <p className="font-jura text-sm text-neutral-400 leading-relaxed max-w-xs">
              {SITE_INFO.tagline}. Melayani pekerjaan besi, stainless steel, dan
              las TIG presisi di Gunungkidul &amp; Yogyakarta.
            </p>
          </div>

          <div className="md:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-8">
            <div className="space-y-3">
              <h3 className="font-mono text-[11px] uppercase tracking-widest text-neutral-500">
                Navigasi
              </h3>
              <ul className="font-gilroy space-y-2">
                {NAV_ITEMS.map((item) => {
                  const active =
                    item.href === "/"
                      ? pathname === "/"
                      : pathname.startsWith(item.href);
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        aria-current={active ? "page" : undefined}
                        className={`text-sm transition-colors ${
                          active
                            ? "text-[#D97706] font-medium"
                            : "text-neutral-300 hover:text-white"
                        }`}
                      >
                        {item.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="font-mono text-[11px] uppercase tracking-widest text-neutral-500">
                Layanan
              </h3>
              <ul className="font-gilroy space-y-2">
                {SERVICES.map((service) => (
                  <li key={service.code}>
                    <Link
                      href="/layanan"
                      className="text-sm text-neutral-300 hover:text-white transition-colors"
                    >
                      {service.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="font-mono text-[11px] uppercase tracking-widest text-neutral-500">
                Kontak
              </h3>
              <ul className="space-y-2 text-sm text-neutral-300">
                <li className="font-mono tabular-nums">{SITE_INFO.phoneDisplay}</li>
                <li className="font-jura">{SITE_INFO.email}</li>
                <li className="font-jura text-neutral-400 leading-relaxed">
                  {SITE_INFO.address}
                </li>
                <li className="text-xs font-mono text-neutral-500 pt-1">
                  {SITE_INFO.hours}
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-neutral-500">
          <p>
            © {new Date().getFullYear()} {SITE_INFO.brand}. Seluruh hak cipta
            dilindungi.
          </p>
          <p className="font-mono uppercase tracking-wider">
            Wonosari · Gunungkidul · Yogyakarta
          </p>
        </div>
      </div>
    </footer>
  );
}
