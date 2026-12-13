import { PROCESS_STEPS, QUALITY_CONTROLS } from "@/data/workshop";
import { SectionHeader } from "@/components/SectionHeader";

export function ProcessSection() {
  return (
    <section id="proses" className="bg-white/85 backdrop-blur-md border-b border-[#E5E5E5]/80">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-20 sm:py-28">
        <SectionHeader
          index="04"
          label="Proses & Kualitas"
          title="Alur kerja terstruktur dari survei hingga serah terima."
          description="Setiap proyek melewati empat tahapan baku dan tiga titik pemeriksaan kualitas agar dimensi presisi dan hasil pengelasan tahan lama."
          theme="light"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-[#E5E5E5] mt-12">
          {PROCESS_STEPS.map((item) => (
            <div
              key={item.step}
              className="p-7 border-r border-b border-[#E5E5E5] bg-[#FAFAFA]/85 flex flex-col justify-between gap-8"
            >
              <div className="space-y-4">
                <span className="inline-block font-mono text-2xl font-semibold text-[#B45309] tabular-nums">
                  {item.step}
                </span>
                <h3 className="font-gilroy text-lg font-semibold tracking-tight text-[#0A0A0A]">
                  {item.title}
                </h3>
                <p className="font-jura text-sm text-neutral-600 leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="pt-4 border-t border-[#E5E5E5]">
                <span className="block font-mono text-[10px] uppercase tracking-widest text-neutral-500">
                  Keluaran Tahap
                </span>
                <span className="font-jura text-xs font-medium text-[#0A0A0A] mt-1 block">
                  {item.deliverable}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-14 border border-[#E5E5E5]">
          <div className="px-6 py-4 border-b border-[#E5E5E5] bg-[#FAFAFA]/90 flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-mono text-xs uppercase tracking-widest text-[#0A0A0A] font-semibold">
              Standar Pemeriksaan Kualitas (Quality Control)
            </h3>
            <span className="font-mono text-[11px] text-neutral-500">
              Inspeksi Pra-Finishing &amp; Pra-Instalasi
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#E5E5E5] bg-white/90">
            {QUALITY_CONTROLS.map((qc) => (
              <div key={qc.code} className="p-6 sm:p-7 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-[#B45309] font-medium">
                    {qc.code}
                  </span>
                </div>
                <h4 className="font-gilroy text-base font-semibold text-[#0A0A0A]">
                  {qc.title}
                </h4>
                <p className="font-jura text-xs font-medium text-neutral-800 bg-[#FAFAFA] border border-[#E5E5E5] px-3 py-2">
                  Target: {qc.standard}
                </p>
                <p className="font-jura text-sm text-neutral-600 leading-relaxed">
                  {qc.method}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
