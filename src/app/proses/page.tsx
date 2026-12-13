import type { Metadata } from "next";
import { ProcessSection } from "@/components/ProcessSection";
import { FaqSection } from "@/components/FaqSection";

export const metadata: Metadata = {
  title: "Proses Kerja & Kualitas — Ruang Setara",
  description:
    "Alur kerja survei, estimasi, fabrikasi, quality control sambungan las, serta pertanyaan umum pengerjaan di Ruang Setara.",
};

export default function ProsesPage() {
  return (
    <>
      <ProcessSection />
      <FaqSection />
    </>
  );
}
