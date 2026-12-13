import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SERVICES } from "@/data/workshop";
import { SectionHeader } from "@/components/SectionHeader";

interface ServicesSectionProps {
  variant?: "full" | "summary";
}

export function ServicesSection({ variant = "full" }: ServicesSectionProps) {
  const isSummary = variant === "summary";

  return (
    <section
      id="layanan"
      className="bg-[#FAFAFA]/85 backdrop-blur-md border-b border-[#E5E5E5]/80"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-20 sm:py-28">
        <SectionHeader
          index="02"
          label="Layanan"
          title="Layanan pengelasan dan fabrikasi logam terukur."
          description="Setiap pekerjaan dikerjakan berdasarkan gambar kerja dan spesifikasi material yang disepakati sejak awal, dari detail interior stainless hingga struktur baja."
          theme="light"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-[#E5E5E5] mt-12 bg-white/90 backdrop-blur-sm">
          {SERVICES.map((service) => (
            <article
              key={service.code}
              className="p-7 sm:p-10 border-r border-b border-[#E5E5E5] flex flex-col justify-between gap-8"
            >
              <div className="space-y-5">
                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono text-xs tracking-widest text-[#B45309] uppercase">
                    {service.code}
                  </span>
                  <span className="font-mono text-[11px] text-neutral-500">
                    {service.leadTime}
                  </span>
                </div>

                <div>
                  <h3 className="font-gilroy text-xl sm:text-2xl font-semibold tracking-tight text-[#0A0A0A]">
                    {service.title}
                  </h3>
                  <p className="font-jura text-sm sm:text-[15px] text-neutral-600 leading-relaxed mt-3">
                    {service.summary}
                  </p>
                </div>

                {!isSummary ? (
                  <ul className="font-jura space-y-2 pt-2 border-t border-[#E5E5E5]">
                    {service.scope.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm text-neutral-700"
                      >
                        <span className="font-mono text-[#B45309] leading-6 select-none">
                          —
                        </span>
                        <span className="leading-relaxed">{point}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>

              <div className="pt-4 border-t border-[#E5E5E5]">
                <span className="block font-mono text-[10px] uppercase tracking-widest text-neutral-500">
                  Material Umum
                </span>
                <p className="font-jura text-xs sm:text-sm font-medium text-[#0A0A0A] mt-1">
                  {service.materials}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
          {isSummary ? (
            <>
              <p className="font-jura text-sm text-neutral-600">
                Ingin melihat cakupan teknis lengkap tiap kategori pekerjaan?
              </p>
              <Link
                href="/layanan"
                className="font-gilroy inline-flex items-center gap-2 px-5 py-3 text-sm font-medium border border-[#0A0A0A] text-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-white transition-colors"
              >
                <span>Detail Lengkap Layanan</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </>
          ) : (
            <>
              <p className="font-jura text-sm text-neutral-600">
                Punya gambar kerja atau kebutuhan ukuran khusus di lapangan?
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href="/proyek"
                  className="font-gilroy inline-flex items-center gap-2 px-5 py-3 text-sm font-medium border border-[#0A0A0A] text-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-white transition-colors"
                >
                  <span>Lihat Portofolio</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/kontak"
                  className="font-gilroy inline-flex items-center gap-2 px-5 py-3 text-sm font-medium bg-[#B45309] text-white hover:bg-[#92400E] transition-colors"
                >
                  <span>Konsultasi Proyek</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
