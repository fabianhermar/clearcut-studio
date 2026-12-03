export type ActiveLensSlug =
  | "background-remover"
  | "image-optimizer"
  | "exif-stripper"
  | "aspect-ratio-fitter"
  | "gradient-extractor"
  | "favicon-generator";

export type RatioId = "1:1" | "4:5" | "9:16" | "16:9";
export type FillMode = "blur" | "obsidian" | "paper";

export interface LensMeta {
  slug: ActiveLensSlug;
  code: string;
  opticLabel: string;
  specEs: string;
  specEn: string;
  hintEs: string;
  hintEn: string;
  supportsSplit: boolean;
}

export const LENSES: LensMeta[] = [
  {
    slug: "background-remover",
    code: "01",
    opticLabel: "ALPHA // NEURAL CUTOUT",
    specEs: "ONNX · Recorte + Pincel",
    specEn: "ONNX · Cutout + Brush",
    hintEs: "Mueve el cursor (o ← →) para revelar el canal alpha con la lupa óptica.",
    hintEn: "Move cursor (or ← →) to reveal the alpha channel with the optical loupe.",
    supportsSplit: true,
  },
  {
    slug: "image-optimizer",
    code: "02",
    opticLabel: "WASM // LIBAVIF 2× LOUPE",
    specEs: "AVIF · WebP · -90% peso",
    specEn: "AVIF · WebP · -90% size",
    hintEs: "Inspecciona nitidez 2× y alterna calidad AVIF en tiempo real.",
    hintEn: "Inspect 2× edge fidelity and toggle AVIF quality presets live.",
    supportsSplit: true,
  },
  {
    slug: "exif-stripper",
    code: "03",
    opticLabel: "EXIF // PRIVACY X-RAY",
    specEs: "GPS · Cámara · 0 metadatos",
    specEn: "GPS · Camera · 0 metadata",
    hintEs: "Pasa el visor sobre la foto para detectar y purgar GPS y datos de cámara.",
    hintEn: "Sweep the lens across the photo to scrub leaked GPS and camera data.",
    supportsSplit: true,
  },
  {
    slug: "aspect-ratio-fitter",
    code: "04",
    opticLabel: "FRAME // NO-CROP FITTER",
    specEs: "1:1 · 4:5 · 9:16 · 16:9",
    specEn: "1:1 · 4:5 · 9:16 · 16:9",
    hintEs: "Cambia la relación de aspecto y el relleno sin mutilar el encuadre.",
    hintEn: "Switch social ratios and backdrop fill without cropping your frame.",
    supportsSplit: false,
  },
  {
    slug: "gradient-extractor",
    code: "05",
    opticLabel: "CHROMA // LIVE COLORIMETER",
    specEs: "Muestreo real HEX + CSS",
    specEn: "Live HEX sampler + CSS",
    hintEs: "Mueve el cuentagotas sobre la imagen para leer píxeles reales y haz clic para fijar color.",
    hintEn: "Move the eyedropper over the image to sample real pixels; click to pin a swatch.",
    supportsSplit: false,
  },
  {
    slug: "favicon-generator",
    code: "06",
    opticLabel: "PWA // MULTI-SURFACE ICONS",
    specEs: "ICO · Apple · Manifest ZIP",
    specEn: "ICO · Apple · Manifest ZIP",
    hintEs: "Previsualiza pestañas claro/oscuro, Google e iconos móviles al instante.",
    hintEn: "Preview light/dark browser tabs, Google SERP, and mobile icons instantly.",
    supportsSplit: false,
  },
];

export const QUALITY_PRESETS = [
  { q: 55, kb: 198, savings: 92, label: "Q55 · ULTRA" },
  { q: 75, kb: 245, savings: 90, label: "Q75 · BALANCED" },
  { q: 90, kb: 412, savings: 83, label: "Q90 · MASTER" },
] as const;

export const RATIO_PRESETS: Record<
  RatioId,
  { label: string; dims: string; boxClass: string }
> = {
  "1:1": { label: "1:1", dims: "1080 × 1080", boxClass: "aspect-square w-[58%] max-w-[235px]" },
  "4:5": { label: "4:5", dims: "1080 × 1350", boxClass: "aspect-[4/5] w-[49%] max-w-[205px]" },
  "9:16": { label: "9:16", dims: "1080 × 1920", boxClass: "aspect-[9/16] h-[86%] w-auto" },
  "16:9": { label: "16:9", dims: "1920 × 1080", boxClass: "aspect-[16/9] w-[86%] max-w-[390px]" },
};

export const EXIF_LEAKS = [
  { id: "gps", x: 27, y: 28, tag: "GPS", val: "47.6062° N, 122.33° W" },
  { id: "cam", x: 73, y: 27, tag: "BODY", val: "SONY ILCE-7M4" },
  { id: "lens", x: 26, y: 72, tag: "OPTIC", val: "FE 35mm · ISO 200" },
  { id: "time", x: 74, y: 72, tag: "DATE", val: "2026:10:14 18:42" },
];

export function rgbToHex(r: number, g: number, b: number): string {
  return (
    "#" +
    [r, g, b]
      .map((v) => v.toString(16).padStart(2, "0"))
      .join("")
      .toUpperCase()
  );
}
