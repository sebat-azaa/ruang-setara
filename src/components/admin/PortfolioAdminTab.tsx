"use client";

import { useState, type FormEvent } from "react";
import { ArrowDown, ArrowUp, Pencil, Plus, Trash2, Database } from "lucide-react";
import { supabase } from "@/lib/supabaseClient";
import { PROJECTS } from "@/data/workshop";
import {
  DIAGRAM_TYPE_OPTIONS,
  PORTFOLIO_CATEGORY_OPTIONS,
  type DiagramType,
  type PortfolioCategory,
  type PortfolioItem,
} from "@/types/cms";
import { MediaUploadField } from "@/components/admin/MediaUploadField";
import { PortfolioDiagram } from "@/components/PortfolioDiagram";

interface PortfolioAdminTabProps {
  items: PortfolioItem[];
  onRefresh: () => Promise<void>;
}

interface PortfolioFormState {
  code: string;
  category: PortfolioCategory;
  title: string;
  location: string;
  material_spec: string;
  finish_spec: string;
  outcome: string;
  image_url: string;
  diagram_type: DiagramType;
  sort_order: number;
}

function createEmptyForm(nextOrder: number): PortfolioFormState {
  return {
    code: `RS-26/0${nextOrder + 1}`,
    category: "Struktural & Kanopi",
    title: "",
    location: "Wonosari, Gunungkidul",
    material_spec: "",
    finish_spec: "",
    outcome: "",
    image_url: "",
    diagram_type: "canopy",
    sort_order: nextOrder,
  };
}

