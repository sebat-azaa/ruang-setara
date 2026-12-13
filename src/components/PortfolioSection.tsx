"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  PROJECT_CATEGORIES,
  PROJECTS,
  type ProjectCategory,
} from "@/data/workshop";
import { supabase } from "@/lib/supabaseClient";
import type { PortfolioItem, ProductSample } from "@/types/cms";
import { SectionHeader } from "@/components/SectionHeader";
import { PortfolioDiagram } from "@/components/PortfolioDiagram";

interface PortfolioSectionProps {
  variant?: "full" | "summary";
}

const FALLBACK_PORTFOLIO: PortfolioItem[] = PROJECTS.map((project, index) => ({
  id: project.id,
  code: project.code,
  category: project.category,
  title: project.title,
  location: project.location,
  material_spec: project.materialSpec,
  finish_spec: project.finishSpec,
  outcome: project.outcome,
  image_url: null,
  diagram_type: project.diagramType,
  sort_order: index + 1,
}));

export function PortfolioSection({ variant = "full" }: PortfolioSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("Semua");
  const [items, setItems] = useState<PortfolioItem[]>(FALLBACK_PORTFOLIO);
  const [samples, setSamples] = useState<ProductSample[]>([]);
  const isSummary = variant === "summary";

  useEffect(() => {
    if (!supabase) return;
    let active = true;

    Promise.all([
      supabase
        .from("portfolio_items")
        .select("*")
        .order("sort_order", { ascending: true })
        .order("created_at", { ascending: true }),
      supabase
        .from("product_samples")
        .select("*")
        .eq("is_active", true)
        .order("sort_order", { ascending: true })
        .order("created_at", { ascending: true }),
    ]).then(([portfolioRes, samplesRes]) => {
      if (!active) return;

      if (!portfolioRes.error && portfolioRes.data && portfolioRes.data.length > 0) {
        setItems(portfolioRes.data as PortfolioItem[]);
      }

      if (!samplesRes.error && samplesRes.data && samplesRes.data.length > 0) {
        setSamples(samplesRes.data as ProductSample[]);
      }
    });

    return () => {
      active = false;
    };
  }, []);

  const visibleProjects = isSummary
    ? items.slice(0, 3)
    : activeCategory === "Semua"
      ? items
      : items.filter((project) => project.category === activeCategory);

  return (
    <section
      id="proyek"
      className="bg-[#0A0A0A]/72 backdrop-blur-[2px] text-white border-b border-white/15"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-20 sm:py-28">
        <SectionHeader
          index="03"
          label="Portofolio"
          title="Arsip pengerjaan dan spesifikasi lapangan."
          description="Contoh pekerjaan terpilih di Gunungkidul dan Yogyakarta lengkap dengan spesifikasi profil material, metode finishing, serta hasil fungsi di lokasi."
          theme="dark"
        />

        {!isSummary ? (
          <div
            className="flex flex-wrap items-center gap-2 pt-10 pb-8"
            role="tablist"
            aria-label="Filter kategori proyek"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`font-gilroy px-4 py-2 text-xs sm:text-sm font-medium border transition-colors ${
                    isActive
                      ? "bg-[#B45309] border-[#B45309] text-white"
                      : "bg-transparent border-[#262626] text-neutral-400 hover:border-neutral-500 hover:text-white"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        ) : (
          <div className="pt-10" />
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-[#262626]">
          {visibleProjects.map((project) => (
            <article
              key={project.id}
              className="border-r border-b border-[#262626] bg-[#141414]/80 backdrop-blur-sm flex flex-col justify-between"
            >
              <div>
                <PortfolioDiagram
                  type={project.diagram_type}
                  imageUrl={project.image_url}
                  alt={project.title}
                />

                <div className="p-6 space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] tracking-widest text-[#D97706]">
                      {project.code}
                    </span>
                    <span className="font-mono text-[11px] text-neutral-400">
                      {project.location}
                    </span>
                  </div>

                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-widest text-neutral-500 mb-1">
                      {project.category}
                    </p>
                    <h3 className="font-gilroy text-lg font-semibold tracking-tight text-white leading-snug">
                      {project.title}
                    </h3>
                  </div>

                  <p className="font-jura text-sm text-neutral-300 leading-relaxed">
                    {project.outcome}
                  </p>
                </div>
              </div>

              <div className="px-6 py-4 border-t border-[#262626] bg-[#0A0A0A]/85 space-y-2">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-neutral-500 block">
                    Spesifikasi Material
                  </span>
                  <span className="font-jura text-xs text-neutral-200">
                    {project.material_spec}
                  </span>
                </div>
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-neutral-500 block">
                    Finishing
                  </span>
                  <span className="font-jura text-xs text-neutral-400">
                    {project.finish_spec}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Contoh Produk Aktif dari Supabase (hanya tampil di /proyek jika tersedia) */}
        {!isSummary && samples.length > 0 ? (
          <div className="mt-20 space-y-8">
            <div className="border-b border-[#262626] pb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-2">
                <span className="font-mono text-[11px] uppercase tracking-widest text-[#D97706]">
                  Arsip Sampel Workshop
                </span>
                <h3 className="font-gilroy text-2xl sm:text-3xl font-semibold tracking-tight text-white">
                  Contoh Produk &amp; Detail Material
                </h3>
              </div>
              <p className="font-jura text-xs sm:text-sm text-neutral-400 max-w-md">
                Referensi sambungan las, profil besi/stainless, dan tekstur finishing
                yang tersedia di workshop Ruang Setara.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-[#262626]">
              {samples.map((sample) => (
                <article
                  key={sample.id}
                  className="border-r border-b border-[#262626] bg-[#141414]/80 backdrop-blur-sm flex flex-col justify-between"
                >
                  <div>
                    <PortfolioDiagram
                      type="furniture"
                      imageUrl={sample.image_url}
                      alt={sample.name}
                    />
                    <div className="p-6 space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[11px] tracking-widest text-[#D97706]">
                          {sample.code}
                        </span>
                        <span className="font-mono text-[10px] uppercase tracking-wider text-neutral-400">
                          {sample.category}
                        </span>
                      </div>
                      <h4 className="font-gilroy text-lg font-semibold text-white">
                        {sample.name}
                      </h4>
                      <p className="font-jura text-sm text-neutral-300 leading-relaxed">
                        {sample.description}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 py-4 border-t border-[#262626] bg-[#0A0A0A]/85 space-y-2">
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-neutral-500 block">
                        Material
                      </span>
                      <span className="font-jura text-xs text-neutral-200">
                        {sample.material_spec}
                      </span>
                    </div>
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-neutral-500 block">
                        Finishing
                      </span>
                      <span className="font-jura text-xs text-neutral-400">
                        {sample.finish_spec}
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        ) : null}

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
          {isSummary ? (
            <>
              <p className="font-jura text-sm text-neutral-300">
                Menampilkan 3 proyek pilihan dari arsip pengerjaan Ruang Setara.
              </p>
              <Link
                href="/proyek"
                className="font-gilroy inline-flex items-center gap-2 px-5 py-3 text-sm font-medium border border-white/35 text-white hover:bg-white hover:text-[#0A0A0A] transition-colors"
              >
                <span>Lihat Semua Proyek</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </>
          ) : (
            <>
              <p className="font-jura text-sm text-neutral-300">
                Ingin tahu tahapan survei, fabrikasi di workshop, hingga QC pemasangan?
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href="/proses"
                  className="font-gilroy inline-flex items-center gap-2 px-5 py-3 text-sm font-medium border border-white/35 text-white hover:bg-white hover:text-[#0A0A0A] transition-colors"
                >
                  <span>Proses &amp; Kualitas</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/kontak"
                  className="font-gilroy inline-flex items-center gap-2 px-5 py-3 text-sm font-medium bg-[#B45309] text-white hover:bg-[#92400E] transition-colors"
                >
                  <span>Minta Penawaran</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
