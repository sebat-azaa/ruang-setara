"use client";

import { useState, type FormEvent } from "react";
import { Pencil, Plus, Trash2, Eye, EyeOff } from "lucide-react";
import { supabase } from "@/lib/supabaseClient";
import type { ProductSample } from "@/types/cms";
import { MediaUploadField } from "@/components/admin/MediaUploadField";
import { PortfolioDiagram } from "@/components/PortfolioDiagram";

interface ProductSamplesAdminTabProps {
  items: ProductSample[];
  onRefresh: () => Promise<void>;
}

interface SampleFormState {
  code: string;
  name: string;
  category: string;
  material_spec: string;
  finish_spec: string;
  description: string;
  image_url: string;
  is_active: boolean;
  sort_order: number;
}

function createEmptySampleForm(nextOrder: number): SampleFormState {
  return {
    code: `SMP-0${nextOrder + 1}`,
    name: "",
    category: "Detail Sambungan & Profil",
    material_spec: "",
    finish_spec: "",
    description: "",
    image_url: "",
    is_active: true,
    sort_order: nextOrder,
  };
}

export function ProductSamplesAdminTab({
  items,
  onRefresh,
}: ProductSamplesAdminTabProps) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<SampleFormState>(() =>
    createEmptySampleForm(items.length)
  );
  const [saving, setSaving] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{ type: "ok" | "err"; text: string } | null>(
    null
  );

  function startCreate() {
    setEditingId(null);
    setForm(createEmptySampleForm(items.length));
    setFeedback(null);
  }

  function startEdit(item: ProductSample) {
    setEditingId(item.id);
    setForm({
      code: item.code,
      name: item.name,
      category: item.category,
      material_spec: item.material_spec,
      finish_spec: item.finish_spec,
      description: item.description,
      image_url: item.image_url ?? "",
      is_active: item.is_active,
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
      name: form.name.trim(),
      category: form.category.trim(),
      material_spec: form.material_spec.trim(),
      finish_spec: form.finish_spec.trim(),
      description: form.description.trim(),
      image_url: form.image_url.trim() || null,
      is_active: form.is_active,
      sort_order: Number(form.sort_order) || 0,
    };

    try {
      if (editingId) {
        const { error } = await supabase
          .from("product_samples")
          .update(payload)
          .eq("id", editingId);
        if (error) throw error;
        setFeedback({ type: "ok", text: "Contoh produk berhasil diperbarui." });
      } else {
        const { error } = await supabase.from("product_samples").insert(payload);
        if (error) throw error;
        setFeedback({ type: "ok", text: "Contoh produk baru ditambahkan." });
      }
      await onRefresh();
      startCreate();
    } catch (err) {
      setFeedback({
        type: "err",
        text: err instanceof Error ? err.message : "Gagal menyimpan contoh produk.",
      });
    } finally {
      setSaving(false);
    }
  }

  async function handleToggleActive(item: ProductSample) {
    if (!supabase) return;
    const { error } = await supabase
      .from("product_samples")
      .update({ is_active: !item.is_active })
      .eq("id", item.id);

    if (error) {
      setFeedback({ type: "err", text: error.message });
      return;
    }
    await onRefresh();
  }

  async function handleDelete(id: string) {
    if (!supabase) return;
    const { error } = await supabase.from("product_samples").delete().eq("id", id);
    if (error) {
      setFeedback({ type: "err", text: error.message });
      return;
    }
    setConfirmDeleteId(null);
    if (editingId === id) {
      startCreate();
    }
    setFeedback({ type: "ok", text: "Contoh produk dihapus." });
    await onRefresh();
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
                {editingId ? "Edit Contoh Produk" : "Tambah Contoh Produk"}
              </h2>
            </div>
            {editingId ? (
              <button
                type="button"
                onClick={startCreate}
                className="font-gilroy inline-flex items-center gap-1.5 px-3 py-1.5 text-xs border border-[#E5E5E5] hover:border-[#0A0A0A]"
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
                  Kode Sampel
                </label>
                <input
                  type="text"
                  required
                  value={form.code}
                  onChange={(e) => setForm({ ...form, code: e.target.value })}
                  placeholder="SMP-01"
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

            <div className="space-y-1">
              <label className="block font-mono text-[11px] uppercase tracking-wider text-neutral-600">
                Nama Produk / Sampel
              </label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Sambungan Las TIG Stainless SUS 304"
                className="w-full px-3 py-2 text-sm font-jura border border-[#E5E5E5] bg-[#FAFAFA] focus:outline-none focus:border-[#0A0A0A]"
              />
            </div>

            <div className="space-y-1">
              <label className="block font-mono text-[11px] uppercase tracking-wider text-neutral-600">
                Kategori
              </label>
              <input
                type="text"
                required
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                placeholder="Detail Sambungan & Finishing"
                className="w-full px-3 py-2 text-sm font-jura border border-[#E5E5E5] bg-[#FAFAFA] focus:outline-none focus:border-[#0A0A0A]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="block font-mono text-[11px] uppercase tracking-wider text-neutral-600">
                  Spesifikasi Material
                </label>
                <input
                  type="text"
                  required
                  value={form.material_spec}
                  onChange={(e) =>
                    setForm({ ...form, material_spec: e.target.value })
                  }
                  placeholder="SUS 304 1.5 mm"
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
                  onChange={(e) =>
                    setForm({ ...form, finish_spec: e.target.value })
                  }
                  placeholder="Hairline Satin"
                  className="w-full px-3 py-2 text-sm font-jura border border-[#E5E5E5] bg-[#FAFAFA] focus:outline-none focus:border-[#0A0A0A]"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="block font-mono text-[11px] uppercase tracking-wider text-neutral-600">
                Keterangan Teknis
              </label>
              <textarea
                rows={3}
                required
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                placeholder="Penjelasan singkat detail produk, tekstur las, atau fungsi..."
                className="w-full px-3 py-2 text-sm font-jura border border-[#E5E5E5] bg-[#FAFAFA] focus:outline-none focus:border-[#0A0A0A]"
              />
            </div>

            <label className="flex items-center gap-2.5 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={form.is_active}
                onChange={(e) => setForm({ ...form, is_active: e.target.checked })}
                className="w-4 h-4 accent-[#B45309]"
              />
              <span className="font-jura text-sm text-[#0A0A0A]">
                Tampilkan di halaman publik (/proyek)
              </span>
            </label>

            <MediaUploadField
              label="Foto Contoh Produk"
              value={form.image_url}
              onChange={(url) => setForm({ ...form, image_url: url })}
              folder="samples"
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
                  : "Tambah Contoh Produk"}
            </button>
          </form>
        </div>
      </div>

      <div className="lg:col-span-7 space-y-4">
        <div className="border border-[#E5E5E5] bg-white px-5 py-4">
          <h3 className="font-gilroy text-base font-semibold text-[#0A0A0A]">
            Daftar Contoh Produk ({items.length})
          </h3>
          <p className="font-jura text-xs text-neutral-500">
            Hanya sampel dengan status Aktif yang ditampilkan di bagian Contoh Produk.
          </p>
        </div>

        {items.length === 0 ? (
          <div className="border border-[#E5E5E5] bg-white p-8 text-center space-y-2">
            <p className="font-gilroy text-sm font-semibold text-[#0A0A0A]">
              Belum ada contoh produk.
            </p>
            <p className="font-jura text-xs text-neutral-500">
              Tambahkan contoh produk atau profil material dari formulir di samping.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {items.map((item) => (
              <div
                key={item.id}
                className="border border-[#E5E5E5] bg-white p-4 grid grid-cols-1 sm:grid-cols-12 gap-4 items-center"
              >
                <div className="sm:col-span-4 border border-[#262626] overflow-hidden bg-[#0A0A0A]">
                  <PortfolioDiagram
                    type="furniture"
                    imageUrl={item.image_url}
                    alt={item.name}
                  />
                </div>

                <div className="sm:col-span-8 space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs text-[#B45309] font-medium">
                      {item.code} · {item.category}
                    </span>
                    <span
                      className={`font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 border ${
                        item.is_active
                          ? "border-emerald-300 bg-emerald-50 text-emerald-800"
                          : "border-neutral-300 bg-neutral-100 text-neutral-500"
                      }`}
                    >
                      {item.is_active ? "Aktif" : "Nonaktif"}
                    </span>
                  </div>

                  <h4 className="font-gilroy text-base font-semibold text-[#0A0A0A]">
                    {item.name}
                  </h4>
                  <p className="font-jura text-xs text-neutral-600 line-clamp-2">
                    {item.material_spec} · {item.finish_spec}
                  </p>

                  <div className="pt-2 flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleToggleActive(item)}
                      className="font-gilroy inline-flex items-center gap-1.5 px-3 py-1.5 text-xs border border-[#E5E5E5] text-[#0A0A0A] hover:border-[#0A0A0A]"
                    >
                      {item.is_active ? (
                        <>
                          <EyeOff className="w-3.5 h-3.5" />
                          <span>Nonaktifkan</span>
                        </>
                      ) : (
                        <>
                          <Eye className="w-3.5 h-3.5" />
                          <span>Aktifkan</span>
                        </>
                      )}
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
