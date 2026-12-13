"use client";

import { useState, type FormEvent } from "react";
import { Check, Copy, ArrowUpRight, MapPin, Clock, Phone, Mail } from "lucide-react";
import { SITE_INFO, SERVICES } from "@/data/workshop";
import { SectionHeader } from "@/components/SectionHeader";

type CopyKey = "phone" | "email" | "address";

export function ContactSection() {
  const [copiedKey, setCopiedKey] = useState<CopyKey | null>(null);
  const [name, setName] = useState("");
  const [location, setLocation] = useState("");
  const [serviceType, setServiceType] = useState(SERVICES[0].title);
  const [notes, setNotes] = useState("");

  async function handleCopy(key: CopyKey, value: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      setTimeout(() => {
        setCopiedKey((current) => (current === key ? null : current));
      }, 2000);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  }

  function handleWhatsAppSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const lines = [
      "Halo Ruang Setara, saya ingin konsultasi / minta penawaran proyek.",
      name ? `Nama: ${name}` : null,
      location ? `Lokasi: ${location}` : null,
      `Layanan: ${serviceType}`,
      notes ? `Detail kebutuhan: ${notes}` : null,
    ].filter(Boolean);

    const url = `https://wa.me/${SITE_INFO.phoneRaw}?text=${encodeURIComponent(
      lines.join("\n")
    )}`;
    window.open(url, "_blank", "noopener,noreferrer");
  }

  const directWaUrl = `https://wa.me/${SITE_INFO.phoneRaw}?text=${encodeURIComponent(
    "Halo Ruang Setara, saya ingin konsultasi pengerjaan las/fabrikasi logam."
  )}`;

  return (
    <section id="kontak" className="bg-[#FAFAFA]/85 backdrop-blur-md border-b border-[#E5E5E5]/80">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-20 sm:py-28">
        <SectionHeader
          index="06"
          label="Kontak & Lokasi"
          title="Jadwalkan survei atau kirim spesifikasi awal."
          description="Sampaikan kebutuhan ukuran, foto lokasi, atau gambar kerja melalui WhatsApp atau email untuk estimasi awal dan jadwal pengukuran lapangan."
          theme="light"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 border border-[#E5E5E5] bg-white/92 backdrop-blur-sm mt-12">
          <div className="lg:col-span-5 divide-y divide-[#E5E5E5] border-b lg:border-b-0 lg:border-r border-[#E5E5E5]">
            <div className="p-6 sm:p-8 flex items-start justify-between gap-4">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-neutral-500">
                  <Phone className="w-3.5 h-3.5 text-[#B45309]" />
                  <span>WhatsApp Workshop</span>
                </div>
                <p className="font-mono text-base sm:text-lg font-semibold text-[#0A0A0A] tabular-nums">
                  {SITE_INFO.phoneDisplay}
                </p>
              </div>
              <button
                type="button"
                onClick={() => handleCopy("phone", SITE_INFO.phoneDisplay)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono border border-[#E5E5E5] text-neutral-700 hover:border-[#0A0A0A] hover:text-[#0A0A0A] transition-colors"
                aria-label="Salin nomor WhatsApp"
              >
                {copiedKey === "phone" ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#B45309]" />
                    <span>Tersalin</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Salin</span>
                  </>
                )}
              </button>
            </div>

            <div className="p-6 sm:p-8 flex items-start justify-between gap-4">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-neutral-500">
                  <Mail className="w-3.5 h-3.5 text-[#B45309]" />
                  <span>Email Penawaran &amp; Gambar Kerja</span>
                </div>
                <p className="text-base font-medium text-[#0A0A0A]">
                  {SITE_INFO.email}
                </p>
              </div>
              <button
                type="button"
                onClick={() => handleCopy("email", SITE_INFO.email)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono border border-[#E5E5E5] text-neutral-700 hover:border-[#0A0A0A] hover:text-[#0A0A0A] transition-colors"
                aria-label="Salin alamat email"
              >
                {copiedKey === "email" ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#B45309]" />
                    <span>Tersalin</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Salin</span>
                  </>
                )}
              </button>
            </div>

            <div className="p-6 sm:p-8 flex items-start justify-between gap-4">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-neutral-500">
                  <MapPin className="w-3.5 h-3.5 text-[#B45309]" />
                  <span>Alamat Bengkel</span>
                </div>
                <p className="font-jura text-sm text-[#0A0A0A] leading-relaxed">
                  {SITE_INFO.address}
                </p>
              </div>
              <button
                type="button"
                onClick={() => handleCopy("address", SITE_INFO.address)}
                className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono border border-[#E5E5E5] text-neutral-700 hover:border-[#0A0A0A] hover:text-[#0A0A0A] transition-colors"
                aria-label="Salin alamat workshop"
              >
                {copiedKey === "address" ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#B45309]" />
                    <span>Tersalin</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Salin</span>
                  </>
                )}
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-4">
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-neutral-500">
                <Clock className="w-3.5 h-3.5 text-[#B45309]" />
                <span>Jam Operasional &amp; Cakupan Wilayah</span>
              </div>
              <p className="text-sm font-medium text-[#0A0A0A]">
                {SITE_INFO.hours}
              </p>
              <p className="font-jura text-xs sm:text-sm text-neutral-600 leading-relaxed">
                {SITE_INFO.coverageNote}
              </p>
              <a
                href={directWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#B45309] hover:text-[#92400E] pt-1"
              >
                <span>Buka Chat WhatsApp Langsung</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 p-6 sm:p-10 bg-white/90">
            <div className="mb-6 pb-5 border-b border-[#E5E5E5]">
              <span className="font-mono text-[11px] uppercase tracking-widest text-[#B45309]">
                Formulir Ringkas Penawaran
              </span>
              <h3 className="font-gilroy text-xl font-semibold tracking-tight text-[#0A0A0A] mt-1">
                Kirim Detail Kebutuhan ke WhatsApp
              </h3>
            </div>

            <form onSubmit={handleWhatsAppSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-[11px] uppercase tracking-wider text-neutral-600"
                  >
                    Nama Lengkap
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Contoh: Adi Nugroho"
                    className="w-full px-3.5 py-2.5 text-sm border border-[#E5E5E5] bg-[#FAFAFA] text-[#0A0A0A] placeholder:text-neutral-400 focus:outline-none focus:border-[#0A0A0A]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-location"
                    className="block font-mono text-[11px] uppercase tracking-wider text-neutral-600"
                  >
                    Kecamatan / Lokasi Proyek
                  </label>
                  <input
                    id="contact-location"
                    type="text"
                    required
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="Contoh: Wonosari / Sleman"
                    className="w-full px-3.5 py-2.5 text-sm border border-[#E5E5E5] bg-[#FAFAFA] text-[#0A0A0A] placeholder:text-neutral-400 focus:outline-none focus:border-[#0A0A0A]"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-service"
                  className="block font-mono text-[11px] uppercase tracking-wider text-neutral-600"
                >
                  Kategori Layanan
                </label>
                <select
                  id="contact-service"
                  value={serviceType}
                  onChange={(e) => setServiceType(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm border border-[#E5E5E5] bg-[#FAFAFA] text-[#0A0A0A] focus:outline-none focus:border-[#0A0A0A]"
                >
                  {SERVICES.map((service) => (
                    <option key={service.code} value={service.title}>
                      {service.title}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-notes"
                  className="block font-mono text-[11px] uppercase tracking-wider text-neutral-600"
                >
                  Perkiraan Ukuran &amp; Catatan Material
                </label>
                <textarea
                  id="contact-notes"
                  rows={4}
                  required
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Contoh: Kanopi carport 4 × 6 meter, rangka hollow galvanis, atap alderon, warna hitam doff."
                  className="w-full px-3.5 py-2.5 text-sm border border-[#E5E5E5] bg-[#FAFAFA] text-[#0A0A0A] placeholder:text-neutral-400 focus:outline-none focus:border-[#0A0A0A] resize-y"
                />
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                <p className="text-xs text-neutral-500">
                  Pesan akan terformat otomatis dan terbuka di aplikasi WhatsApp.
                </p>
                <button
                  type="submit"
                  className="font-gilroy inline-flex items-center gap-2 px-6 py-3 text-sm font-medium bg-[#B45309] text-white hover:bg-[#92400E] transition-colors"
                >
                  <span>Kirim via WhatsApp</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
