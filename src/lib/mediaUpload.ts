import { supabase } from "@/lib/supabaseClient";

export const MEDIA_BUCKET = "ruang-setara-media";

export interface UploadMediaResult {
  publicUrl: string;
  path: string;
  originalBytes: number;
  compressedBytes: number;
  mimeType: string;
}

interface CompressOptions {
  maxDimension?: number;
  webpQuality?: number;
  jpegQuality?: number;
}

function sanitizeFileBaseName(filename: string): string {
  const withoutExt = filename.replace(/\.[^.]+$/, "");
  const cleaned = withoutExt
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 40);
  return cleaned || "media";
}

function canvasToBlob(
  canvas: HTMLCanvasElement,
  mimeType: string,
  quality: number
): Promise<Blob | null> {
  return new Promise((resolve) => {
    canvas.toBlob((blob) => resolve(blob), mimeType, quality);
  });
}

async function loadImageDimensionsAndDraw(
  file: File,
  maxDimension: number
): Promise<HTMLCanvasElement> {
  if (typeof window === "undefined" || typeof document === "undefined") {
    throw new Error("Kompresi gambar hanya dapat dijalankan di browser.");
  }

  let width = 0;
  let height = 0;
  let bitmap: ImageBitmap | null = null;
  let imgEl: HTMLImageElement | null = null;
  let objectUrl: string | null = null;

  try {
    if (typeof createImageBitmap === "function") {
      bitmap = await createImageBitmap(file);
      width = bitmap.width;
      height = bitmap.height;
    } else {
      objectUrl = URL.createObjectURL(file);
      imgEl = await new Promise<HTMLImageElement>((resolve, reject) => {
        const img = new Image();
        img.onload = () => resolve(img);
        img.onerror = () =>
          reject(new Error("File gambar tidak dapat dibaca oleh browser."));
        img.src = objectUrl as string;
      });
      width = imgEl.naturalWidth || imgEl.width;
      height = imgEl.naturalHeight || imgEl.height;
    }

    if (!width || !height) {
      throw new Error("Dimensi gambar tidak valid.");
    }

    const longestSide = Math.max(width, height);
    const scale = longestSide > maxDimension ? maxDimension / longestSide : 1;
    const targetWidth = Math.max(1, Math.round(width * scale));
    const targetHeight = Math.max(1, Math.round(height * scale));

    const canvas = document.createElement("canvas");
    canvas.width = targetWidth;
    canvas.height = targetHeight;

    const ctx = canvas.getContext("2d");
    if (!ctx) {
      throw new Error("Canvas 2D context tidak tersedia.");
    }

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";

    if (bitmap) {
      ctx.drawImage(bitmap, 0, 0, targetWidth, targetHeight);
    } else if (imgEl) {
      ctx.drawImage(imgEl, 0, 0, targetWidth, targetHeight);
    }

    return canvas;
  } finally {
    if (bitmap) {
      bitmap.close();
    }
    if (objectUrl) {
      URL.revokeObjectURL(objectUrl);
    }
  }
}

/**
 * Resizes and compresses an image client-side to WebP (with JPEG fallback)
 * before uploading to reduce Supabase Storage bandwidth and quota usage.
 */
export async function compressImageForUpload(
  file: File,
  options: CompressOptions = {}
): Promise<{ blob: Blob; ext: "webp" | "jpg"; mimeType: string }> {
  const maxDimension = options.maxDimension ?? 1600;
  const webpQuality = options.webpQuality ?? 0.82;
  const jpegQuality = options.jpegQuality ?? 0.85;

  const canvas = await loadImageDimensionsAndDraw(file, maxDimension);

  const webpBlob = await canvasToBlob(canvas, "image/webp", webpQuality);
  if (webpBlob && webpBlob.type === "image/webp") {
    return { blob: webpBlob, ext: "webp", mimeType: "image/webp" };
  }

  const jpegBlob = await canvasToBlob(canvas, "image/jpeg", jpegQuality);
  if (jpegBlob) {
    return { blob: jpegBlob, ext: "jpg", mimeType: "image/jpeg" };
  }

  throw new Error("Gagal mengonversi gambar ke format .webp atau .jpg.");
}

/**
 * Compresses an image file and uploads it to the `ruang-setara-media` Supabase Storage bucket.
 */
export async function uploadWorkshopMedia(
  file: File,
  folder: "portfolio" | "samples" | "backgrounds"
): Promise<UploadMediaResult> {
  if (!supabase) {
    throw new Error(
      "Supabase belum dikonfigurasi. Isi NEXT_PUBLIC_SUPABASE_URL dan NEXT_PUBLIC_SUPABASE_ANON_KEY terlebih dahulu."
    );
  }

  if (!file.type.startsWith("image/")) {
    throw new Error("File yang dipilih harus berupa gambar (JPG, PNG, atau WebP).");
  }

  const { blob, ext, mimeType } = await compressImageForUpload(file, {
    maxDimension: folder === "backgrounds" ? 1920 : 1440,
  });

  const slug = sanitizeFileBaseName(file.name);
  const randomSuffix = Math.random().toString(36).slice(2, 8);
  const path = `${folder}/${Date.now()}-${randomSuffix}-${slug}.${ext}`;

  const { data, error } = await supabase.storage
    .from(MEDIA_BUCKET)
    .upload(path, blob, {
      contentType: mimeType,
      cacheControl: "31536000",
      upsert: false,
    });

  if (error) {
    throw new Error(`Upload ke Supabase Storage gagal: ${error.message}`);
  }

  const { data: urlData } = supabase.storage
    .from(MEDIA_BUCKET)
    .getPublicUrl(data.path);

  return {
    publicUrl: urlData.publicUrl,
    path: data.path,
    originalBytes: file.size,
    compressedBytes: blob.size,
    mimeType,
  };
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${kb.toFixed(1)} KB`;
  return `${(kb / 1024).toFixed(2)} MB`;
}
