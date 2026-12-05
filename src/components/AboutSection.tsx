import { ABOUT_METRICS } from "@/data/workshop";
import { SectionHeader } from "@/components/SectionHeader";

export function AboutSection() {
  return (
    <section id="tentang" className="bg-[#0A0A0A]/72 backdrop-blur-[2px] text-white border-b border-white/15">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-20 sm:py-28">
        <SectionHeader
          index="01"
          label="Tentang Kami"
          title="Kualitas kerja logam diukur dari ketepatan sudut dan kejujuran material."
          description="Berdiri di Koripan, Ponjong, Gunungkidul, Ruang Setara tumbuh dari prinsip bengkel kerja yang mengutamakan kerapian sambungan, kekuatan struktur, dan keterbukaan spesifikasi."
          theme="dark"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 pt-12">
          <div className="lg:col-span-5 space-y-5 text-sm sm:text-base text-neutral-300 leading-relaxed">
            <p>
              Banyak pekerjaan las terlihat rapi dari jauh, namun bermasalah pada
              ketebalan besi yang disunat, sudut yang tidak siku, atau cat yang cepat
              mengelupas karena kerak las tidak dibersihkan tuntas.
            </p>
            <p>
              Di Ruang Setara, setiap proyek dimulai dengan pengukuran ulang di lokasi,
              penentuan profil baja atau stainless sesuai beban aktual, serta pengerjaan
              terukur di workshop kami sebelum dipasang di rumah tinggal, kafe, vila,
              maupun ruang komersial di Gunungkidul dan Yogyakarta.
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 border-t border-l border-[#262626]">
            {ABOUT_METRICS.map((metric) => (
              <div
                key={metric.label}
                className="p-6 sm:p-8 border-r border-b border-[#262626] bg-[#141414]/75 backdrop-blur-sm flex flex-col justify-between gap-4"
              >
                <span className="font-mono text-2xl sm:text-3xl font-semibold tracking-tight text-white tabular-nums">
                  {metric.value}
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-white">
                    {metric.label}
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-400 mt-1.5 leading-relaxed">
                    {metric.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
