import { getFontEmbedCSS, toPng } from "html-to-image";

/**
 * Membaca file foto dari perangkat user sebagai base64 Data URL
 * dan mengecilkan resolusi berlebih (>1400px) agar export cepat dan bebas CORS.
 */
export async function readAndOptimizePhoto(file: File): Promise<string> {
  const rawDataUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        resolve(reader.result);
      } else {
        reject(new Error("Gagal membaca file gambar."));
      }
    };
    reader.onerror = () => reject(new Error("File gambar tidak dapat dibaca."));
    reader.readAsDataURL(file);
  });

  // Optimize huge mobile photos onto an offscreen canvas (max 1400px)
  const img = await new Promise<HTMLImageElement>((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error("Format gambar tidak didukung."));
    image.src = rawDataUrl;
  });

  const maxSide = 1400;
  const { naturalWidth, naturalHeight } = img;
  if (naturalWidth <= maxSide && naturalHeight <= maxSide) {
    return rawDataUrl;
  }

  const scale = maxSide / Math.max(naturalWidth, naturalHeight);
  const targetWidth = Math.round(naturalWidth * scale);
  const targetHeight = Math.round(naturalHeight * scale);

  const canvas = document.createElement("canvas");
  canvas.width = targetWidth;
  canvas.height = targetHeight;

  const ctx = canvas.getContext("2d");
  if (!ctx) return rawDataUrl;

  ctx.drawImage(img, 0, 0, targetWidth, targetHeight);

  const isPng = file.type === "image/png";
  return canvas.toDataURL(isPng ? "image/png" : "image/jpeg", 0.92);
}

/**
 * Memastikan semua <img> di dalam container sudah selesai dimuat sebelum export.
 */
async function waitForImages(node: HTMLElement): Promise<void> {
  const images = Array.from(node.querySelectorAll("img"));
  await Promise.all(
    images.map((img) => {
      if (img.complete && img.naturalWidth > 0) return Promise.resolve();
      return new Promise<void>((resolve) => {
        const done = () => resolve();
        img.addEventListener("load", done, { once: true });
        img.addEventListener("error", done, { once: true });
      });
    })
  );
}

/**
 * Merender container poster menjadi PNG resolusi tinggi (1080px+)
 * dengan font Google ter-embed sempurna.
 */
export async function exportPosterToPng(
  node: HTMLElement,
  width: number,
  height: number,
  pixelRatio = 2
): Promise<string> {
  if (typeof document !== "undefined" && document.fonts?.ready) {
    await document.fonts.ready;
  }

  await waitForImages(node);

  let fontEmbedCSS: string | undefined;
  try {
    fontEmbedCSS = await getFontEmbedCSS(node);
  } catch {
    fontEmbedCSS = undefined;
  }

  const options = {
    width,
    height,
    pixelRatio,
    cacheBust: false,
    fontEmbedCSS,
    style: {
      transform: "none",
      margin: "0",
    },
  };

  // Warm-up render pass helps Safari/mobile Chrome embed fonts and inline SVGs reliably
  try {
    await toPng(node, options);
  } catch {
    // Ignore warm-up failure and proceed to final render
  }

  return toPng(node, options);
}

export function buildDownloadFilename(childName: string): string {
  const clean = childName
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

  return `1st-birthday-${clean || "baby"}.png`;
}
