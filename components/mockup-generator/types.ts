export type FrameStyle =
  | "none"
  | "macos"
  | "browser"
  | "glass-light"
  | "glass-dark"
  | "liquid-glass"
  | "inset-light"
  | "inset-dark"
  | "outline"
  | "border"
  | "stack"
  | "iphone-15-pro"
  | "iphone-14"
  | "iphone-se"
  | "ipad"
  | "android"
  | "android-tab"
  | "hd";

export type AspectRatio =
  | "auto"
  | "16:9"
  | "4:3"
  | "1:1"
  | "9:16"
  | "4:5"
  | "2:1"
  | "3:2";

export type ShadowType = "none" | "spread" | "hug" | "bottom" | "ambient";
export type FilterEffect = "none" | "noise" | "vignette" | "grain";
export type DeviceColor = "black" | "white";
export type ImageFit = "cover" | "contain";

// ─── Slide 2.0 Atmosphere & Overlay Types ─────────────────────────────────────
export type SlideLighting = "none" | "spotlight" | "stage" | "prism" | "cinema";
export type SlideScene = "none" | "window-shadow" | "blinds" | "shapes";
export type SlideVfx = "none" | "light-leak" | "crt" | "particles";
export type WatermarkStyle = "minimal" | "glass" | "badge";
export type WatermarkPosition = "top-left" | "top-right" | "bottom-left" | "bottom-right";

export interface FramedSettings {
  frameStyle: FrameStyle;
  background: string;
  customBgImage?: string;
  bgBlur: number;
  bgNoise: number;
  padding: number;
  rounded: number;
  canvasRadius: number;
  shadow: number;
  shadowType: ShadowType;
  shadowColor: string;
  aspectRatio: AspectRatio;
  zoom: number;
  tiltX: number;
  tiltY: number;
  rotateZ: number;
  offsetX: number;
  offsetY: number;
  filterEffect: FilterEffect;
  glare: boolean;
  deviceColor: DeviceColor;
  imageFit: ImageFit;
  screenBg: string;
  browserUrl: string;
  hdMockupId?: string;
  // Slide 2.0 controls
  slideLighting: SlideLighting;
  lightingIntensity: number;
  lightingAngle: number;
  slideScene: SlideScene;
  sceneOpacity: number;
  slideVfx: SlideVfx;
  vfxIntensity: number;
  watermarkEnabled: boolean;
  watermarkText: string;
  watermarkStyle: WatermarkStyle;
  watermarkPosition: WatermarkPosition;
  watermarkTheme: "light" | "dark";
}

/** Exact logical studio dimensions (1× base; 2× and 3× scale cleanly for 2K/4K export). */
export const ASPECT_DIMENSIONS: Record<Exclude<AspectRatio, "auto">, { w: number; h: number }> = {
  "16:9": { w: 1280, h: 720 },
  "4:3": { w: 1200, h: 900 },
  "1:1": { w: 1080, h: 1080 },
  "9:16": { w: 900, h: 1600 },
  "4:5": { w: 1000, h: 1250 },
  "2:1": { w: 1280, h: 640 },
  "3:2": { w: 1200, h: 800 },
};

export interface PerspectivePreset {
  id: string;
  labelEs: string;
  labelEn: string;
  tiltX: number;
  tiltY: number;
  rotateZ: number;
}

export const PERSPECTIVE_PRESETS: PerspectivePreset[] = [
  { id: "flat", labelEs: "Plano", labelEn: "Flat", tiltX: 0, tiltY: 0, rotateZ: 0 },
  { id: "soft-left", labelEs: "Suave Izq", labelEn: "Soft Left", tiltX: 6, tiltY: 14, rotateZ: -2 },
  { id: "soft-right", labelEs: "Suave Der", labelEn: "Soft Right", tiltX: 6, tiltY: -14, rotateZ: 2 },
  { id: "hero", labelEs: "Hero Float", labelEn: "Hero Float", tiltX: 14, tiltY: -16, rotateZ: 4 },
  { id: "iso", labelEs: "Isométrico", labelEn: "Isometric", tiltX: 22, tiltY: -22, rotateZ: 8 },
  { id: "dramatic", labelEs: "Dramático", labelEn: "Dramatic", tiltX: -12, tiltY: 20, rotateZ: -5 },
];

