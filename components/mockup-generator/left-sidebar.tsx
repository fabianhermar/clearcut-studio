"use client";

import { useState, useEffect, useRef } from "react";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import {
  FramedSettings,
  FrameStyle,
  BACKGROUNDS,
  MAGIC_PRESETS,
  ShadowType,
  FilterEffect,
  SlideLighting,
  SlideScene,
  SlideVfx,
  WatermarkStyle,
  WatermarkPosition,
} from "./types";
import { HD_MOCKUPS } from "./hd-mockups";
import { generateMagicBackdrops, MagicBackdrop } from "./magic-palette";
import {
  Image as ImageIcon,
  Sparkles,
  Monitor,
  Smartphone,
  Tablet,
  Command,
  Link as LinkIcon,
  Wand2,
  Sun,
  Upload,
  X,
  Layers,
  Shuffle,
  Lightbulb,
  Film,
  Stamp,
} from "lucide-react";
import {
  GradientBuilder,
  loadSavedGradients,
  deleteSavedGradient,
  SavedGradient,
} from "./gradient-builder";

interface LeftSidebarProps {
  settings: FramedSettings;
  onUpdate: (updater: Partial<FramedSettings> | ((prev: FramedSettings) => FramedSettings)) => void;
  onNewImage: () => void;
  onRandomize?: () => void;
  imageSrc?: string;
  lang?: string;
  initialTab?: "mockup" | "hd" | "slide";
}

const SHADOWS: { labelEs: string; labelEn: string; value: ShadowType }[] = [
  { labelEs: "Ninguna", labelEn: "None", value: "none" },
  { labelEs: "Ambient", labelEn: "Ambient", value: "ambient" },
  { labelEs: "Difusa", labelEn: "Spread", value: "spread" },
  { labelEs: "Cercana", labelEn: "Hug", value: "hug" },
  { labelEs: "Inferior", labelEn: "Bottom", value: "bottom" },
];

const FILTERS: { labelEs: string; labelEn: string; value: FilterEffect }[] = [
  { labelEs: "Limpio", labelEn: "Clean", value: "none" },
  { labelEs: "Ruido", labelEn: "Noise", value: "noise" },
  { labelEs: "Grano", labelEn: "Grain", value: "grain" },
  { labelEs: "Viñeta", labelEn: "Vignette", value: "vignette" },
];

const BG_CATEGORIES = ["all", "mesh", "gradient", "solid", "saved", "special"] as const;

