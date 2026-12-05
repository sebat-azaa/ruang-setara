import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ruang Setara — Bengkel Las & Fabrikasi Logam Presisi Gunungkidul & Yogyakarta",
  description:
    "Workshop fabrikasi logam, las besi, stainless steel, dan las TIG presisi di Gunungkidul & Yogyakarta. Melayani kanopi, railing, pagar custom, serta rangka struktur.",
  keywords: [
    "bengkel las Gunungkidul",
    "bengkel las Yogyakarta",
    "las TIG stainless Jogja",
    "kanopi custom Wonosari",
    "railing minimalis Yogyakarta",
    "fabrikasi baja Ruang Setara",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${plusJakarta.variable} ${jetbrainsMono.variable}`}>
      <body className="font-sans bg-[#0A0A0A] text-[#0A0A0A] selection:bg-[#B45309] selection:text-white">
        {children}
      </body>
    </html>
  );
}
