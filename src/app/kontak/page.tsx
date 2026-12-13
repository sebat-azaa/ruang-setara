import type { Metadata } from "next";
import { ContactSection } from "@/components/ContactSection";

export const metadata: Metadata = {
  title: "Kontak & Lokasi — Ruang Setara",
  description:
    "Jadwalkan survei lapangan atau kirim spesifikasi proyek las & fabrikasi logam ke Ruang Setara melalui WhatsApp atau email.",
};

export default function KontakPage() {
  return <ContactSection />;
}
