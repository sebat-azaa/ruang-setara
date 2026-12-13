import Link from "next/link";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";

export function HeroSection() {
  return (
    <section
      id="beranda"
      className="bg-gradient-to-b from-[#0A0A0A]/55 via-[#0A0A0A]/30 to-[#0A0A0A]/75 border-b border-white/15 text-white"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 sm:py-24 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-end">
          <div className="lg:col-span-7 space-y-8">
            <div className="inline-flex items-center gap-3 border border-white/20 bg-[#0A0A0A]/65 backdrop-blur-sm px-3 py-1.5">
              <span className="w-1.5 h-1.5 bg-[#D97706]" />
              <span className="font-mono text-[11px] uppercase tracking-widest text-neutral-200">
                Ponjong, Gunungkidul · Yogyakarta
              </span>
            </div>

            <h1 className="font-gilroy text-4xl sm:text-5xl lg:text-[85px] font-semibold tracking-tight text-white leading-[1.05] drop-shadow-sm">
              Ruang Setara Workshop Teknik
            </h1>

            <p className="font-jura text-base sm:text-lg text-neutral-200 leading-relaxed max-w-xl">
              <strong className="font-semibold text-white">Ruang Setara</strong> adalah
              bengkel las dan fabrikasi logam khusus di Gunungkidul &amp; Yogyakarta.
              Kami mengerjakan pengelasan besi, stainless steel, las TIG presisi,
              kanopi, railing, hingga rangka struktur sesuai ukuran lapangan.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="/layanan"
                className="font-gilroy inline-flex items-center gap-2 px-6 py-3.5 text-sm font-medium bg-[#B45309] text-white hover:bg-[#92400E] transition-colors"
              >
                <span>Lihat Layanan</span>
                <ArrowDownRight className="w-4 h-4" />
              </Link>
              <Link
                href="/kontak"
                className="font-gilroy inline-flex items-center gap-2 px-6 py-3.5 text-sm font-medium border border-white/70 bg-[#0A0A0A]/40 backdrop-blur-sm text-white hover:bg-white hover:text-[#0A0A0A] transition-colors"
              >
                <span>Konsultasi Proyek</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="border border-white/20 bg-[#FAFAFA]/95 backdrop-blur-md text-[#0A0A0A] shadow-2xl">
              <div className="flex items-center justify-between px-4 py-2.5 border-b border-[#E5E5E5] bg-white">
                <span className="font-mono text-[11px] uppercase tracking-widest text-neutral-500">
                  SPEC PLATE · DWG-001
                </span>
                <span className="font-mono text-[11px] text-[#B45309]">
                  TOL ±1.0 MM
                </span>
              </div>

              <div className="p-6 sm:p-8">
                <svg
                  viewBox="0 0 400 280"
                  className="w-full h-auto"
                  role="img"
                  aria-label="Ilustrasi teknis sambungan baja dan profil struktural Ruang Setara"
                >
                  <defs>
                    <pattern
                      id="grid-minor"
                      width="20"
                      height="20"
                      patternUnits="userSpaceOnUse"
                    >
                      <path
                        d="M 20 0 L 0 0 0 20"
                        fill="none"
                        stroke="#E5E5E5"
                        strokeWidth="0.75"
                      />
                    </pattern>
                  </defs>

                  <rect width="400" height="280" fill="url(#grid-minor)" />

                  {/* Isometric Structural Beam / Joint Assembly */}
                  <polygon
                    points="80,190 200,120 320,190 200,260"
                    fill="#FFFFFF"
                    stroke="#0A0A0A"
                    strokeWidth="1.2"
                  />
                  <polygon
                    points="80,190 80,210 200,280 200,260"
                    fill="#F5F5F5"
                    stroke="#0A0A0A"
                    strokeWidth="1.2"
                  />
                  <polygon
                    points="200,260 200,280 320,210 320,190"
                    fill="#E5E5E5"
                    stroke="#0A0A0A"
                    strokeWidth="1.2"
                  />

                  {/* Vertical Hollow Column */}
                  <polygon
                    points="160,65 200,42 240,65 200,88"
                    fill="#FFFFFF"
                    stroke="#0A0A0A"
                    strokeWidth="1.4"
                  />
                  <polygon
                    points="160,65 160,185 200,208 200,88"
                    fill="#FAFAFA"
                    stroke="#0A0A0A"
                    strokeWidth="1.4"
                  />
                  <polygon
                    points="200,88 200,208 240,185 240,65"
                    fill="#EAEAEA"
                    stroke="#0A0A0A"
                    strokeWidth="1.4"
                  />

                  {/* Gusset & TIG Weld Seam Highlight */}
                  <polyline
                    points="160,185 200,208 240,185"
                    fill="none"
                    stroke="#B45309"
                    strokeWidth="2.4"
                  />
                  <line
                    x1="200"
                    y1="88"
                    x2="200"
                    y2="208"
                    stroke="#0A0A0A"
                    strokeWidth="1.2"
                  />

                  {/* Anchor Bolts */}
                  <circle cx="130" cy="190" r="4" fill="#0A0A0A" />
                  <circle cx="270" cy="190" r="4" fill="#0A0A0A" />
                  <circle cx="200" cy="232" r="4" fill="#0A0A0A" />

                  {/* Dimension Callouts */}
                  <line
                    x1="50"
                    y1="65"
                    x2="50"
                    y2="185"
                    stroke="#737373"
                    strokeWidth="0.9"
                    strokeDasharray="3 3"
                  />
                  <line x1="45" y1="65" x2="150" y2="65" stroke="#737373" strokeWidth="0.8" />
                  <line x1="45" y1="185" x2="150" y2="185" stroke="#737373" strokeWidth="0.8" />
                  <text
                    x="18"
                    y="128"
                    fontFamily="monospace"
                    fontSize="10"
                    fill="#525252"
                  >
                    100×100
                  </text>

                  <line x1="248" y1="192" x2="315" y2="140" stroke="#B45309" strokeWidth="1" />
                  <rect x="292" y="114" width="96" height="22" fill="#FFFFFF" stroke="#B45309" strokeWidth="1" />
                  <text
                    x="300"
                    y="128"
                    fontFamily="monospace"
                    fontSize="9.5"
                    fill="#B45309"
                  >
                    TIG SEAM 360°
                  </text>
                </svg>
              </div>

              <div className="grid grid-cols-3 border-t border-[#E5E5E5] bg-white divide-x divide-[#E5E5E5]">
                <div className="p-3.5">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-neutral-500">
                    Material
                  </p>
                  <p className="font-jura text-xs font-medium text-[#0A0A0A] mt-1">
                    Besi &amp; SUS 304
                  </p>
                </div>
                <div className="p-3.5">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-neutral-500">
                    Metode
                  </p>
                  <p className="font-jura text-xs font-medium text-[#0A0A0A] mt-1">
                    TIG / MIG / SMAW
                  </p>
                </div>
                <div className="p-3.5">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-neutral-500">
                    Area Kerja
                  </p>
                  <p className="font-jura text-xs font-medium text-[#0A0A0A] mt-1">
                    Gunungkidul–DIY
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