export function LeftSidebar({
  settings,
  onUpdate,
  onNewImage,
  onRandomize,
  imageSrc,
  lang = "es",
  initialTab = "mockup",
}: LeftSidebarProps) {
  const isEn = lang === "en";
  const [activeTab, setActiveTab] = useState<"mockup" | "hd" | "slide">(initialTab);
  const [bgCategory, setBgCategory] = useState<(typeof BG_CATEGORIES)[number]>("all");
  const [showGradientBuilder, setShowGradientBuilder] = useState(false);
  const [savedGradients, setSavedGradients] = useState<SavedGradient[]>([]);
  const [magicBackdrops, setMagicBackdrops] = useState<MagicBackdrop[]>([]);
  const bgFileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setSavedGradients(loadSavedGradients());
  }, []);

  // Auto-generate Magic palettes locally from the uploaded screenshot
  useEffect(() => {
    if (!imageSrc) return;
    let cancelled = false;
    generateMagicBackdrops(imageSrc).then((res) => {
      if (!cancelled) setMagicBackdrops(res);
    });
    return () => {
      cancelled = true;
    };
  }, [imageSrc]);

  const refreshSaved = () => setSavedGradients(loadSavedGradients());

  const handleChange = <K extends keyof FramedSettings>(key: K, value: FramedSettings[K]) => {
    onUpdate({ [key]: value });
  };

  const applyPreset = (preset: (typeof MAGIC_PRESETS)[number]) => {
    onUpdate(preset.settings);
  };

  const handleBgImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !file.type.startsWith("image/")) return;
    const url = URL.createObjectURL(file);
    onUpdate({ customBgImage: url });
    e.target.value = "";
  };

  const filteredBgs =
    bgCategory === "all"
      ? BACKGROUNDS
      : bgCategory === "saved"
      ? []
      : BACKGROUNDS.filter((bg) => bg.category === bgCategory);

  const isCssDeviceFrame = [
    "iphone-14",
    "iphone-15-pro",
    "iphone-se",
    "ipad",
    "android",
    "android-tab",
  ].includes(settings.frameStyle);
  const isWindowFrame = settings.frameStyle === "browser" || settings.frameStyle === "macos";
  const supportsTheme = isCssDeviceFrame || isWindowFrame;
  const supportsRadius = !isCssDeviceFrame && settings.frameStyle !== "hd";

  const frameGroups: {
    label: string;
    icon: React.ReactNode;
    frames: { name: string; value: FrameStyle }[];
  }[] = [
    {
      label: isEn ? "Frames" : "Marcos",
      icon: <Layers size={12} />,
      frames: [
        { name: isEn ? "None" : "Ninguno", value: "none" },
        { name: "Liquid Glass", value: "liquid-glass" },
        { name: isEn ? "Glass Light" : "Glass Claro", value: "glass-light" },
        { name: isEn ? "Glass Dark" : "Glass Oscuro", value: "glass-dark" },
        { name: isEn ? "Inset Light" : "Inset Claro", value: "inset-light" },
        { name: isEn ? "Inset Dark" : "Inset Oscuro", value: "inset-dark" },
        { name: "Stack", value: "stack" },
        { name: isEn ? "Border" : "Borde", value: "border" },
        { name: "Outline", value: "outline" },
      ],
    },
    {
      label: isEn ? "Window" : "Ventana",
      icon: <Command size={12} />,
      frames: [
        { name: "macOS", value: "macos" },
        { name: isEn ? "Browser" : "Navegador", value: "browser" },
        { name: "Photo HD", value: "hd" },
      ],
    },
    {
      label: isEn ? "Mobile" : "Móvil",
      icon: <Smartphone size={12} />,
      frames: [
        { name: "iPhone 15 Pro", value: "iphone-15-pro" },
        { name: "iPhone 14", value: "iphone-14" },
        { name: "iPhone SE", value: "iphone-se" },
        { name: "Android", value: "android" },
      ],
    },
    {
      label: "Tablet",
      icon: <Tablet size={12} />,
      frames: [
        { name: "iPad Pro", value: "ipad" },
        { name: "Android Tab", value: "android-tab" },
      ],
    },
  ];

  const catLabels: Record<string, string> = {
    phone: isEn ? "Phones" : "Teléfonos",
    tablet: "Tablets",
    laptop: "Laptops",
    desktop: isEn ? "Displays & iMac" : "Monitores e iMac",
  };

  const bgCatLabels: Record<string, string> = {
    all: isEn ? "All" : "Todos",
    mesh: "Mesh",
    gradient: isEn ? "Gradients" : "Degradados",
    solid: isEn ? "Solid" : "Sólidos",
    saved: isEn ? "Saved" : "Guardados",
    special: isEn ? "Alpha" : "Alpha",
  };

  return (
    <div className="w-full h-full flex flex-col font-accent bg-card text-foreground overflow-hidden relative">
      {/* ── Top Segmented Tabs ── */}
      <div className="grid grid-cols-3 border-b border-border shrink-0 bg-[#faf9f5]">
        {(
          [
            { id: "mockup", label: isEn ? "Style" : "Estilo" },
            { id: "slide", label: "Slide" },
            { id: "hd", label: isEn ? "Devices" : "Equipos" },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={`py-2.5 text-[10px] font-mono font-bold tracking-wider uppercase transition-all cursor-pointer border-b-2 ${
              activeTab === tab.id
                ? "text-foreground border-primary bg-card"
                : "text-muted-foreground border-transparent hover:text-foreground"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* ── Scrollable Panel Body ── */}
      <div className="flex-1 overflow-y-auto overflow-x-hidden p-4 space-y-5 custom-scrollbar">
        {/* ════════════════════ TAB 1: STYLE / MOCKUP ════════════════════ */}
        {activeTab === "mockup" && (
          <>
            {/* Quick Actions: Change Media + Randomize */}
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={onNewImage}
                className="h-11 px-3 border border-dashed border-border rounded-xl flex items-center justify-center gap-1.5 text-[11px] font-semibold text-muted-foreground hover:bg-primary/5 hover:border-primary/50 hover:text-primary transition-all cursor-pointer"
              >
                <ImageIcon size={14} />
                <span>{isEn ? "Replace" : "Cambiar"}</span>
              </button>
              {onRandomize && (
                <button
                  type="button"
                  onClick={onRandomize}
                  className="h-11 px-3 border border-border bg-[#faf9f5] hover:bg-muted rounded-xl flex items-center justify-center gap-1.5 text-[11px] font-semibold text-foreground transition-all cursor-pointer"
                >
                  <Shuffle size={13} className="text-primary" />
                  <span>{isEn ? "Surprise me" : "Aleatorio"}</span>
                </button>
              )}
            </div>

            {/* Visual Mini-Canvas Studio Presets */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <Sparkles size={12} className="text-primary" />
                  <Label className="text-[10px] font-mono uppercase font-bold tracking-widest text-muted-foreground">
                    {isEn ? "Studio Presets" : "Presets de Estudio"}
                  </Label>
                </div>
                <span className="text-[9px] font-mono text-muted-foreground/70">
                  {MAGIC_PRESETS.length}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {MAGIC_PRESETS.map((preset) => (
                  <button
                    key={preset.name}
                    type="button"
                    onClick={() => applyPreset(preset)}
                    title={preset.name}
                    className="group flex flex-col gap-1 text-left cursor-pointer"
                  >
                    <div
                      className="w-full aspect-[16/10] rounded-xl border border-black/10 group-hover:border-primary group-hover:ring-2 group-hover:ring-primary/20 transition-all shadow-xs overflow-hidden relative flex items-center justify-center p-2"
                      style={{ background: preset.swatch }}
                    >
                      {/* Miniature mockup silhouette reflecting the preset's actual style */}
                      {preset.previewStyle === "phone" && (
                        <div className="w-5 h-9 rounded-[4px] bg-[#0c0e12] border border-white/25 shadow-md flex flex-col items-center pt-1">
                          <div className="w-2 h-0.5 rounded-full bg-white/40 mb-0.5" />
                          <div className="w-3.5 flex-1 mb-0.5 rounded-[2px] bg-white/85" />
                        </div>
                      )}
                      {preset.previewStyle === "laptop" && (
                        <div className="flex flex-col items-center">
                          <div className="w-12 h-7 rounded-t-[3px] bg-[#0c0e12] border border-white/25 p-0.5 shadow-md">
                            <div className="w-full h-full rounded-[1px] bg-white/85" />
                          </div>
                          <div className="w-14 h-1 rounded-b-sm bg-slate-300/90" />
                        </div>
                      )}
                      {preset.previewStyle === "window-light" && (
                        <div className="w-14 h-8 rounded-[4px] bg-white/95 border border-black/10 shadow-md overflow-hidden flex flex-col">
                          <div className="h-2 bg-slate-100 border-b border-black/5 px-1 flex items-center gap-0.5">
                            <span className="w-1 h-1 rounded-full bg-[#ff5f57]" />
                            <span className="w-1 h-1 rounded-full bg-[#febc2e]" />
                            <span className="w-1 h-1 rounded-full bg-[#28c840]" />
                          </div>
                          <div className="flex-1 bg-slate-50" />
                        </div>
                      )}
                      {preset.previewStyle === "window-dark" && (
                        <div className="w-14 h-8 rounded-[4px] bg-[#14171f] border border-white/20 shadow-md overflow-hidden flex flex-col">
                          <div className="h-2 bg-[#1f2430] border-b border-white/10 px-1 flex items-center gap-0.5">
                            <span className="w-1 h-1 rounded-full bg-[#ff5f57]" />
                            <span className="w-1 h-1 rounded-full bg-[#febc2e]" />
                            <span className="w-1 h-1 rounded-full bg-[#28c840]" />
                          </div>
                          <div className="flex-1 bg-white/10" />
                        </div>
                      )}
                      {preset.previewStyle === "glass-tilt" && (
                        <div
                          className="w-13 h-8 rounded-[5px] bg-white/35 border border-white/70 p-0.5 shadow-md"
                          style={{ transform: "perspective(120px) rotateY(-16deg) rotateX(8deg)" }}
                        >
                          <div className="w-full h-full rounded-[3px] bg-white/90" />
                        </div>
                      )}
                      {preset.previewStyle === "stack" && (
                        <div className="relative w-13 h-7 mt-1">
                          <div className="absolute inset-0 -translate-y-1.5 scale-90 rounded-[3px] bg-white/45 border border-white/50" />
                          <div className="absolute inset-0 -translate-y-0.5 scale-95 rounded-[3px] bg-white/70 border border-white/60" />
                          <div className="relative w-full h-full rounded-[3px] bg-white shadow-sm" />
                        </div>
                      )}
                    </div>
                    <span className="text-[10px] font-semibold text-muted-foreground group-hover:text-foreground leading-none px-0.5 truncate">
                      {preset.name}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Frame Style — Visual Wireframe Cards */}
            <div className="space-y-3">
              <Label className="text-[10px] font-mono uppercase font-bold tracking-widest text-muted-foreground">
                {isEn ? "Frame Style" : "Marco"}
              </Label>
              <div className="space-y-2.5">
                {frameGroups.map((group) => (
                  <div key={group.label}>
                    <div className="flex items-center gap-1.5 mb-1.5 text-muted-foreground/80">
                      {group.icon}
                      <span className="text-[9px] font-mono font-bold uppercase tracking-wider">
                        {group.label}
                      </span>
                    </div>
                    <div className="grid grid-cols-3 gap-1.5">
                      {group.frames.map((frame) => {
                        const active = settings.frameStyle === frame.value;
                        return (
                          <button
                            key={frame.value}
                            type="button"
                            onClick={() => {
                              if (frame.value === "hd") {
                                onUpdate({
                                  frameStyle: "hd",
                                  hdMockupId: settings.hdMockupId || HD_MOCKUPS[0].id,
                                });
                                setActiveTab("hd");
                              } else {
                                handleChange("frameStyle", frame.value);
                              }
                            }}
                            className={`flex flex-col items-center gap-1 py-2 px-1.5 rounded-xl text-[9px] font-semibold transition-all border cursor-pointer ${
                              active
                                ? "bg-[#0c0e12] text-white border-[#0c0e12] shadow-xs"
                                : "bg-muted/60 border-border/60 text-muted-foreground hover:border-foreground/30 hover:text-foreground"
                            }`}
                          >
                            {/* Crisp miniature wireframe glyph */}
                            <div className="h-5 w-8 flex items-center justify-center">
                              {frame.value === "none" && (
                                <div className={`w-7 h-4 rounded-[3px] ${active ? "bg-white/85" : "bg-foreground/20"}`} />
                              )}
                              {frame.value === "glass-light" && (
                                <div className={`w-7 h-4.5 rounded-[4px] p-0.5 border ${active ? "bg-white/25 border-white/60" : "bg-white/70 border-foreground/25"}`}>
                                  <div className={`w-full h-full rounded-[2px] ${active ? "bg-white/80" : "bg-foreground/20"}`} />
                                </div>
                              )}
                              {frame.value === "glass-dark" && (
                                <div className="w-7 h-4.5 rounded-[4px] p-0.5 bg-[#0c0e12] border border-white/30">
                                  <div className="w-full h-full rounded-[2px] bg-white/25" />
                                </div>
                              )}
                              {frame.value === "liquid-glass" && (
                                <div className="w-7 h-4.5 rounded-[5px] p-0.5 bg-gradient-to-br from-white/75 via-sky-200/40 to-white/40 border border-white/90 shadow-xs">
                                  <div className="w-full h-full rounded-[2px] bg-primary/35" />
                                </div>
                              )}
                              {frame.value === "inset-light" && (
                                <div className="w-7 h-4.5 rounded-[4px] p-0.5 bg-white border border-black/15">
                                  <div className="w-full h-full rounded-[2px] bg-slate-200 shadow-inner" />
                                </div>
                              )}
                              {frame.value === "inset-dark" && (
                                <div className="w-7 h-4.5 rounded-[4px] p-0.5 bg-[#12151e] border border-white/20">
                                  <div className="w-full h-full rounded-[2px] bg-black/75 border border-white/10" />
                                </div>
                              )}
                              {frame.value === "stack" && (
                                <div className="relative w-7 h-3.5 mt-1">
                                  <div className={`absolute inset-0 -translate-y-1 scale-90 rounded-[2px] ${active ? "bg-white/35" : "bg-foreground/15"}`} />
                                  <div className={`relative w-full h-full rounded-[2px] ${active ? "bg-white/90" : "bg-foreground/30"}`} />
                                </div>
                              )}
                              {frame.value === "border" && (
                                <div className={`w-7 h-4.5 rounded-[3px] border-2 ${active ? "border-white bg-white/25" : "border-foreground/45 bg-foreground/10"}`} />
                              )}
                              {frame.value === "outline" && (
                                <div className={`w-7 h-4.5 rounded-[3px] border ${active ? "border-white/75" : "border-foreground/35"}`} />
                              )}
                              {frame.value === "macos" && (
                                <div className={`w-8 h-5 rounded-[3px] border overflow-hidden flex flex-col ${active ? "border-white/40 bg-white/10" : "border-foreground/25 bg-card"}`}>
                                  <div className="h-1.5 px-0.5 flex items-center gap-0.5 border-b border-current/15">
                                    <span className="w-0.5 h-0.5 rounded-full bg-[#ff5f57]" />
                                    <span className="w-0.5 h-0.5 rounded-full bg-[#febc2e]" />
                                    <span className="w-0.5 h-0.5 rounded-full bg-[#28c840]" />
                                  </div>
                                </div>
                              )}
                              {frame.value === "browser" && (
                                <div className={`w-8 h-5 rounded-[3px] border overflow-hidden flex flex-col ${active ? "border-white/40 bg-white/10" : "border-foreground/25 bg-card"}`}>
                                  <div className="h-2 px-0.5 flex items-center gap-0.5 border-b border-current/15">
                                    <span className="w-2.5 h-1 rounded-xs bg-current/30" />
                                    <span className="flex-1 h-1 rounded-xs bg-current/15" />
                                  </div>
                                </div>
                              )}
                              {frame.value === "hd" && (
                                <Monitor size={14} className={active ? "text-primary" : "text-primary"} />
                              )}
                              {(frame.value === "iphone-15-pro" || frame.value === "iphone-14" || frame.value === "iphone-se" || frame.value === "android") && (
                                <div className={`w-3.5 h-5 rounded-[3px] border flex flex-col items-center pt-0.5 ${active ? "border-white/80" : "border-foreground/45"}`}>
                                  <span className="w-1.5 h-0.5 rounded-full bg-current opacity-60" />
                                </div>
                              )}
                              {(frame.value === "ipad" || frame.value === "android-tab") && (
                                <div className={`w-6 h-4.5 rounded-[3px] border ${active ? "border-white/80" : "border-foreground/45"}`} />
                              )}
                            </div>
                            <span className="truncate w-full text-center leading-tight">
                              {frame.name}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Theme (Dark / Light for Devices, macOS & Browser) */}
            {supportsTheme && (
              <div className="space-y-2">
                <Label className="text-[10px] font-mono uppercase font-bold tracking-widest text-muted-foreground">
                  {isEn ? "Appearance" : "Acabado"}
                </Label>
                <div className="grid grid-cols-2 gap-1.5">
                  {(
                    [
                      { id: "black", label: isEn ? "Dark" : "Oscuro", dot: "#1a1a1e" },
                      { id: "white", label: isEn ? "Light" : "Claro", dot: "#f5f5f7" },
                    ] as const
                  ).map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => handleChange("deviceColor", c.id)}
                      className={`flex items-center gap-2 py-2 px-3 rounded-xl text-[11px] font-semibold border transition-all cursor-pointer ${
                        settings.deviceColor === c.id
                          ? "border-primary bg-primary/8 text-foreground"
                          : "border-border text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      <span
                        className="w-3.5 h-3.5 rounded-full border border-black/20 shrink-0"
                        style={{ background: c.dot }}
                      />
                      <span>{c.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Window URL */}
            {isWindowFrame && (
              <div className="space-y-2">
                <div className="flex items-center gap-1.5">
                  <LinkIcon size={12} className="text-muted-foreground" />
                  <Label className="text-[10px] font-mono uppercase font-bold tracking-widest text-muted-foreground">
                    {isEn ? "Window Title / URL" : "Título / URL"}
                  </Label>
                </div>
                <div className="flex items-center gap-1.5 bg-muted rounded-xl px-3 py-2 border border-border/80">
                  <span className="text-[10px] text-muted-foreground shrink-0 font-mono">
                    https://
                  </span>
                  <input
                    type="text"
                    value={(settings.browserUrl || "").replace(/^https?:\/\//, "")}
                    onChange={(e) =>
                      handleChange(
                        "browserUrl",
                        "https://" + e.target.value.replace(/^https?:\/\//, "")
                      )
                    }
                    placeholder="clearcut.studio"
                    className="flex-1 bg-transparent text-[11px] font-mono text-foreground placeholder:text-muted-foreground/60 focus:outline-none min-w-0"
                  />
                </div>
              </div>
            )}

            {/* Image Fit (Cover vs Contain) */}
            <div className="space-y-2">
              <Label className="text-[10px] font-mono uppercase font-bold tracking-widest text-muted-foreground">
                {isEn ? "Image Fit" : "Ajuste de imagen"}
              </Label>
              <div className="grid grid-cols-2 gap-1 bg-muted p-1 rounded-xl">
                {(
                  [
                    { id: "cover", label: isEn ? "Fill (Cover)" : "Rellenar" },
                    { id: "contain", label: isEn ? "Fit (Full)" : "Ajustar todo" },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => handleChange("imageFit", opt.id)}
                    className={`py-1.5 rounded-lg text-[10px] font-semibold transition-all cursor-pointer ${
                      settings.imageFit === opt.id
                        ? "bg-card text-foreground shadow-xs"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
              {settings.imageFit === "contain" && (
                <div className="flex items-center gap-2 bg-muted px-3 py-1.5 rounded-xl">
                  <span className="text-[10px] font-semibold text-muted-foreground flex-1">
                    {isEn ? "Screen fill" : "Fondo pantalla"}
                  </span>
                  <input
                    type="color"
                    value={settings.screenBg}
                    onChange={(e) => handleChange("screenBg", e.target.value)}
                    className="w-6 h-6 rounded-md cursor-pointer border border-border"
                  />
                  <span className="text-[10px] font-mono text-muted-foreground">
                    {settings.screenBg}
                  </span>
                </div>
              )}
            </div>

            {/* Border Radius */}
            {supportsRadius && (
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label className="text-[10px] font-mono uppercase font-bold tracking-widest text-muted-foreground">
                    {isEn ? "Corner Radius" : "Esquinas"}
                  </Label>
                  <span className="text-[10px] font-mono text-muted-foreground">
                    {settings.rounded}px
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-1 bg-muted p-1 rounded-xl">
                  {[
                    { label: isEn ? "Sharp" : "Recto", val: 0 },
                    { label: isEn ? "Curved" : "Curvo", val: 16 },
                    { label: isEn ? "Round" : "Redondo", val: 30 },
                  ].map((b) => (
                    <button
                      key={b.val}
                      type="button"
                      onClick={() => handleChange("rounded", b.val)}
                      className={`py-1 rounded-lg text-[10px] font-semibold transition-all cursor-pointer ${
                        settings.rounded === b.val
                          ? "bg-card text-foreground shadow-xs"
                          : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {b.label}
                    </button>
                  ))}
                </div>
                <Slider
                  value={[settings.rounded]}
                  min={0}
                  max={48}
                  step={2}
                  onValueChange={([v]) => handleChange("rounded", v)}
                />
              </div>
            )}

            {/* Studio Shadow */}
            <div className="space-y-2.5">
              <Label className="text-[10px] font-mono uppercase font-bold tracking-widest text-muted-foreground">
                {isEn ? "Shadow" : "Sombra"}
              </Label>
              <div className="grid grid-cols-5 gap-1">
                {SHADOWS.map((s) => (
                  <button
                    key={s.value}
                    type="button"
                    onClick={() => handleChange("shadowType", s.value)}
                    className={`py-1.5 rounded-lg text-[9px] font-semibold transition-all border cursor-pointer truncate px-0.5 ${
                      settings.shadowType === s.value
                        ? "bg-[#0c0e12] text-white border-[#0c0e12]"
                        : "bg-muted/70 border-transparent text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {isEn ? s.labelEn : s.labelEs}
                  </button>
                ))}
              </div>
              {settings.shadowType !== "none" && (
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 bg-muted px-3 py-2 rounded-xl">
                    <span className="text-[10px] font-semibold text-muted-foreground w-14">
                      {isEn ? "Intensity" : "Fuerza"}
                    </span>
                    <Slider
                      value={[settings.shadow]}
                      min={0}
                      max={100}
                      step={5}
                      className="flex-1"
                      onValueChange={([v]) => handleChange("shadow", v)}
                    />
                    <span className="text-[10px] font-mono font-semibold text-foreground w-8 text-right">
                      {settings.shadow}%
                    </span>
                  </div>
                  <div className="flex items-center gap-2 bg-muted px-3 py-1.5 rounded-xl">
                    <span className="text-[10px] font-semibold text-muted-foreground flex-1">
                      {isEn ? "Shadow color" : "Color sombra"}
                    </span>
                    <input
                      type="color"
                      value={settings.shadowColor || "#000000"}
                      onChange={(e) => handleChange("shadowColor", e.target.value)}
                      className="w-6 h-6 rounded-md cursor-pointer border border-border"
                    />
                    <span className="text-[10px] font-mono text-muted-foreground">
                      {settings.shadowColor}
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* Studio Glare & Screen Filter */}
            <div className="space-y-2.5">
              <Label className="text-[10px] font-mono uppercase font-bold tracking-widest text-muted-foreground">
                {isEn ? "Lighting & Finish" : "Iluminación y acabado"}
              </Label>
              <button
                type="button"
                onClick={() => handleChange("glare", !settings.glare)}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl border text-[11px] font-semibold transition-all cursor-pointer ${
                  settings.glare
                    ? "bg-primary/8 border-primary text-foreground"
                    : "bg-muted/70 border-transparent text-muted-foreground hover:text-foreground"
                }`}
              >
                <span className="inline-flex items-center gap-2">
                  <Sun size={13} className={settings.glare ? "text-primary" : ""} />
                  <span>{isEn ? "Glass reflection glare" : "Reflejo de cristal"}</span>
                </span>
                <span className="font-mono text-[10px] uppercase">
                  {settings.glare ? "ON" : "OFF"}
                </span>
              </button>

              <div className="grid grid-cols-4 gap-1">
                {FILTERS.map((f) => (
                  <button
                    key={f.value}
                    type="button"
                    onClick={() => handleChange("filterEffect", f.value)}
                    className={`py-1.5 rounded-lg text-[10px] font-semibold border transition-all cursor-pointer ${
                      settings.filterEffect === f.value
                        ? "bg-[#0c0e12] text-white border-[#0c0e12]"
                        : "bg-muted/70 border-transparent text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {isEn ? f.labelEn : f.labelEs}
                  </button>
                ))}
              </div>
            </div>
          </>
        )}

        {/* ════════════════════ TAB 2: CALIBRATED HD DEVICES ════════════════════ */}
        {activeTab === "hd" && (
          <div className="space-y-4">
            <div className="rounded-xl bg-[#faf9f5] border border-border p-3 text-[11px] text-muted-foreground leading-relaxed">
              {isEn
                ? "20 pixel-calibrated photorealistic devices. Supports 3D tilt, ambient shadows, and up to 3× export."
                : "20 dispositivos fotorrealistas calibrados al píxel. Compatibles con inclinación 3D, sombras y exportación 3×."}
            </div>

            {(["phone", "tablet", "laptop", "desktop"] as const).map((cat) => {
              const mockupsInCat = HD_MOCKUPS.filter((m) => m.category === cat);
              if (mockupsInCat.length === 0) return null;
              return (
                <div key={cat} className="space-y-2">
                  <p className="text-[10px] font-mono font-bold uppercase tracking-widest text-muted-foreground flex items-center justify-between">
                    <span>{catLabels[cat]}</span>
                    <span className="text-[9px] opacity-70">{mockupsInCat.length}</span>
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    {mockupsInCat.map((mockup) => {
                      const active =
                        settings.frameStyle === "hd" && settings.hdMockupId === mockup.id;
                      return (
                        <button
                          key={mockup.id}
                          type="button"
                          onClick={() =>
                            onUpdate({
                              frameStyle: "hd",
                              hdMockupId: mockup.id,
                            })
                          }
                          className={`group flex flex-col items-center justify-center p-2.5 rounded-xl border transition-all cursor-pointer ${
                            active
                              ? "bg-primary/8 border-primary text-foreground ring-1 ring-primary/25"
                              : "bg-[#faf9f5] border-border/80 text-muted-foreground hover:border-foreground/30 hover:text-foreground"
                          }`}
                        >
                          <div className="w-full aspect-[4/3] mb-1.5 flex items-center justify-center p-1">
                            <img
                              src={mockup.image}
                              alt={mockup.name}
                              loading="lazy"
                              className="max-w-full max-h-full object-contain drop-shadow-sm group-hover:scale-105 transition-transform"
                            />
                          </div>
                          <span className="text-[10px] font-semibold text-center leading-tight line-clamp-2">
                            {mockup.name}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* ════════════════════ TAB 3: SLIDE 2.0 (LIGHTING, SCENE, VFX, WATERMARK & MAGIC BACKDROP) ════════════════════ */}
        {activeTab === "slide" && (
          <div className="space-y-5">
            {/* 1. Magic Auto-Backdrop from Screenshot */}
            {magicBackdrops.length > 0 && (
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <Sparkles size={12} className="text-primary" />
                    <Label className="text-[10px] font-mono uppercase font-bold tracking-widest text-muted-foreground">
                      {isEn ? "Magic Backdrop" : "Fondo Magic"}
                    </Label>
                  </div>
                  <span className="text-[9px] font-mono text-primary font-semibold">
                    {isEn ? "AUTO PALETTE" : "AUTO PALETA"}
                  </span>
                </div>
                <div className="grid grid-cols-4 gap-1.5">
                  {magicBackdrops.map((m) => {
                    const active = settings.background === m.value && !settings.customBgImage;
                    return (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() =>
                          onUpdate({ background: m.value, customBgImage: undefined })
                        }
                        className="group flex flex-col items-center gap-1 cursor-pointer"
                      >
                        <div
                          className={`w-full h-9 rounded-xl border-2 transition-all ${
                            active
                              ? "border-primary scale-105 ring-2 ring-primary/25"
                              : "border-black/10 group-hover:border-foreground/40"
                          }`}
                          style={{ background: m.preview }}
                        />
                        <span className="text-[8px] font-semibold text-muted-foreground group-hover:text-foreground truncate w-full text-center">
                          {isEn ? m.nameEn : m.nameEs}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* 2. Portrait Studio Lighting */}
            <div className="space-y-2">
              <div className="flex items-center gap-1.5">
                <Lightbulb size={12} className="text-muted-foreground" />
                <Label className="text-[10px] font-mono uppercase font-bold tracking-widest text-muted-foreground">
                  {isEn ? "Portrait Lighting" : "Iluminación"}
                </Label>
              </div>
              <div className="grid grid-cols-5 gap-1">
                {(
                  [
                    { id: "none", es: "Off", en: "Off" },
                    { id: "spotlight", es: "Foco", en: "Spot" },
                    { id: "stage", es: "Stage", en: "Stage" },
                    { id: "prism", es: "Prism", en: "Prism" },
                    { id: "cinema", es: "Cine", en: "Cinema" },
                  ] as { id: SlideLighting; es: string; en: string }[]
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleChange("slideLighting", item.id)}
                    className={`py-1.5 rounded-lg text-[9px] font-semibold border transition-all cursor-pointer truncate px-0.5 ${
                      settings.slideLighting === item.id
                        ? "bg-[#0c0e12] text-white border-[#0c0e12]"
                        : "bg-muted/70 border-transparent text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {isEn ? item.en : item.es}
                  </button>
                ))}
              </div>
              {settings.slideLighting !== "none" && (
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 bg-muted px-3 py-1.5 rounded-xl">
                    <span className="text-[10px] font-semibold text-muted-foreground w-14">
                      {isEn ? "Intensity" : "Intensidad"}
                    </span>
                    <Slider
                      value={[settings.lightingIntensity]}
                      min={10}
                      max={100}
                      step={5}
                      className="flex-1"
                      onValueChange={([v]) => handleChange("lightingIntensity", v)}
                    />
                    <span className="text-[10px] font-mono w-8 text-right">
                      {settings.lightingIntensity}%
                    </span>
                  </div>
                  {(settings.slideLighting === "spotlight" || settings.slideLighting === "prism") && (
                    <div className="flex items-center gap-2 bg-muted px-3 py-1.5 rounded-xl">
                      <span className="text-[10px] font-semibold text-muted-foreground w-14">
                        {isEn ? "Angle" : "Ángulo"}
                      </span>
                      <Slider
                        value={[settings.lightingAngle]}
                        min={-180}
                        max={180}
                        step={5}
                        className="flex-1"
                        onValueChange={([v]) => handleChange("lightingAngle", v)}
                      />
                      <span className="text-[10px] font-mono w-8 text-right">
                        {settings.lightingAngle}°
                      </span>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* 3. Scene Depth (Projected Shadows & Shapes) */}
            <div className="space-y-2">
              <div className="flex items-center gap-1.5">
                <Sun size={12} className="text-muted-foreground" />
                <Label className="text-[10px] font-mono uppercase font-bold tracking-widest text-muted-foreground">
                  {isEn ? "Scene" : "Escena"}
                </Label>
              </div>
              <div className="grid grid-cols-4 gap-1">
                {(
                  [
                    { id: "none", es: "Ninguna", en: "None" },
                    { id: "window-shadow", es: "Ventana", en: "Window" },
                    { id: "blinds", es: "Persiana", en: "Blinds" },
                    { id: "shapes", es: "Formas", en: "Shapes" },
                  ] as { id: SlideScene; es: string; en: string }[]
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleChange("slideScene", item.id)}
                    className={`py-1.5 rounded-lg text-[9px] font-semibold border transition-all cursor-pointer truncate px-0.5 ${
                      settings.slideScene === item.id
                        ? "bg-[#0c0e12] text-white border-[#0c0e12]"
                        : "bg-muted/70 border-transparent text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {isEn ? item.en : item.es}
                  </button>
                ))}
              </div>
              {settings.slideScene !== "none" && (
                <div className="flex items-center gap-2 bg-muted px-3 py-1.5 rounded-xl">
                  <span className="text-[10px] font-semibold text-muted-foreground w-14">
                    {isEn ? "Opacity" : "Opacidad"}
                  </span>
                  <Slider
                    value={[settings.sceneOpacity]}
                    min={10}
                    max={100}
                    step={5}
                    className="flex-1"
                    onValueChange={([v]) => handleChange("sceneOpacity", v)}
                  />
                  <span className="text-[10px] font-mono w-8 text-right">
                    {settings.sceneOpacity}%
                  </span>
                </div>
              )}
            </div>

            {/* 4. VFX Atmosphere */}
            <div className="space-y-2">
              <div className="flex items-center gap-1.5">
                <Film size={12} className="text-muted-foreground" />
                <Label className="text-[10px] font-mono uppercase font-bold tracking-widest text-muted-foreground">
                  VFX
                </Label>
              </div>
              <div className="grid grid-cols-4 gap-1">
                {(
                  [
                    { id: "none", es: "Off", en: "Off" },
                    { id: "light-leak", es: "Light Leak", en: "Light Leak" },
                    { id: "crt", es: "CRT", en: "CRT" },
                    { id: "particles", es: "Partículas", en: "Particles" },
                  ] as { id: SlideVfx; es: string; en: string }[]
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleChange("slideVfx", item.id)}
                    className={`py-1.5 rounded-lg text-[9px] font-semibold border transition-all cursor-pointer truncate px-0.5 ${
                      settings.slideVfx === item.id
                        ? "bg-[#0c0e12] text-white border-[#0c0e12]"
                        : "bg-muted/70 border-transparent text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {isEn ? item.en : item.es}
                  </button>
                ))}
              </div>
              {settings.slideVfx !== "none" && (
                <div className="flex items-center gap-2 bg-muted px-3 py-1.5 rounded-xl">
                  <span className="text-[10px] font-semibold text-muted-foreground w-14">
                    {isEn ? "Intensity" : "Intensidad"}
                  </span>
                  <Slider
                    value={[settings.vfxIntensity]}
                    min={10}
                    max={100}
                    step={5}
                    className="flex-1"
                    onValueChange={([v]) => handleChange("vfxIntensity", v)}
                  />
                  <span className="text-[10px] font-mono w-8 text-right">
                    {settings.vfxIntensity}%
                  </span>
                </div>
              )}
            </div>

            {/* 5. Custom Watermark / Signature Badge */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <Stamp size={12} className="text-muted-foreground" />
                  <Label className="text-[10px] font-mono uppercase font-bold tracking-widest text-muted-foreground">
                    {isEn ? "Watermark / Badge" : "Firma / Watermark"}
                  </Label>
                </div>
                <button
                  type="button"
                  onClick={() => handleChange("watermarkEnabled", !settings.watermarkEnabled)}
                  className={`px-2 py-0.5 rounded-full font-mono text-[9px] font-bold uppercase cursor-pointer transition-colors ${
                    settings.watermarkEnabled
                      ? "bg-primary text-white"
                      : "bg-muted text-muted-foreground"
                  }`}
                >
                  {settings.watermarkEnabled ? "ON" : "OFF"}
                </button>
              </div>
              {settings.watermarkEnabled && (
                <div className="space-y-2 p-2.5 rounded-xl bg-[#faf9f5] border border-border">
                  <input
                    type="text"
                    value={settings.watermarkText}
                    onChange={(e) => handleChange("watermarkText", e.target.value)}
                    placeholder="@tuusuario · tudominio.com"
                    className="w-full px-2.5 py-1.5 rounded-lg bg-card border border-border text-[11px] font-mono text-foreground focus:outline-none focus:border-primary"
                  />
                  <div className="grid grid-cols-3 gap-1">
                    {(["minimal", "glass", "badge"] as WatermarkStyle[]).map((st) => (
                      <button
                        key={st}
                        type="button"
                        onClick={() => handleChange("watermarkStyle", st)}
                        className={`py-1 rounded-md text-[9px] font-semibold capitalize cursor-pointer ${
                          settings.watermarkStyle === st
                            ? "bg-[#0c0e12] text-white"
                            : "bg-muted text-muted-foreground"
                        }`}
                      >
                        {st}
                      </button>
                    ))}
                  </div>
                  <div className="grid grid-cols-4 gap-1">
                    {(
                      [
                        { id: "top-left", label: "↖" },
                        { id: "top-right", label: "↗" },
                        { id: "bottom-left", label: "↙" },
                        { id: "bottom-right", label: "↘" },
                      ] as { id: WatermarkPosition; label: string }[]
                    ).map((pos) => (
                      <button
                        key={pos.id}
                        type="button"
                        onClick={() => handleChange("watermarkPosition", pos.id)}
                        className={`py-1 rounded-md text-xs font-mono cursor-pointer ${
                          settings.watermarkPosition === pos.id
                            ? "bg-[#0c0e12] text-white"
                            : "bg-muted text-muted-foreground"
                        }`}
                      >
                        {pos.label}
                      </button>
                    ))}
                  </div>
                  <div className="grid grid-cols-2 gap-1">
                    {(["light", "dark"] as const).map((th) => (
                      <button
                        key={th}
                        type="button"
                        onClick={() => handleChange("watermarkTheme", th)}
                        className={`py-1 rounded-md text-[9px] font-semibold cursor-pointer ${
                          settings.watermarkTheme === th
                            ? "bg-[#0c0e12] text-white"
                            : "bg-muted text-muted-foreground"
                        }`}
                      >
                        {th === "light" ? (isEn ? "Light" : "Claro") : isEn ? "Dark" : "Oscuro"}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="w-full h-px bg-border" />

            {/* Custom Background Image Upload */}
            <div className="space-y-2">
              <Label className="text-[10px] font-mono uppercase font-bold tracking-widest text-muted-foreground">
                {isEn ? "Custom Wallpaper" : "Imagen de fondo"}
              </Label>
              <input
                ref={bgFileInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleBgImageUpload}
              />
              {settings.customBgImage ? (
                <div className="space-y-2">
                  <div className="relative h-20 rounded-xl overflow-hidden border border-border">
                    <img
                      src={settings.customBgImage}
                      alt="Custom background"
                      className="w-full h-full object-cover"
                    />
                    <button
                      type="button"
                      onClick={() => handleChange("customBgImage", undefined)}
                      className="absolute top-1.5 right-1.5 p-1 rounded-full bg-black/70 text-white hover:bg-destructive transition-colors cursor-pointer"
                      title={isEn ? "Remove image" : "Quitar imagen"}
                    >
                      <X size={12} />
                    </button>
                  </div>
                  <div className="flex items-center gap-2 bg-muted px-3 py-2 rounded-xl">
                    <span className="text-[10px] font-semibold text-muted-foreground w-14">
                      {isEn ? "Blur" : "Desenfoque"}
                    </span>
                    <Slider
                      value={[settings.bgBlur]}
                      min={0}
                      max={24}
                      step={1}
                      className="flex-1"
                      onValueChange={([v]) => handleChange("bgBlur", v)}
                    />
                    <span className="text-[10px] font-mono w-8 text-right">
                      {settings.bgBlur}px
                    </span>
                  </div>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => bgFileInputRef.current?.click()}
                  className="w-full py-2.5 px-3 border border-dashed border-border rounded-xl flex items-center justify-center gap-2 text-[11px] font-semibold text-muted-foreground hover:border-primary/50 hover:text-primary hover:bg-primary/5 transition-all cursor-pointer"
                >
                  <Upload size={13} />
                  <span>{isEn ? "Upload wallpaper image" : "Subir foto como fondo"}</span>
                </button>
              )}
            </div>

            {/* Backdrop Grain / Noise */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <Label className="text-[10px] font-mono uppercase font-bold tracking-widest text-muted-foreground">
                  {isEn ? "Backdrop Grain" : "Textura / Grano"}
                </Label>
                <span className="text-[10px] font-mono text-muted-foreground">
                  {settings.bgNoise}%
                </span>
              </div>
              <Slider
                value={[settings.bgNoise]}
                min={0}
                max={40}
                step={2}
                onValueChange={([v]) => handleChange("bgNoise", v)}
              />
            </div>

            {/* Category filter pills */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <Label className="text-[10px] font-mono uppercase font-bold tracking-widest text-muted-foreground">
                  {isEn ? "Palette & Mesh" : "Paletas y Mesh"}
                </Label>
                <button
                  type="button"
                  onClick={() => setShowGradientBuilder(true)}
                  className="inline-flex items-center gap-1 text-[10px] font-semibold text-primary hover:underline cursor-pointer"
                >
                  <Wand2 size={11} />
                  <span>{isEn ? "Builder" : "Crear"}</span>
                </button>
              </div>

              <div className="flex gap-1 flex-wrap">
                {BG_CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      setBgCategory(cat);
                      if (cat === "saved") refreshSaved();
                    }}
                    className={`px-2 py-0.5 rounded-full text-[9px] font-mono font-bold uppercase tracking-wide transition-all cursor-pointer ${
                      bgCategory === cat
                        ? "bg-[#0c0e12] text-white"
                        : "bg-muted text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {bgCatLabels[cat]}
                  </button>
                ))}
              </div>

              {bgCategory === "saved" ? (
                savedGradients.length === 0 ? (
                  <p className="text-[11px] text-muted-foreground text-center py-6">
                    {isEn
                      ? "No saved gradients yet. Click Builder to create one."
                      : "Aún no tienes degradados guardados. Usa Crear para hacer uno."}
                  </p>
                ) : (
                  <div className="grid grid-cols-4 gap-1.5">
                    {savedGradients.map((g) => (
                      <div key={g.id} className="group relative">
                        <button
                          type="button"
                          title={g.name}
                          onClick={() =>
                            onUpdate({ background: g.value, customBgImage: undefined })
                          }
                          className={`h-10 w-full rounded-xl border-2 transition-all cursor-pointer ${
                            settings.background === g.value && !settings.customBgImage
                              ? "border-primary scale-105 ring-2 ring-primary/20"
                              : "border-transparent hover:border-border"
                          }`}
                          style={{
                            background: g.bg,
                            backgroundImage:
                              g.value.startsWith("linear") ||
                              g.value.startsWith("radial") ||
                              g.value.startsWith("conic")
                                ? g.value
                                : undefined,
                          }}
                        />
                        <button
                          type="button"
                          onClick={() => {
                            deleteSavedGradient(g.id);
                            refreshSaved();
                          }}
                          className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-destructive text-white rounded-full text-[9px] items-center justify-center hidden group-hover:flex cursor-pointer"
                        >
                          ×
                        </button>
                      </div>
                    ))}
                  </div>
                )
              ) : (
                <div className="grid grid-cols-5 gap-1.5">
                  {filteredBgs.map((bg) => (
                    <button
                      key={bg.name}
                      type="button"
                      title={bg.name}
                      onClick={() =>
                        onUpdate({ background: bg.value, customBgImage: undefined })
                      }
                      className={`h-9 w-full rounded-xl border-2 transition-all cursor-pointer ${
                        settings.background === bg.value && !settings.customBgImage
                          ? "border-primary scale-105 shadow-md z-10 ring-2 ring-primary/25"
                          : "border-black/10 hover:border-foreground/40 hover:scale-[1.04]"
                      }`}
                      style={{
                        background: bg.bg,
                        backgroundImage:
                          bg.value === "transparent"
                            ? "repeating-conic-gradient(#d4d4d8 0% 25%, #ffffff 0% 50%)"
                            : bg.category === "mesh" || bg.category === "gradient"
                            ? bg.value
                            : undefined,
                        backgroundSize: bg.value === "transparent" ? "8px 8px" : "cover",
                      }}
                    />
                  ))}
                  <button
                    type="button"
                    title={isEn ? "Custom gradient builder" : "Creador de degradados"}
                    onClick={() => setShowGradientBuilder(true)}
                    className="h-9 w-full rounded-xl border-2 border-dashed border-border hover:border-primary hover:bg-primary/5 transition-all flex items-center justify-center text-muted-foreground hover:text-primary cursor-pointer"
                  >
                    <Wand2 size={13} />
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* ── Custom Gradient Builder Sheet ── */}
      {showGradientBuilder && (
        <>
          <div
            className="absolute inset-0 z-40 bg-background/60 backdrop-blur-xs"
            onClick={() => setShowGradientBuilder(false)}
          />
          <GradientBuilder
            onApply={(css) => {
              onUpdate({ background: css, customBgImage: undefined });
              setShowGradientBuilder(false);
            }}
            onClose={() => setShowGradientBuilder(false)}
          />
        </>
      )}
    </div>
  );
}
