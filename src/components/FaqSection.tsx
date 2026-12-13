"use client";

import { useState } from "react";
import Link from "next/link";
import { Plus, Minus, ArrowUpRight } from "lucide-react";
import { FAQS } from "@/data/workshop";
import { SectionHeader } from "@/components/SectionHeader";

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQS[0]?.id ?? null);

  return (
    <section id="faq" className="bg-[#141414]/72 backdrop-blur-[2px] text-white border-b border-white/15">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-20 sm:py-28">
        <SectionHeader
          index="05"
          label="FAQ & Keunggulan"
          title="Pertanyaan teknis dan administrasi pengerjaan."
          description="Informasi praktis mengenai prosedur survei lapangan, verifikasi ketebalan bahan, revisi desain kerja, dan estimasi jadwal produksi."
          theme="dark"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 pt-12">
          <div className="lg:col-span-4 space-y-6">
            <div className="p-6 border border-[#262626] bg-[#0A0A0A]/80 backdrop-blur-sm space-y-4">
              <span className="font-mono text-[11px] uppercase tracking-widest text-[#D97706]">
                Komitmen Workshop
              </span>
              <ul className="font-jura space-y-3 text-sm text-neutral-300">
                <li className="pb-3 border-b border-[#262626]">
                  Transparansi spesifikasi profil dan ketebalan besi dalam RAB tertulis.
                </li>
                <li className="pb-3 border-b border-[#262626]">
                  Garansi perbaikan sambungan las dan struktur selama 12 bulan.
                </li>
                <li>
                  Area kerja bersih pasca-pemasangan tanpa meninggalkan sisa gram besi.
                </li>
              </ul>
            </div>

            <Link
              href="/kontak"
              className="font-gilroy w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-medium bg-[#B45309] text-white hover:bg-[#92400E] transition-colors"
            >
              <span>Jadwalkan Survei Lokasi</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="lg:col-span-8 border-t border-[#262626]">
            {FAQS.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div key={item.id} className="border-b border-[#262626]">
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    aria-expanded={isOpen}
                    className="w-full py-6 flex items-start justify-between gap-6 text-left group focus:outline-none"
                  >
                    <span className="font-gilroy text-base sm:text-lg font-medium text-white group-hover:text-[#D97706] transition-colors">
                      {item.question}
                    </span>
                    <span className="shrink-0 mt-1 p-1 border border-[#262626] text-neutral-400 group-hover:border-[#D97706] group-hover:text-[#D97706] transition-colors">
                      {isOpen ? (
                        <Minus className="w-4 h-4" />
                      ) : (
                        <Plus className="w-4 h-4" />
                      )}
                    </span>
                  </button>

                  {isOpen ? (
                    <div className="pb-6 pr-10">
                      <p className="font-jura text-sm sm:text-[15px] text-neutral-400 leading-relaxed">
                        {item.answer}
                      </p>
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
