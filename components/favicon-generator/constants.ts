import { ManifestDisplayMode } from "./types";

export type SidebarTab = "design" | "pwa" | "paths";
export type CanvasView = "previews" | "code";
export type CodeTab = "html" | "manifest" | "nextjs" | "windows";
export type AndroidShape = "circle" | "squircle" | "rounded" | "teardrop";

export interface PlannedFile {
  name: string;
  size: string;
  tag: string;
}

export const PATH_PRESETS = ["/", "/favicon/", "/icons/", "/assets/favicon/"];

export const BG_SWATCHES = ["#ffffff", "#0c0e12", "#1e40ff", "#ff4d00", "#f4f3ef"];

export const DISPLAY_MODES: ManifestDisplayMode[] = [
  "standalone",
  "minimal-ui",
  "fullscreen",
  "browser",
];

export const ANDROID_SHAPE_STYLES: Record<
  AndroidShape,
  { labelEs: string; labelEn: string; radius: string }
> = {
  circle: { labelEs: "Círculo", labelEn: "Circle", radius: "50%" },
  squircle: { labelEs: "Squircle", labelEn: "Squircle", radius: "28%" },
  rounded: { labelEs: "Redondeado", labelEn: "Rounded", radius: "18%" },
  teardrop: { labelEs: "Gota", labelEn: "Teardrop", radius: "50% 50% 50% 14%" },
};

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  return `${(bytes / 1024).toFixed(1)} KB`;
}

export function getPlannedFiles(
  hasDarkImage: boolean,
  includeWindowsTile: boolean
): PlannedFile[] {
  return [
    { name: "favicon.ico", size: "16·32·48", tag: "ICO" },
    { name: "favicon-16x16.png", size: "16×16", tag: "PNG" },
    { name: "favicon-32x32.png", size: "32×32", tag: "PNG" },
    { name: "favicon-96x96.png", size: "96×96", tag: "SERP" },
    ...(hasDarkImage
      ? [
          { name: "favicon-dark-16x16.png", size: "16×16", tag: "DARK" },
          { name: "favicon-dark-32x32.png", size: "32×32", tag: "DARK" },
          { name: "favicon-dark-96x96.png", size: "96×96", tag: "DARK" },
        ]
      : []),
    { name: "apple-touch-icon.png", size: "180×180", tag: "iOS" },
    { name: "web-app-manifest-192x192.png", size: "192×192", tag: "PWA" },
    { name: "web-app-manifest-512x512.png", size: "512×512", tag: "PWA" },
    { name: "web-app-manifest-maskable-512x512.png", size: "512×512", tag: "MASK" },
    ...(includeWindowsTile
      ? [
          { name: "mstile-150x150.png", size: "150×150", tag: "WIN" },
          { name: "browserconfig.xml", size: "XML", tag: "WIN" },
        ]
      : []),
    { name: "site.webmanifest", size: "JSON", tag: "PWA" },
    { name: "head-tags.html", size: "HTML", tag: "CODE" },
  ];
}
