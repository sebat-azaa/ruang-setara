"use client";

import { useRef, useState, type ChangeEvent } from "react";
import { Upload, X, Loader2 } from "lucide-react";
import { formatBytes, uploadWorkshopMedia } from "@/lib/mediaUpload";

interface MediaUploadFieldProps {
  label: string;
  value: string;
  onChange: (url: string) => void;
  folder: "portfolio" | "samples" | "backgrounds";
  placeholder?: string;
}

export function MediaUploadField({
  label,
  value,
  onChange,
  folder,
  placeholder = "https://... atau unggah foto",
}: MediaUploadFieldProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [uploadNote, setUploadNote] = useState<string | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);

  async function handleFileSelect(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;

    setUploading(true);
    setUploadError(null);
    setUploadNote(null);

    try {
      const result = await uploadWorkshopMedia(file, folder);
      onChange(result.publicUrl);
      setUploadNote(
        `Terkompresi: ${formatBytes(result.originalBytes)} → ${formatBytes(
          result.compressedBytes
        )} (${result.mimeType.replace("image/", "")})`
      );
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Gagal mengunggah gambar.";
      setUploadError(message);
    } finally {
      setUploading(false);
    }
  }

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-2">
        <label className="block font-mono text-[11px] uppercase tracking-wider text-neutral-600">
          {label}
        </label>
        {value ? (
          <button
            type="button"
            onClick={() => {
              onChange("");
              setUploadNote(null);
              setUploadError(null);
            }}
            className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-neutral-500 hover:text-[#0A0A0A]"
          >
            <X className="w-3 h-3" />
            <span>Hapus URL</span>
          </button>
        ) : null}
      </div>

      <div className="flex flex-col sm:flex-row gap-2">
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="flex-1 px-3 py-2 text-sm font-jura border border-[#E5E5E5] bg-[#FAFAFA] text-[#0A0A0A] placeholder:text-neutral-400 focus:outline-none focus:border-[#0A0A0A]"
        />

        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          onChange={handleFileSelect}
          className="hidden"
        />

        <button
          type="button"
          disabled={uploading}
          onClick={() => inputRef.current?.click()}
          className="font-gilroy inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-medium border border-[#0A0A0A] bg-white text-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-white disabled:opacity-50 transition-colors shrink-0"
        >
          {uploading ? (
            <>
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
              <span>Mengompresi...</span>
            </>
          ) : (
            <>
              <Upload className="w-3.5 h-3.5" />
              <span>Unggah Foto</span>
            </>
          )}
        </button>
      </div>

      {uploadNote ? (
        <p className="font-mono text-[11px] text-[#B45309]">{uploadNote}</p>
      ) : null}

      {uploadError ? (
        <p className="font-jura text-xs text-red-600">{uploadError}</p>
      ) : null}

      {value ? (
        <div className="relative h-28 w-full border border-[#E5E5E5] bg-[#141414] overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={value}
            alt="Preview media"
            className="w-full h-full object-cover"
          />
        </div>
      ) : null}
    </div>
  );
}
