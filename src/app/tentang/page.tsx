import type { Metadata } from "next";
import { AboutSection } from "@/components/AboutSection";

export const metadata: Metadata = {
  title: "Tentang Kami — Ruang Setara",
  description:
    "Profil workshop las dan fabrikasi logam Ruang Setara di Gunungkidul & Yogyakarta dengan standar presisi ±1.0 mm dan material terverifikasi.",
};

export default function TentangPage() {
  return <AboutSection />;
}