export function PortfolioAdminTab({ items, onRefresh }: PortfolioAdminTabProps) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<PortfolioFormState>(() =>
    createEmptyForm(items.length)
  );
  const [saving, setSaving] = useState(false);
  const [seeding, setSeeding] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{ type: "ok" | "err"; text: string } | null>(
    null
  );

  function startCreate() {
    setEditingId(null);
    setForm(createEmptyForm(items.length));
    setFeedback(null);
  }

  function startEdit(item: PortfolioItem) {
    setEditingId(item.id);
    setForm({
      code: item.code,
      category: item.category,
      title: item.title,
      location: item.location,
      material_spec: item.material_spec,
      finish_spec: item.finish_spec,
      outcome: item.outcome,
      image_url: item.image_url ?? "",
      diagram_type: item.diagram_type,
      sort_order: item.sort_order,
    });
    setFeedback(null);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!supabase) return;

    setSaving(true);
    setFeedback(null);

    const payload = {
      code: form.code.trim(),
      category: form.category,
      title: form.title.trim(),
      location: form.location.trim(),
      material_spec: form.material_spec.trim(),
      finish_spec: form.finish_spec.trim(),
      outcome: form.outcome.trim(),
      image_url: form.image_url.trim() || null,
      diagram_type: form.diagram_type,
      sort_order: Number(form.sort_order) || 0,
    };

    try {
      if (editingId) {
        const { error } = await supabase
          .from("portfolio_items")
          .update(payload)
          .eq("id", editingId);
        if (error) throw error;
        setFeedback({ type: "ok", text: "Item portofolio berhasil diperbarui." });
      } else {
        const { error } = await supabase.from("portfolio_items").insert(payload);
        if (error) throw error;
        setFeedback({ type: "ok", text: "Item portofolio baru berhasil ditambahkan." });
      }
      await onRefresh();
      startCreate();
    } catch (err) {
      setFeedback({
        type: "err",
        text: err instanceof Error ? err.message : "Gagal menyimpan portofolio.",
      });
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    if (!supabase) return;
    setFeedback(null);
    const { error } = await supabase.from("portfolio_items").delete().eq("id", id);
    if (error) {
      setFeedback({ type: "err", text: error.message });
      return;
    }
    setConfirmDeleteId(null);
    if (editingId === id) {
      startCreate();
    }
    setFeedback({ type: "ok", text: "Item portofolio dihapus." });
    await onRefresh();
  }

  async function handleMove(index: number, direction: -1 | 1) {
    if (!supabase) return;
    const targetIndex = index + direction;
    if (targetIndex < 0 || targetIndex >= items.length) return;

    const current = items[index];
    const target = items[targetIndex];
    const currentOrder = current.sort_order ?? index;
    const targetOrder = target.sort_order === currentOrder ? targetIndex : target.sort_order;

    const [resA, resB] = await Promise.all([
      supabase
        .from("portfolio_items")
        .update({ sort_order: targetOrder })
        .eq("id", current.id),
      supabase
        .from("portfolio_items")
        .update({ sort_order: currentOrder })
        .eq("id", target.id),
    ]);

    if (resA.error || resB.error) {
      setFeedback({
        type: "err",
        text: resA.error?.message || resB.error?.message || "Gagal mengubah urutan.",
      });
      return;
    }

    await onRefresh();
  }

  async function handleSeedDefaults() {
    if (!supabase) return;
    setSeeding(true);
    setFeedback(null);
    try {
      const rows = PROJECTS.map((p, idx) => ({
        code: p.code,
        category: p.category,
        title: p.title,
        location: p.location,
        material_spec: p.materialSpec,
        finish_spec: p.finishSpec,
        outcome: p.outcome,
        image_url: null,
        diagram_type: p.diagramType,
        sort_order: idx + 1,
      }));
      const { error } = await supabase.from("portfolio_items").insert(rows);
      if (error) throw error;
      setFeedback({
        type: "ok",
        text: "6 proyek bawaan berhasil diimpor ke Supabase.",
      });
      await onRefresh();
    } catch (err) {
      setFeedback({
        type: "err",
        text: err instanceof Error ? err.message : "Gagal mengimpor data bawaan.",
      });
    } finally {
      setSeeding(false);
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      <div className="lg:col-span-5">
        <div className="border border-[#E5E5E5] bg-white p-6 space-y-5">
          <div className="flex items-center justify-between pb-4 border-b border-[#E5E5E5]">
            <div>
              <span className="font-mono text-[10px] uppercase tracking-widest text-[#B45309]">
                {editingId ? "Mode Edit" : "Tambah Baru"}
              </span>
              <h2 className="font-gilroy text-lg font-semibold text-[#0A0A0A]">
                {editingId ? "Edit Proyek Portofolio" : "Tambah Proyek Portofolio"}
              </h2>
            </div>
            {editingId ? (
              <button
                type="button"
                onClick={startCreate}
                className="font-gilroy inline-flex items-center gap-1.5 px-3 py-1.5 text-xs border border-[#E5E5E5] hover:border-[#0A0A0A] text-[#0A0A0A]"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Baru</span>
              </button>
            ) : null}
          </div>

          {feedback ? (
            <div
              className={`px-3.5 py-2.5 text-xs font-jura border ${
                feedback.type === "ok"
                  ? "border-emerald-300 bg-emerald-50 text-emerald-900"
                  : "border-red-300 bg-red-50 text-red-900"
              }`}
            >
              {feedback.text}
            </div>
          ) : null}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="block font-mono text-[11px] uppercase tracking-wider text-neutral-600">
                  Kode Proyek
                </label>
                <input
                  type="text"
                  required
                  value={form.code}
                  onChange={(e) => setForm({ ...form, code: e.target.value })}
                  placeholder="RS-26/01"
                  className="w-full px-3 py-2 text-sm font-mono border border-[#E5E5E5] bg-[#FAFAFA] focus:outline-none focus:border-[#0A0A0A]"
                />
              </div>

              <div className="space-y-1">
                <label className="block font-mono text-[11px] uppercase tracking-wider text-neutral-600">
                  Urutan
                </label>
                <input
                  type="number"
                  value={form.sort_order}
                  onChange={(e) =>
                    setForm({ ...form, sort_order: Number(e.target.value) })
                  }
                  className="w-full px-3 py-2 text-sm font-mono border border-[#E5E5E5] bg-[#FAFAFA] focus:outline-none focus:border-[#0A0A0A]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="block font-mono text-[11px] uppercase tracking-wider text-neutral-600">
                  Kategori
                </label>
                <select
                  value={form.category}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      category: e.target.value as PortfolioCategory,
                    })
                  }
                  className="w-full px-3 py-2 text-sm font-jura border border-[#E5E5E5] bg-[#FAFAFA] focus:outline-none focus:border-[#0A0A0A]"
                >
                  {PORTFOLIO_CATEGORY_OPTIONS.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1">
                <label className="block font-mono text-[11px] uppercase tracking-wider text-neutral-600">
                  Diagram Fallback
                </label>
                <select
                  value={form.diagram_type}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      diagram_type: e.target.value as DiagramType,
                    })
                  }
                  className="w-full px-3 py-2 text-sm font-jura border border-[#E5E5E5] bg-[#FAFAFA] focus:outline-none focus:border-[#0A0A0A]"
                >
                  {DIAGRAM_TYPE_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="space-y-1">
              <label className="block font-mono text-[11px] uppercase tracking-wider text-neutral-600">
                Judul Proyek
              </label>
              <input
                type="text"
                required
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                placeholder="Kanopi Bentang 6 Meter Tanpa Tiang Tengah"
                className="w-full px-3 py-2 text-sm font-jura border border-[#E5E5E5] bg-[#FAFAFA] focus:outline-none focus:border-[#0A0A0A]"
              />
            </div>

            <div className="space-y-1">
              <label className="block font-mono text-[11px] uppercase tracking-wider text-neutral-600">
                Lokasi
              </label>
              <input
                type="text"
                required
                value={form.location}
                onChange={(e) => setForm({ ...form, location: e.target.value })}
                placeholder="Wonosari, Gunungkidul"
                className="w-full px-3 py-2 text-sm font-jura border border-[#E5E5E5] bg-[#FAFAFA] focus:outline-none focus:border-[#0A0A0A]"
              />
            </div>

            <div className="space-y-1">
              <label className="block font-mono text-[11px] uppercase tracking-wider text-neutral-600">
                Spesifikasi Material
              </label>
              <input
                type="text"
                required
                value={form.material_spec}
                onChange={(e) => setForm({ ...form, material_spec: e.target.value })}
                placeholder="Hollow 50×100×2.0 mm + Baseplate 10 mm"
                className="w-full px-3 py-2 text-sm font-jura border border-[#E5E5E5] bg-[#FAFAFA] focus:outline-none focus:border-[#0A0A0A]"
              />
            </div>

            <div className="space-y-1">
              <label className="block font-mono text-[11px] uppercase tracking-wider text-neutral-600">
                Finishing
              </label>
              <input
                type="text"
                required
                value={form.finish_spec}
                onChange={(e) => setForm({ ...form, finish_spec: e.target.value })}
                placeholder="Epoxy Zinc Chromate + Duco Matte Hitam"
                className="w-full px-3 py-2 text-sm font-jura border border-[#E5E5E5] bg-[#FAFAFA] focus:outline-none focus:border-[#0A0A0A]"
              />
            </div>

            <div className="space-y-1">
              <label className="block font-mono text-[11px] uppercase tracking-wider text-neutral-600">
                Hasil / Ringkasan Lapangan
              </label>
              <textarea
                rows={3}
                required
                value={form.outcome}
                onChange={(e) => setForm({ ...form, outcome: e.target.value })}
                placeholder="Deskripsi singkat hasil dan fungsi proyek di lokasi..."
                className="w-full px-3 py-2 text-sm font-jura border border-[#E5E5E5] bg-[#FAFAFA] focus:outline-none focus:border-[#0A0A0A]"
              />
            </div>

            <MediaUploadField
              label="Foto Proyek (Opsional — fallback ke diagram teknis)"
              value={form.image_url}
              onChange={(url) => setForm({ ...form, image_url: url })}
              folder="portfolio"
            />

            <button
              type="submit"
              disabled={saving}
              className="font-gilroy w-full py-3 px-5 text-sm font-medium bg-[#B45309] text-white hover:bg-[#92400E] disabled:opacity-50 transition-colors"
            >
              {saving
                ? "Menyimpan..."
                : editingId
                  ? "Simpan Perubahan"
                  : "Tambah ke Portofolio"}
            </button>
          </form>
        </div>
      </div>

      <div className="lg:col-span-7 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 border border-[#E5E5E5] bg-white px-5 py-4">
          <div>
            <h3 className="font-gilroy text-base font-semibold text-[#0A0A0A]">
              Daftar Item Portofolio ({items.length})
            </h3>
            <p className="font-jura text-xs text-neutral-500">
              Urutan di atas menentukan posisi tampil di halaman publik.
            </p>
          </div>
          {items.length === 0 ? (
            <button
              type="button"
              disabled={seeding}
              onClick={handleSeedDefaults}
              className="font-gilroy inline-flex items-center gap-2 px-4 py-2 text-xs font-medium border border-[#0A0A0A] text-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-white disabled:opacity-50 transition-colors"
            >
              <Database className="w-3.5 h-3.5" />
              <span>{seeding ? "Mengimpor..." : "Impor 6 Data Default"}</span>
            </button>
          ) : null}
        </div>

        {items.length === 0 ? (
          <div className="border border-[#E5E5E5] bg-white p-8 text-center space-y-2">
            <p className="font-gilroy text-sm font-semibold text-[#0A0A0A]">
              Belum ada data di tabel portfolio_items.
            </p>
            <p className="font-jura text-xs text-neutral-500">
              Halaman publik saat ini menampilkan data fallback dari workshop.ts.
              Tambahkan proyek baru atau klik &quot;Impor 6 Data Default&quot;.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {items.map((item, idx) => (
              <div
                key={item.id}
                className="border border-[#E5E5E5] bg-white p-4 grid grid-cols-1 sm:grid-cols-12 gap-4 items-center"
              >
                <div className="sm:col-span-4 border border-[#262626] overflow-hidden bg-[#0A0A0A]">
                  <PortfolioDiagram
                    type={item.diagram_type}
                    imageUrl={item.image_url}
                    alt={item.title}
                  />
                </div>

                <div className="sm:col-span-8 space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs text-[#B45309] font-medium">
                        {item.code}
                      </span>
                      <span className="font-mono text-[11px] px-2 py-0.5 bg-[#FAFAFA] border border-[#E5E5E5] text-neutral-600">
                        #{item.sort_order}
                      </span>
                    </div>
                    <span className="font-mono text-[11px] text-neutral-500">
                      {item.category}
                    </span>
                  </div>

                  <h4 className="font-gilroy text-base font-semibold text-[#0A0A0A]">
                    {item.title}
                  </h4>
                  <p className="font-jura text-xs text-neutral-600 line-clamp-2">
                    {item.material_spec} · {item.location}
                  </p>

                  <div className="pt-2 flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      disabled={idx === 0}
                      onClick={() => handleMove(idx, -1)}
                      aria-label="Naikkan urutan"
                      className="p-1.5 border border-[#E5E5E5] text-neutral-700 hover:border-[#0A0A0A] disabled:opacity-30"
                    >
                      <ArrowUp className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      disabled={idx === items.length - 1}
                      onClick={() => handleMove(idx, 1)}
                      aria-label="Turunkan urutan"
                      className="p-1.5 border border-[#E5E5E5] text-neutral-700 hover:border-[#0A0A0A] disabled:opacity-30"
                    >
                      <ArrowDown className="w-3.5 h-3.5" />
                    </button>

                    <button
                      type="button"
                      onClick={() => startEdit(item)}
                      className="font-gilroy inline-flex items-center gap-1.5 px-3 py-1.5 text-xs border border-[#E5E5E5] text-[#0A0A0A] hover:border-[#0A0A0A]"
                    >
                      <Pencil className="w-3.5 h-3.5" />
                      <span>Edit</span>
                    </button>

                    {confirmDeleteId === item.id ? (
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => handleDelete(item.id)}
                          className="font-gilroy px-3 py-1.5 text-xs bg-red-600 text-white hover:bg-red-700"
                        >
                          Ya, Hapus
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(null)}
                          className="font-gilroy px-2.5 py-1.5 text-xs border border-[#E5E5E5] text-neutral-600"
                        >
                          Batal
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(item.id)}
                        className="font-gilroy inline-flex items-center gap-1.5 px-3 py-1.5 text-xs border border-red-200 text-red-700 hover:bg-red-50"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Hapus</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