export interface LayoutPreset {
  id: string;
  labelEs: string;
  labelEn: string;
  settings: Partial<FramedSettings>;
}

/** Iconic shots.so-style editorial layout compositions (1-click positioning & framing). */
export const LAYOUT_PRESETS: LayoutPreset[] = [
  {
    id: "center",
    labelEs: "Centrado",
    labelEn: "Centered",
    settings: { offsetX: 0, offsetY: 0, zoom: 100, tiltX: 0, tiltY: 0, rotateZ: 0 },
  },
  {
    id: "bottom-peek",
    labelEs: "Base",
    labelEn: "Bottom Peek",
    settings: { offsetX: 0, offsetY: 135, zoom: 112, tiltX: 0, tiltY: 0, rotateZ: 0 },
  },
  {
    id: "top-peek",
    labelEs: "Superior",
    labelEn: "Top Peek",
    settings: { offsetX: 0, offsetY: -135, zoom: 112, tiltX: 0, tiltY: 0, rotateZ: 0 },
  },
  {
    id: "right-bleed",
    labelEs: "Derecha",
    labelEn: "Right Bleed",
    settings: { offsetX: 170, offsetY: 16, zoom: 112, tiltX: 6, tiltY: -14, rotateZ: 2 },
  },
  {
    id: "left-bleed",
    labelEs: "Izquierda",
    labelEn: "Left Bleed",
    settings: { offsetX: -170, offsetY: 16, zoom: 112, tiltX: 6, tiltY: 14, rotateZ: -2 },
  },
  {
    id: "corner-peek",
    labelEs: "Esquina",
    labelEn: "Corner Peek",
    settings: { offsetX: 140, offsetY: 120, zoom: 118, tiltX: 8, tiltY: -12, rotateZ: -3 },
  },
  {
    id: "iso-float",
    labelEs: "Isométrico",
    labelEn: "Iso Float",
    settings: { offsetX: 0, offsetY: -10, zoom: 96, tiltX: 20, tiltY: -20, rotateZ: 7 },
  },
  {
    id: "hero-tilt",
    labelEs: "Hero Tilt",
    labelEn: "Hero Tilt",
    settings: { offsetX: 0, offsetY: 24, zoom: 104, tiltX: 12, tiltY: -14, rotateZ: 2 },
  },
];

export interface MagicPreset {
  name: string;
  swatch: string;
  previewStyle: "window-light" | "window-dark" | "phone" | "laptop" | "glass-tilt" | "stack";
  settings: Partial<FramedSettings>;
}

