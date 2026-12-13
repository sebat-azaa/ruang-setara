import type { Metadata } from "next";
import { ServicesSection } from "@/components/ServicesSection";

export const metadata: Metadata = {
  title: "Layanan Fabrikasi & Las — Ruang Setara",
  description:
    "Layanan las besi, stainless steel, las TIG presisi, kanopi, railing, pagar custom, serta fabrikasi rangka struktur baja di Gunungkidul & Yogyakarta.",
};

export default function LayananPage() {
  return <ServicesSection variant="full" />;
}
