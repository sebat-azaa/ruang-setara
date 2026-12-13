"use client";

import { useEffect, useState } from "react";
import { RotateCcw, Save } from "lucide-react";
import { supabase } from "@/lib/supabaseClient";
import {
  SECTION_BACKGROUND_META,
  type SectionKey,
  type SiteBackground,
} from "@/types/cms";
import { MediaUploadField } from "@/components/admin/MediaUploadField";

interface BackgroundsAdminTabProps {
  backgrounds: SiteBackground[];
  onRefresh: () => Promise<void>;
}

const SECTION_KEYS: SectionKey[] = [
  "hero",
  "about",
  "services",
  "portfolio",
  "contact",
];

interface DraftBackground {
  image_url: string;
  overlay_opacity: number;
}

export function BackgroundsAdminTab({
  backgrounds,
  onRefresh,
}: BackgroundsAdminTabProps) {
  const [drafts, setDrafts] = useState<Record<SectionKey, DraftBackground>>(() => {
    const initial = {} as Record<SectionKey, DraftBackground>;
    for (const key of SECTION_KEYS) {
      const existing = backgrounds.find((b) => b.section_key === key);
      const meta = SECTION_BACKGROUND_META[key];
      initial[key] = {
        image_url: existing?.image_url ?? meta.defaultImage,
        overlay_opacity: existing?.overlay_opacity ?? meta.defaultOpacity,
      };
    }
    return initial;
  });

  const [savingKey, setSavingKey] = useState<SectionKey | null>(null);
  const [statusMap, setStatusMap] = useState<
    Partial<Record<SectionKey, { type: "ok" | "err"; text: string }>>
  >({});

  useEffect(() => {
    const next = {} as Record<SectionKey, DraftBackground>;
    for (const key of SECTION_KEYS) {
      const existing = backgrounds.find((b) => b.section_key === key);
      const meta = SECTION_BACKGROUND_META[key];
      next[key] = {
        image_url: existing?.image_url ?? meta.defaultImage,
        overlay_opacity: existing?.overlay_opacity ?? meta.defaultOpacity,
      };
    }
    setDrafts(next);
  }, [backgrounds]);

  async function handleSave(key: SectionKey) {
    if (!supabase) return;
    setSavingKey(key);
    setStatusMap((prev) => ({ ...prev, [key]: undefined }));

    const draft = drafts[key];
    const clampedOpacity = Math.min(Math.max(Number(draft.overlay_opacity) || 0.45, 0), 1);

    try {
      const { error } = await supabase.from("site_backgrounds").upsert(
        {
          section_key: key,
          image_url: draft.image_url.trim() || SECTION_BACKGROUND_META[key].defaultImage,
          overlay_opacity: clampedOpacity,
          updated_at: new Date().toISOString(),
        },
        { onConflict: "section_key" }
      );
      if (error) throw error;

      setStatusMap((prev) => ({
        ...prev,
        [key]: { type: "ok", text: "Background disimpan." },
      }));
      await onRefresh();
    } catch (err) {
      setStatusMap((prev) => ({
        ...prev,
        [key]: {
          type: "err",
          text: err instanceof Error ? err.message : "Gagal menyimpan background.",
        },
      }));
    } finally {
      setSavingKey(null);
    }
  }

  function handleResetDraft(key: SectionKey) {
    const meta = SECTION_BACKGROUND_META[key];
    setDrafts((prev) => ({
      ...prev,
      [key]: {
        image_url: meta.defaultImage,
        overlay_opacity: meta.defaultOpacity,
      },
    }));
  }

  return (
    <div className="space-y-6">
      <div className="border border-[#E5E5E5] bg-white px-6 py-4">
        <h2 className="font-gilroy text-base font-semibold text-[#0A0A0A]">
          Pengaturan Background per Section (`site_backgrounds`)
        </h2>
        <p className="font-jura text-xs text-neutral-500 mt-1">
          Atur gambar latar dan tingkat kepekatan overlay gelap untuk tiap section.
          Jika belum disimpan ke database, website menggunakan foto workshop bawaan.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {SECTION_KEYS.map((key) => {
          const meta = SECTION_BACKGROUND_META[key];
          const draft = drafts[key];
          const status = statusMap[key];

          return (
            <div
              key={key}
              className="border border-[#E5E5E5] bg-white p-6 space-y-5 flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#E5E5E5]">
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-widest text-[#B45309]">
                      section_key: {key}
                    </span>
                    <h3 className="font-gilroy text-lg font-semibold text-[#0A0A0A]">
                      {meta.label}
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleResetDraft(key)}
                    className="font-gilroy inline-flex items-center gap-1.5 px-3 py-1.5 text-xs border border-[#E5E5E5] text-neutral-600 hover:border-[#0A0A0A] hover:text-[#0A0A0A]"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Default</span>
                  </button>
                </div>

                {/* Live overlay preview */}
                <div className="relative h-36 border border-[#262626] bg-[#0A0A0A] overflow-hidden">
                  {draft.image_url ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={draft.image_url}
                      alt={`Preview background ${meta.label}`}
                      className="w-full h-full object-cover"
                    />
                  ) : null}
                  <div
                    className="absolute inset-0 bg-[#0A0A0A]"
                    style={{ opacity: draft.overlay_opacity }}
                  />
                  <div className="absolute inset-0 p-4 flex flex-col justify-end">
                    <span className="font-mono text-[10px] uppercase tracking-widest text-[#D97706]">
                      Preview Kontras
                    </span>
                    <p className="font-gilroy text-sm font-semibold text-white">
                      {meta.label} — Overlay {Math.round(draft.overlay_opacity * 100)}%
                    </p>
                  </div>
                </div>

                <MediaUploadField
                  label="URL Gambar / Unggah Foto"
                  value={draft.image_url}
                  onChange={(url) =>
                    setDrafts((prev) => ({
                      ...prev,
                      [key]: { ...prev[key], image_url: url },
                    }))
                  }
                  folder="backgrounds"
                />

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <label className="font-mono text-[11px] uppercase tracking-wider text-neutral-600">
                      Overlay Opacity
                    </label>
                    <span className="font-mono text-xs font-semibold text-[#0A0A0A] tabular-nums">
                      {draft.overlay_opacity.toFixed(2)} (
                      {Math.round(draft.overlay_opacity * 100)}%)
                    </span>
                  </div>
                  <input
                    type="range"
                    min={0.1}
                    max={0.9}
                    step={0.05}
                    value={draft.overlay_opacity}
                    onChange={(e) =>
                      setDrafts((prev) => ({
                        ...prev,
                        [key]: {
                          ...prev[key],
                          overlay_opacity: parseFloat(e.target.value),
                        },
                      }))
                    }
                    className="w-full accent-[#B45309]"
                  />
                </div>
              </div>

              <div className="space-y-2 pt-2">
                {status ? (
                  <p
                    className={`font-jura text-xs ${
                      status.type === "ok" ? "text-emerald-700" : "text-red-600"
                    }`}
                  >
                    {status.text}
                  </p>
                ) : null}

                <button
                  type="button"
                  disabled={savingKey === key}
                  onClick={() => handleSave(key)}
                  className="font-gilroy w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium bg-[#B45309] text-white hover:bg-[#92400E] disabled:opacity-50 transition-colors"
                >
                  <Save className="w-4 h-4" />
                  <span>
                    {savingKey === key ? "Menyimpan..." : `Simpan ${meta.label}`}
                  </span>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