export const MAGIC_PRESETS: MagicPreset[] = [
  {
    name: "Studio",
    swatch: "linear-gradient(135deg, #f4f3ef 0%, #dcdad0 100%)",
    previewStyle: "window-light",
    settings: {
      frameStyle: "macos",
      deviceColor: "white",
      background: "linear-gradient(145deg, #f4f3ef 0%, #e7e5dd 100%)",
      customBgImage: undefined,
      padding: 72,
      rounded: 16,
      shadow: 55,
      shadowType: "ambient",
      shadowColor: "#0c0e12",
      tiltX: 0,
      tiltY: 0,
      rotateZ: 0,
      offsetX: 0,
      offsetY: 0,
      zoom: 100,
      glare: false,
      bgNoise: 6,
      filterEffect: "none",
    },
  },
  {
    name: "Linear Dark",
    swatch: "radial-gradient(at 30% 20%, #3b82f6 0%, #090b12 75%)",
    previewStyle: "window-dark",
    settings: {
      frameStyle: "glass-dark",
      deviceColor: "black",
      background:
        "radial-gradient(at 25% 15%, hsla(224,100%,45%,0.42) 0px, transparent 55%), radial-gradient(at 80% 85%, hsla(265,90%,40%,0.35) 0px, transparent 55%), #090b12",
      customBgImage: undefined,
      padding: 72,
      rounded: 20,
      shadow: 75,
      shadowType: "ambient",
      shadowColor: "#000000",
      tiltX: 6,
      tiltY: -12,
      rotateZ: 1,
      offsetX: 0,
      offsetY: 0,
      zoom: 100,
      glare: true,
      bgNoise: 12,
      filterEffect: "none",
    },
  },
  {
    name: "Sunset",
    swatch: "linear-gradient(135deg, #fb7185 0%, #fb923c 50%, #38bdf8 100%)",
    previewStyle: "window-dark",
    settings: {
      frameStyle: "macos",
      deviceColor: "black",
      background:
        "radial-gradient(at 0% 0%, hsla(340,100%,74%,1) 0px, transparent 55%), radial-gradient(at 100% 0%, hsla(28,100%,70%,1) 0px, transparent 55%), radial-gradient(at 50% 100%, hsla(195,100%,56%,1) 0px, transparent 55%), #fca5a5",
      customBgImage: undefined,
      padding: 72,
      rounded: 18,
      shadow: 65,
      shadowType: "ambient",
      shadowColor: "#7c2d12",
      tiltX: 0,
      tiltY: 0,
      rotateZ: 0,
      offsetX: 0,
      offsetY: 0,
      zoom: 100,
      glare: true,
      bgNoise: 8,
      filterEffect: "none",
    },
  },
  {
    name: "iPhone Pro",
    swatch: "linear-gradient(135deg, #1e1b4b 0%, #4f46e5 100%)",
    previewStyle: "phone",
    settings: {
      frameStyle: "hd",
      hdMockupId: "hd-iphone-17-pro",
      background:
        "radial-gradient(at 30% 20%, hsla(235,95%,52%,0.6) 0px, transparent 55%), radial-gradient(at 80% 85%, hsla(275,90%,45%,0.45) 0px, transparent 55%), #070815",
      customBgImage: undefined,
      padding: 56,
      shadow: 80,
      shadowType: "spread",
      shadowColor: "#000000",
      tiltX: 0,
      tiltY: 0,
      rotateZ: 0,
      offsetX: 0,
      offsetY: 0,
      zoom: 100,
      glare: true,
      bgNoise: 10,
      filterEffect: "none",
    },
  },
  {
    name: "MacBook",
    swatch: "linear-gradient(135deg, #0f172a 0%, #334155 100%)",
    previewStyle: "laptop",
    settings: {
      frameStyle: "hd",
      hdMockupId: "hd-macbook-pro-15-spacegrey",
      background:
        "radial-gradient(at 50% 0%, hsla(215,65%,35%,0.55) 0px, transparent 60%), linear-gradient(180deg, #0f172a 0%, #020617 100%)",
      customBgImage: undefined,
      padding: 52,
      shadow: 75,
      shadowType: "bottom",
      shadowColor: "#000000",
      tiltX: 0,
      tiltY: 0,
      rotateZ: 0,
      offsetX: 0,
      offsetY: 0,
      zoom: 100,
      glare: false,
      bgNoise: 8,
      filterEffect: "none",
    },
  },
  {
    name: "Mint SaaS",
    swatch: "linear-gradient(135deg, #86efac 0%, #2dd4bf 100%)",
    previewStyle: "window-light",
    settings: {
      frameStyle: "browser",
      deviceColor: "white",
      background:
        "radial-gradient(at 0% 0%, hsla(148,95%,78%,1) 0px, transparent 55%), radial-gradient(at 100% 100%, hsla(172,90%,58%,1) 0px, transparent 55%), #a7f3d0",
      customBgImage: undefined,
      padding: 68,
      rounded: 16,
      shadow: 55,
      shadowType: "ambient",
      shadowColor: "#065f46",
      tiltX: 0,
      tiltY: 0,
      rotateZ: 0,
      offsetX: 0,
      offsetY: 0,
      zoom: 100,
      glare: false,
      bgNoise: 4,
      filterEffect: "none",
    },
  },
  {
    name: "Hero 3D",
    swatch: "linear-gradient(135deg, #6366f1 0%, #ec4899 100%)",
    previewStyle: "glass-tilt",
    settings: {
      frameStyle: "glass-light",
      background:
        "radial-gradient(at 20% 20%, hsla(245,95%,68%,1) 0px, transparent 55%), radial-gradient(at 85% 30%, hsla(330,95%,68%,1) 0px, transparent 55%), radial-gradient(at 50% 95%, hsla(195,95%,62%,1) 0px, transparent 55%), #c7d2fe",
      customBgImage: undefined,
      padding: 76,
      rounded: 22,
      shadow: 70,
      shadowType: "ambient",
      shadowColor: "#312e81",
      tiltX: 12,
      tiltY: -16,
      rotateZ: 3,
      offsetX: 0,
      offsetY: 0,
      zoom: 100,
      glare: true,
      bgNoise: 6,
      filterEffect: "none",
    },
  },
  {
    name: "Stack",
    swatch: "linear-gradient(135deg, #ff4d00 0%, #fbbf24 100%)",
    previewStyle: "stack",
    settings: {
      frameStyle: "stack",
      background:
        "radial-gradient(at 15% 15%, hsla(20,100%,62%,1) 0px, transparent 55%), radial-gradient(at 90% 85%, hsla(42,100%,60%,1) 0px, transparent 55%), #fff7ed",
      customBgImage: undefined,
      padding: 76,
      rounded: 18,
      shadow: 60,
      shadowType: "ambient",
      shadowColor: "#7c2d12",
      tiltX: 0,
      tiltY: 0,
      rotateZ: 0,
      offsetX: 0,
      offsetY: 0,
      zoom: 100,
      glare: false,
      bgNoise: 6,
      filterEffect: "none",
    },
  },
];

