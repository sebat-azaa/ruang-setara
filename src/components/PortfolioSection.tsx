"use client";

import { useState } from "react";
import {
  PROJECT_CATEGORIES,
  PROJECTS,
  type ProjectCategory,
} from "@/data/workshop";
import { SectionHeader } from "@/components/SectionHeader";
import { PortfolioDiagram } from "@/components/PortfolioDiagram";

export function PortfolioSection() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("Semua");

  const filteredProjects =
    activeCategory === "Semua"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  return (
    <section id="proyek" className="bg-[#0A0A0A]/72 backdrop-blur-[2px] text-white border-b border-white/15">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-20 sm:py-28">
        <SectionHeader
          index="03"
          label="Portofolio"
          title="Arsip pengerjaan dan spesifikasi lapangan."
          description="Contoh pekerjaan terpilih di Gunungkidul dan Yogyakarta lengkap dengan spesifikasi profil material, metode finishing, serta hasil fungsi di lokasi."
          theme="dark"
        />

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
                className={`px-4 py-2 text-xs sm:text-sm font-medium border transition-colors ${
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

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-[#262626]">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="border-r border-b border-[#262626] bg-[#141414]/80 backdrop-blur-sm flex flex-col justify-between"
            >
              <div>
                <PortfolioDiagram type={project.diagramType} />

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
                    <h3 className="text-lg font-semibold tracking-tight text-white leading-snug">
                      {project.title}
                    </h3>
                  </div>

                  <p className="text-sm text-neutral-300 leading-relaxed">
                    {project.outcome}
                  </p>
                </div>
              </div>

              <div className="px-6 py-4 border-t border-[#262626] bg-[#0A0A0A]/85 space-y-2">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-neutral-500 block">
                    Spesifikasi Material
                  </span>
                  <span className="text-xs text-neutral-200">{project.materialSpec}</span>
                </div>
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-neutral-500 block">
                    Finishing
                  </span>
                  <span className="text-xs text-neutral-400">{project.finishSpec}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
