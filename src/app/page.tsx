import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { HeroSection } from "@/components/HeroSection";
import { ServicesSection } from "@/components/ServicesSection";
import { PortfolioSection } from "@/components/PortfolioSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ServicesSection variant="summary" />
      <PortfolioSection variant="summary" />

      <section className="bg-white/85 backdrop-blur-md border-b border-[#E5E5E5]/80">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border border-[#E5E5E5] bg-[#FAFAFA]/90 p-7 sm:p-10">
            <div className="lg:col-span-7 space-y-3">
              <span className="font-mono text-[11px] uppercase tracking-widest text-[#B45309]">
                Langkah Berikutnya
              </span>
              <h2 className="font-gilroy text-2xl sm:text-3xl font-semibold tracking-tight text-[#0A0A0A]">
                Siap survei lokasi atau butuh informasi standar kerja?
              </h2>
              <p className="font-jura text-sm sm:text-base text-neutral-600 leading-relaxed max-w-2xl">
                Pelajari profil workshop kami, alur pengerjaan terstruktur dari
                pengukuran hingga pemasangan, atau kirim kebutuhan ukuran langsung
                via WhatsApp.
              </p>
            </div>

            <div className="lg:col-span-5 flex flex-wrap lg:justify-end gap-3">
              <Link
                href="/tentang"
                className="font-gilroy inline-flex items-center gap-2 px-5 py-3 text-sm font-medium border border-[#E5E5E5] bg-white text-[#0A0A0A] hover:border-[#0A0A0A] transition-colors"
              >
                <span>Tentang Kami</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <Link
                href="/proses"
                className="font-gilroy inline-flex items-center gap-2 px-5 py-3 text-sm font-medium border border-[#0A0A0A] text-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-white transition-colors"
              >
                <span>Proses &amp; FAQ</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <Link
                href="/kontak"
                className="font-gilroy inline-flex items-center gap-2 px-5 py-3 text-sm font-medium bg-[#B45309] text-white hover:bg-[#92400E] transition-colors"
              >
                <span>Hubungi Workshop</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
