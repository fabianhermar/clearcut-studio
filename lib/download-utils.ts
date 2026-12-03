import type { ExportFormat } from "@/lib/constants";

/**
 * Trigger a browser file download from an in-memory Blob and revoke the temporary Object URL.
 */
export function triggerBlobDownload(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/**
 * Trigger a browser file download directly from a data URL or object URL.
 */
export function triggerDataUrlDownload(dataUrl: string, filename: string): void {
  const anchor = document.createElement("a");
  anchor.href = dataUrl;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
}

/**
 * Read a browser File into a base64 Data URL.
 */
export function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (ev) => {
      const result = ev.target?.result;
      if (typeof result === "string") resolve(result);
      else reject(new Error("Empty file reader result"));
    };
    reader.onerror = () => reject(new Error("Failed to read file"));
    reader.readAsDataURL(file);
  });
}

/**
 * Fetch a local demo/sample image URL and wrap it as a browser File object.
 */
export async function fetchUrlAsFile(
  src: string,
  fallbackName: string = "sample.jpg"
): Promise<File> {
  const res = await fetch(src);
  if (!res.ok) {
    throw new Error(`Failed to fetch sample: ${res.status}`);
  }
  const blob = await res.blob();
  const name = src.split("/").pop() || fallbackName;
  return new File([blob], name, { type: blob.type || "image/jpeg" });
}

/**
 * Download the contents of a canvas as an image file, optionally compositing a matte backdrop.
 */
export async function downloadCanvasAsImage(
  canvas: HTMLCanvasElement,
  format: ExportFormat,
  filename: string = "imagen-sin-fondo",
  backgroundColor?: string | null
): Promise<void> {
  const mimeType =
    format === "jpg"
      ? "image/jpeg"
      : format === "avif"
      ? "image/avif"
      : `image/${format}`;
  const quality =
    format === "png" ? undefined : format === "avif" ? 0.9 : 0.95;

  let targetCanvas = canvas;
  const resolvedBg = backgroundColor || (format === "jpg" ? "#ffffff" : null);

  if (resolvedBg) {
    const composite = document.createElement("canvas");
    composite.width = canvas.width;
    composite.height = canvas.height;
    const ctx = composite.getContext("2d");
    if (ctx) {
      ctx.fillStyle = resolvedBg;
      ctx.fillRect(0, 0, composite.width, composite.height);
      ctx.drawImage(canvas, 0, 0);
      targetCanvas = composite;
    }
  }

  return new Promise((resolve) => {
    targetCanvas.toBlob(
      (blob) => {
        if (blob) {
          triggerBlobDownload(blob, `${filename}.${format}`);
        }
        resolve();
      },
      mimeType,
      quality
    );
  });
}
