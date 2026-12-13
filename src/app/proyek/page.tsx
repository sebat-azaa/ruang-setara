import type { Metadata } from "next";
import { PortfolioSection } from "@/components/PortfolioSection";

export const metadata: Metadata = {
  title: "Portofolio Proyek — Ruang Setara",
  description:
    "Arsip pengerjaan kanopi bentang bebas, railing SUS 304, pagar custom, mezzanine, hingga fasad kisi baja di Gunungkidul & Yogyakarta.",
};

export default function ProyekPage() {
  return <PortfolioSection variant="full" />;
}
