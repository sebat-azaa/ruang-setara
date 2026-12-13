import type { Metadata } from "next";
import { Outfit, Jura, JetBrains_Mono } from "next/font/google";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageBackground } from "@/components/PageBackground";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

const jura = Jura({
  subsets: ["latin"],
  variable: "--font-jura",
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
    <html
      lang="id"
      className={`${outfit.variable} ${jura.variable} ${jetbrainsMono.variable}`}
    >
      <body className="font-jura bg-[#0A0A0A] text-[#0A0A0A] selection:bg-[#B45309] selection:text-white">
        <div className="relative min-h-screen flex flex-col">
          <PageBackground />
          <div className="relative z-10 min-h-screen flex flex-col">
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </div>
      </body>
    </html>
  );
}