export const BACKGROUNDS: {
  name: string;
  value: string;
  bg: string;
  category: "mesh" | "gradient" | "solid" | "special";
}[] = [
  // ── Special ──────────────────────────────────────────────────────────────
  { name: "Transparent", value: "transparent", bg: "transparent", category: "special" },

  // ── Mesh (22) ─────────────────────────────────────────────────────────────
  {
    name: "Optical Cobalt",
    value:
      "radial-gradient(at 20% 20%, hsla(228,100%,56%,0.9) 0px, transparent 55%), radial-gradient(at 85% 80%, hsla(18,100%,55%,0.7) 0px, transparent 55%), #0c0e12",
    bg: "#1e40ff",
    category: "mesh",
  },
  {
    name: "Sunset Mesh",
    value:
      "radial-gradient(at 40% 20%, hsla(28,100%,74%,1) 0px, transparent 50%), radial-gradient(at 80% 0%, hsla(189,100%,56%,1) 0px, transparent 50%), radial-gradient(at 0% 50%, hsla(355,100%,93%,1) 0px, transparent 50%), radial-gradient(at 80% 50%, hsla(340,100%,76%,1) 0px, transparent 50%), radial-gradient(at 0% 100%, hsla(22,100%,77%,1) 0px, transparent 50%), #fca5a5",
    bg: "#fca5a5",
    category: "mesh",
  },
  {
    name: "Ocean Mesh",
    value:
      "radial-gradient(at 40% 20%, hsla(189,100%,56%,1) 0px, transparent 50%), radial-gradient(at 80% 0%, hsla(242,100%,70%,1) 0px, transparent 50%), radial-gradient(at 0% 50%, hsla(289,100%,70%,1) 0px, transparent 50%), radial-gradient(at 80% 50%, hsla(340,100%,76%,1) 0px, transparent 50%), #67e8f9",
    bg: "#67e8f9",
    category: "mesh",
  },
  {
    name: "Deep Purple",
    value:
      "radial-gradient(at 0% 0%, hsla(253,16%,7%,1) 0, transparent 50%), radial-gradient(at 50% 0%, hsla(225,39%,30%,1) 0, transparent 50%), radial-gradient(at 100% 0%, hsla(339,49%,30%,1) 0, transparent 50%), radial-gradient(at 0% 100%, hsla(260,60%,15%,1) 0, transparent 50%), #1e1b4b",
    bg: "#4c1d95",
    category: "mesh",
  },
  {
    name: "Mint Mesh",
    value:
      "radial-gradient(at 0% 50%, hsla(148,100%,76%,1) 0px, transparent 50%), radial-gradient(at 100% 0%, hsla(168,100%,56%,1) 0px, transparent 50%), radial-gradient(at 0% 100%, hsla(113,100%,80%,1) 0px, transparent 50%), radial-gradient(at 80% 100%, hsla(180,100%,56%,1) 0px, transparent 50%), #86efac",
    bg: "#86efac",
    category: "mesh",
  },
  {
    name: "Fire Mesh",
    value:
      "radial-gradient(at 40% 20%, hsla(20,100%,70%,1) 0px, transparent 50%), radial-gradient(at 80% 0%, hsla(40,100%,60%,1) 0px, transparent 50%), radial-gradient(at 0% 50%, hsla(0,100%,70%,1) 0px, transparent 50%), radial-gradient(at 80% 50%, hsla(15,100%,65%,1) 0px, transparent 50%), #fb923c",
    bg: "#fb923c",
    category: "mesh",
  },
  {
    name: "Rose Mesh",
    value:
      "radial-gradient(at 40% 20%, hsla(330,100%,85%,1) 0px, transparent 50%), radial-gradient(at 80% 50%, hsla(315,100%,75%,1) 0px, transparent 50%), radial-gradient(at 0% 80%, hsla(340,100%,80%,1) 0px, transparent 50%), #f9a8d4",
    bg: "#f9a8d4",
    category: "mesh",
  },
  {
    name: "Indigo Mesh",
    value:
      "radial-gradient(at 0% 30%, hsla(240,100%,70%,1) 0px, transparent 50%), radial-gradient(at 100% 0%, hsla(270,100%,60%,1) 0px, transparent 50%), radial-gradient(at 50% 100%, hsla(220,100%,75%,1) 0px, transparent 50%), #3730a3",
    bg: "#818cf8",
    category: "mesh",
  },
  {
    name: "Forest Mesh",
    value:
      "radial-gradient(at 0% 0%, hsla(130,80%,50%,1) 0px, transparent 50%), radial-gradient(at 100% 100%, hsla(160,100%,35%,1) 0px, transparent 50%), radial-gradient(at 50% 50%, hsla(145,60%,60%,1) 0px, transparent 50%), #15803d",
    bg: "#4ade80",
    category: "mesh",
  },
  {
    name: "Gold Mesh",
    value:
      "radial-gradient(at 0% 0%, hsla(45,100%,75%,1) 0px, transparent 50%), radial-gradient(at 100% 100%, hsla(30,100%,60%,1) 0px, transparent 50%), radial-gradient(at 50% 0%, hsla(50,100%,80%,1) 0px, transparent 50%), #d97706",
    bg: "#fbbf24",
    category: "mesh",
  },
  {
    name: "Lavender Mesh",
    value:
      "radial-gradient(at 20% 30%, hsla(280,100%,80%,1) 0px, transparent 50%), radial-gradient(at 80% 70%, hsla(260,100%,75%,1) 0px, transparent 50%), radial-gradient(at 50% 0%, hsla(300,100%,85%,1) 0px, transparent 50%), #ede9fe",
    bg: "#c4b5fd",
    category: "mesh",
  },
  {
    name: "Arctic Mesh",
    value:
      "radial-gradient(at 0% 0%, hsla(200,100%,85%,1) 0px, transparent 50%), radial-gradient(at 100% 100%, hsla(210,100%,75%,1) 0px, transparent 50%), radial-gradient(at 50% 50%, hsla(190,100%,90%,1) 0px, transparent 50%), #e0f2fe",
    bg: "#bae6fd",
    category: "mesh",
  },
  {
    name: "Dusk Mesh",
    value:
      "radial-gradient(at 0% 0%, hsla(260,80%,40%,1) 0px, transparent 50%), radial-gradient(at 100% 0%, hsla(330,100%,50%,1) 0px, transparent 50%), radial-gradient(at 50% 100%, hsla(200,100%,30%,1) 0px, transparent 50%), #1e1b4b",
    bg: "#7c3aed",
    category: "mesh",
  },
  {
    name: "Aurora Mesh",
    value:
      "radial-gradient(at 0% 50%, hsla(150,100%,50%,1) 0px, transparent 40%), radial-gradient(at 100% 0%, hsla(190,100%,60%,1) 0px, transparent 40%), radial-gradient(at 50% 100%, hsla(280,100%,70%,1) 0px, transparent 40%), #064e3b",
    bg: "#10b981",
    category: "mesh",
  },
  {
    name: "Crimson Mesh",
    value:
      "radial-gradient(at 0% 0%, hsla(0,100%,60%,1) 0px, transparent 50%), radial-gradient(at 100% 100%, hsla(340,100%,50%,1) 0px, transparent 50%), radial-gradient(at 50% 50%, hsla(15,100%,55%,1) 0px, transparent 50%), #9f1239",
    bg: "#fb7185",
    category: "mesh",
  },
  {
    name: "Teal Mesh",
    value:
      "radial-gradient(at 0% 100%, hsla(174,100%,60%,1) 0px, transparent 50%), radial-gradient(at 100% 0%, hsla(190,100%,50%,1) 0px, transparent 50%), radial-gradient(at 50% 50%, hsla(180,100%,65%,1) 0px, transparent 50%), #0d9488",
    bg: "#2dd4bf",
    category: "mesh",
  },
  {
    name: "Peach Mesh",
    value:
      "radial-gradient(at 0% 0%, hsla(30,100%,85%,1) 0px, transparent 50%), radial-gradient(at 100% 100%, hsla(10,100%,75%,1) 0px, transparent 50%), radial-gradient(at 50% 0%, hsla(45,100%,80%,1) 0px, transparent 50%), #fef3c7",
    bg: "#fdba74",
    category: "mesh",
  },
  {
    name: "Sky Mesh",
    value:
      "radial-gradient(at 30% 0%, hsla(200,100%,75%,1) 0px, transparent 50%), radial-gradient(at 70% 100%, hsla(220,100%,70%,1) 0px, transparent 50%), radial-gradient(at 0% 60%, hsla(190,100%,80%,1) 0px, transparent 50%), #bfdbfe",
    bg: "#93c5fd",
    category: "mesh",
  },
  {
    name: "Midnight Mesh",
    value:
      "radial-gradient(at 20% 20%, hsla(240,80%,20%,1) 0px, transparent 50%), radial-gradient(at 80% 80%, hsla(260,100%,15%,1) 0px, transparent 50%), radial-gradient(at 50% 0%, hsla(220,80%,15%,1) 0px, transparent 50%), #020617",
    bg: "#1e293b",
    category: "mesh",
  },
  {
    name: "Cherry Mesh",
    value:
      "radial-gradient(at 0% 0%, hsla(350,100%,70%,1) 0px, transparent 50%), radial-gradient(at 100% 100%, hsla(320,100%,60%,1) 0px, transparent 50%), radial-gradient(at 50% 50%, hsla(340,100%,75%,1) 0px, transparent 50%), #be185d",
    bg: "#f43f5e",
    category: "mesh",
  },

  // ── Linear Gradients (18) ─────────────────────────────────────────────────
  { name: "Paper Studio", value: "linear-gradient(145deg, #f4f3ef 0%, #dcdad0 100%)", bg: "#eae8e1", category: "gradient" },
  { name: "Obsidian Glow", value: "linear-gradient(145deg, #1b2030 0%, #090b10 100%)", bg: "#14171f", category: "gradient" },
  { name: "Sunrise", value: "linear-gradient(135deg, #f6d365 0%, #fda085 100%)", bg: "#f6d365", category: "gradient" },
  { name: "Blue Sky", value: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)", bg: "#4facfe", category: "gradient" },
  { name: "Candy", value: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)", bg: "#f093fb", category: "gradient" },
  { name: "Space", value: "linear-gradient(135deg, #1a1a2e 0%, #16213e 40%, #0f3460 100%)", bg: "#1a1a2e", category: "gradient" },
  { name: "Violet", value: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)", bg: "#667eea", category: "gradient" },
  { name: "Forest", value: "linear-gradient(135deg, #134e5e 0%, #71b280 100%)", bg: "#134e5e", category: "gradient" },
  { name: "Peach", value: "linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)", bg: "#ffecd2", category: "gradient" },
  { name: "Neon Night", value: "linear-gradient(135deg, #0f0f0f 0%, #1a0533 100%)", bg: "#0f0f0f", category: "gradient" },
  { name: "Nordic", value: "linear-gradient(135deg, #2d6a4f 0%, #40916c 50%, #52b788 100%)", bg: "#2d6a4f", category: "gradient" },
  { name: "Flamingo", value: "linear-gradient(135deg, #f72585 0%, #b5179e 50%, #7209b7 100%)", bg: "#f72585", category: "gradient" },
  { name: "Steel", value: "linear-gradient(135deg, #e2ebf0 0%, #cfd9df 100%)", bg: "#e2ebf0", category: "gradient" },
  { name: "Ember", value: "linear-gradient(135deg, #ff4e50 0%, #f9d423 100%)", bg: "#ff4e50", category: "gradient" },
  { name: "Aqua", value: "linear-gradient(135deg, #13547a 0%, #80d0c7 100%)", bg: "#13547a", category: "gradient" },
  { name: "Cotton Candy", value: "linear-gradient(135deg, #fbc2eb 0%, #a6c1ee 100%)", bg: "#fbc2eb", category: "gradient" },
  { name: "Amber", value: "linear-gradient(135deg, #f7971e 0%, #ffd200 100%)", bg: "#f7971e", category: "gradient" },
  { name: "Deep Sea", value: "linear-gradient(135deg, #2c3e50 0%, #4ca1af 100%)", bg: "#2c3e50", category: "gradient" },

  // ── Solids (10) ──────────────────────────────────────────────────────────
  { name: "Warm Paper", value: "#f4f3ef", bg: "#f4f3ef", category: "solid" },
  { name: "Pure White", value: "#ffffff", bg: "#ffffff", category: "solid" },
  { name: "Studio Gray", value: "#e2e8f0", bg: "#e2e8f0", category: "solid" },
  { name: "Obsidian", value: "#0c0e12", bg: "#0c0e12", category: "solid" },
  { name: "Pure Black", value: "#000000", bg: "#000000", category: "solid" },
  { name: "ClearCut Blue", value: "#1e40ff", bg: "#1e40ff", category: "solid" },
  { name: "Optical Orange", value: "#ff4d00", bg: "#ff4d00", category: "solid" },
  { name: "Emerald", value: "#0f766e", bg: "#0f766e", category: "solid" },
  { name: "Indigo", value: "#4f46e5", bg: "#4f46e5", category: "solid" },
  { name: "Rose", value: "#e11d48", bg: "#e11d48", category: "solid" },
];
