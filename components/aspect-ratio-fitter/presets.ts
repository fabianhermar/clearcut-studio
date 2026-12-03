import { AspectRatioType, BackdropGradientMode, FrameStyle } from "./types";

export const RATIO_PRESETS: Array<{
  value: AspectRatioType;
  label: string;
  subEs: string;
  subEn: string;
}> = [
  { value: "1:1", label: "1:1", subEs: "Feed / Cuadrado", subEn: "Square" },
  { value: "4:5", label: "4:5", subEs: "Instagram Post", subEn: "IG Portrait" },
  { value: "9:16", label: "9:16", subEs: "Reels / Stories", subEn: "Stories" },
  { value: "16:9", label: "16:9", subEs: "YouTube / Hero", subEn: "Widescreen" },
  { value: "3:2", label: "3:2", subEs: "Foto 35mm", subEn: "35mm Photo" },
  { value: "4:3", label: "4:3", subEs: "Presentación", subEn: "Slide" },
  { value: "21:9", label: "21:9", subEs: "Cinema / X", subEn: "Ultrawide" },
  { value: "2:3", label: "2:3", subEs: "Póster / Pin", subEn: "Poster" },
  { value: "original", label: "ORIG", subEs: "Original", subEn: "Original" },
  { value: "custom", label: "LIBRE", subEs: "Personalizado", subEn: "Custom" },
];

export const SOLID_SWATCHES = [
  "#ffffff",
  "#f4f3ef",
  "#0c0e12",
  "#1e40ff",
  "#ff4d00",
  "#0f766e",
  "#e2e8f0",
  "#1f2430",
];

export const GRADIENT_PRESETS: Array<{
  name: string;
  mode: BackdropGradientMode;
  colors: string[];
  angle: number;
}> = [
  { name: "Cobalt Night", mode: "linear", colors: ["#1e40ff", "#0c0e12"], angle: 135 },
  { name: "Darkroom Flame", mode: "linear", colors: ["#ff4d00", "#1e40ff", "#0c0e12"], angle: 125 },
  { name: "Aurora Mesh", mode: "mesh", colors: ["#1e40ff", "#0f766e", "#ff4d00", "#0c0e12"], angle: 135 },
  { name: "Prism Conic", mode: "conic", colors: ["#1e40ff", "#ec4899", "#ff4d00", "#0c0e12"], angle: 45 },
  { name: "Warm Studio", mode: "radial", colors: ["#f4f3ef", "#d6d1c4", "#9c9484"], angle: 160 },
  { name: "Cyber Violet", mode: "mesh", colors: ["#4f46e5", "#ec4899", "#0ea5e9", "#0c0e12"], angle: 120 },
];

export const EXTRA_STOP_PALETTE = ["#ff4d00", "#0f766e", "#ec4899", "#f4f3ef"];

export const FRAME_OPTIONS: Array<{
  id: FrameStyle;
  es: string;
  en: string;
  descEs: string;
  descEn: string;
}> = [
  { id: "none", es: "Sin marco", en: "No Frame", descEs: "Bordes limpios", descEn: "Clean edges" },
  { id: "gallery", es: "Galería", en: "Gallery", descEs: "Passe-partout", descEn: "Museum border" },
  { id: "museum", es: "Doble Museo", en: "Double Museum", descEs: "Bisel grabado", descEn: "Engraved bevel" },
  { id: "polaroid", es: "Polaroid", en: "Polaroid", descEs: "Instantánea", descEn: "Instant film" },
  { id: "film", es: "Película 35mm", en: "35mm Film", descEs: "Perforaciones", descEn: "Sprocket strip" },
  { id: "window", es: "Ventana macOS", en: "macOS Window", descEs: "Semáforos", descEn: "Traffic lights" },
  { id: "browser", es: "Navegador Pro", en: "Pro Browser", descEs: "Barra + URL", descEn: "Chrome + URL" },
  { id: "glass", es: "Cristal Glass", en: "Glass Bezel", descEs: "Translúcido", descEn: "Frosted rim" },
  { id: "neon", es: "Neón Glow", en: "Neon Glow", descEs: "Halo luminoso", descEn: "Luminous halo" },
  { id: "editorial", es: "Editorial Suizo", en: "Swiss Editorial", descEs: "Pie técnico", descEn: "Caption bar" },
];

export const THREE_D_PRESETS = [
  { id: "flat", es: "Plano", en: "Flat", rx: 0, ry: 0, rz: 0, oz: 0 },
  { id: "iso-l", es: "3D Izq", en: "3D Left", rx: 10, ry: 18, rz: -3, oz: 12 },
  { id: "iso-r", es: "3D Der", en: "3D Right", rx: 10, ry: -18, rz: 3, oz: 12 },
  { id: "float", es: "Flotante", en: "Floating", rx: 16, ry: -10, rz: -4, oz: 20 },
] as const;
