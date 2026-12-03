"use client";

import React, { forwardRef, useRef, useEffect, useState, useMemo } from "react";
import { ASPECT_DIMENSIONS, FramedSettings } from "./types";
import {
  IPhoneFrame,
  IPhoneSEFrame,
  AndroidFrame,
  IPadFrame,
  AndroidTabFrame,
  BrowserFrame,
  MacOSFrame,
} from "./device-frames";
import { HD_MOCKUPS, HDMockup } from "./hd-mockups";

interface FrameCanvasProps {
  imageSrc: string;
  settings: FramedSettings;
  onDragOffset?: (dx: number, dy: number) => void;
  onResetOffset?: () => void;
  onCanvasDimensionsChange?: (dims: { w: number; h: number }) => void;
}

const NOISE_SVG_DATA = `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`;

const PARTICLES_SVG_DATA = `url("data:image/svg+xml,%3Csvg width='240' height='240' viewBox='0 0 240 240' xmlns='http://www.w3.org/2000/svg'%3E%3Ccircle cx='34' cy='46' r='2' fill='white' fill-opacity='0.75'/%3E%3Ccircle cx='120' cy='28' r='1.2' fill='white' fill-opacity='0.55'/%3E%3Ccircle cx='202' cy='72' r='2.6' fill='white' fill-opacity='0.45'/%3E%3Ccircle cx='76' cy='130' r='1.5' fill='white' fill-opacity='0.6'/%3E%3Ccircle cx='168' cy='158' r='2.2' fill='white' fill-opacity='0.5'/%3E%3Ccircle cx='42' cy='204' r='1.4' fill='white' fill-opacity='0.65'/%3E%3Ccircle cx='214' cy='210' r='1.8' fill='white' fill-opacity='0.55'/%3E%3Ccircle cx='116' cy='196' r='1' fill='white' fill-opacity='0.4'/%3E%3C/svg%3E")`;

// ─── Slide 2.0 Scene, Lighting, VFX & Watermark Layers ───────────────────────
function SlideSceneLayer({
  scene,
  opacity,
}: {
  scene: FramedSettings["slideScene"];
  opacity: number;
}) {
  if (scene === "none" || opacity <= 0) return null;
  const alpha = Math.min(1, opacity / 100);

  if (scene === "window-shadow") {
    return (
      <div
        style={{
          position: "absolute",
          inset: "-20%",
          pointerEvents: "none",
          zIndex: 1,
          opacity: alpha * 0.55,
          transform: "rotate(-18deg) skewX(-12deg)",
          background:
            "linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.45) 14%, rgba(0,0,0,0.45) 18%, transparent 21%, transparent 48%, rgba(0,0,0,0.5) 50%, rgba(0,0,0,0.5) 54%, transparent 57%, transparent 82%, rgba(0,0,0,0.45) 85%, rgba(0,0,0,0.45) 100%), linear-gradient(180deg, transparent 0%, rgba(0,0,0,0.42) 44%, rgba(0,0,0,0.42) 49%, transparent 52%)",
          filter: "blur(16px)",
          mixBlendMode: "multiply",
        }}
      />
    );
  }

  if (scene === "blinds") {
    return (
      <div
        style={{
          position: "absolute",
          inset: "-25%",
          pointerEvents: "none",
          zIndex: 1,
          opacity: alpha * 0.45,
          transform: "rotate(-22deg)",
          backgroundImage:
            "repeating-linear-gradient(180deg, rgba(0,0,0,0.55) 0px, rgba(0,0,0,0.55) 26px, transparent 26px, transparent 74px)",
          filter: "blur(10px)",
          mixBlendMode: "multiply",
        }}
      />
    );
  }

  if (scene === "shapes") {
    return (
      <div
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          zIndex: 1,
          opacity: alpha * 0.65,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: "-12%",
            right: "-8%",
            width: "46%",
            aspectRatio: "1/1",
            borderRadius: "50%",
            border: "1.5px solid rgba(255,255,255,0.22)",
            background: "radial-gradient(circle, rgba(255,255,255,0.12) 0%, transparent 70%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: "-18%",
            left: "-10%",
            width: "42%",
            aspectRatio: "1/1",
            borderRadius: "36px",
            transform: "rotate(24deg)",
            border: "1.5px solid rgba(255,255,255,0.18)",
            background: "linear-gradient(135deg, rgba(255,255,255,0.1), transparent)",
          }}
        />
      </div>
    );
  }

  return null;
}

function SlideLightingLayer({
  lighting,
  intensity,
  angle,
}: {
  lighting: FramedSettings["slideLighting"];
  intensity: number;
  angle: number;
}) {
  if (lighting === "none" || intensity <= 0) return null;
  const alpha = Math.min(1, intensity / 100);

  if (lighting === "spotlight") {
    return (
      <div
        style={{
          position: "absolute",
          inset: "-20%",
          pointerEvents: "none",
          zIndex: 5,
          opacity: alpha,
          transform: `rotate(${angle}deg)`,
          background:
            "radial-gradient(ellipse 55% 48% at 50% 28%, rgba(255,255,255,0.34) 0%, rgba(255,255,255,0.08) 45%, rgba(0,0,0,0.42) 100%)",
          mixBlendMode: "soft-light",
        }}
      />
    );
  }

  if (lighting === "stage") {
    return (
      <div
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          zIndex: 5,
          opacity: alpha,
          background:
            "conic-gradient(from 180deg at 50% -10%, transparent 135deg, rgba(255,255,255,0.28) 172deg, rgba(255,255,255,0.36) 180deg, rgba(255,255,255,0.28) 188deg, transparent 225deg), radial-gradient(ellipse at center, transparent 42%, rgba(0,0,0,0.45) 100%)",
        }}
      />
    );
  }

  if (lighting === "prism") {
    return (
      <div
        style={{
          position: "absolute",
          inset: "-15%",
          pointerEvents: "none",
          zIndex: 5,
          opacity: alpha * 0.72,
          transform: `rotate(${angle}deg)`,
          background:
            "linear-gradient(115deg, transparent 22%, rgba(56,189,248,0.26) 38%, rgba(192,132,252,0.28) 48%, rgba(251,146,60,0.24) 58%, transparent 74%)",
          mixBlendMode: "screen",
          filter: "blur(24px)",
        }}
      />
    );
  }

  if (lighting === "cinema") {
    return (
      <div
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          zIndex: 5,
          opacity: alpha,
          background:
            "radial-gradient(ellipse at 50% 45%, transparent 38%, rgba(4,6,12,0.68) 100%)",
        }}
      />
    );
  }

  return null;
}

function SlideVfxLayer({
  vfx,
  intensity,
}: {
  vfx: FramedSettings["slideVfx"];
  intensity: number;
}) {
  if (vfx === "none" || intensity <= 0) return null;
  const alpha = Math.min(1, intensity / 100);

  if (vfx === "light-leak") {
    return (
      <div
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          zIndex: 6,
          opacity: alpha * 0.78,
          background:
            "radial-gradient(circle at 8% 14%, rgba(255,98,0,0.55) 0%, transparent 42%), radial-gradient(circle at 92% 86%, rgba(236,72,153,0.45) 0%, transparent 44%)",
          mixBlendMode: "screen",
        }}
      />
    );
  }

  if (vfx === "crt") {
    return (
      <div
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          zIndex: 6,
          opacity: alpha * 0.35,
          backgroundImage:
            "repeating-linear-gradient(0deg, rgba(0,0,0,0.55) 0px, rgba(0,0,0,0.55) 1px, transparent 1px, transparent 4px)",
        }}
      />
    );
  }

  if (vfx === "particles") {
    return (
      <div
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          zIndex: 6,
          opacity: alpha * 0.75,
          backgroundImage: PARTICLES_SVG_DATA,
          backgroundSize: "240px 240px",
          mixBlendMode: "screen",
        }}
      />
    );
  }

  return null;
}

function SlideWatermarkBadge({ settings }: { settings: FramedSettings }) {
  if (!settings.watermarkEnabled || !settings.watermarkText.trim()) return null;

  const isDark = settings.watermarkTheme === "dark";
  const posStyle: React.CSSProperties = {
    position: "absolute",
    zIndex: 8,
    pointerEvents: "none",
    ...(settings.watermarkPosition === "top-left" && { top: 24, left: 26 }),
    ...(settings.watermarkPosition === "top-right" && { top: 24, right: 26 }),
    ...(settings.watermarkPosition === "bottom-left" && { bottom: 24, left: 26 }),
    ...(settings.watermarkPosition === "bottom-right" && { bottom: 24, right: 26 }),
  };

  if (settings.watermarkStyle === "minimal") {
    return (
      <div
        style={{
          ...posStyle,
          fontFamily: "var(--font-mono)",
          fontSize: 13,
          fontWeight: 600,
          letterSpacing: "0.06em",
          color: isDark ? "rgba(12,14,18,0.72)" : "rgba(255,255,255,0.82)",
          textShadow: isDark ? "none" : "0 1px 6px rgba(0,0,0,0.35)",
        }}
      >
        {settings.watermarkText}
      </div>
    );
  }

  if (settings.watermarkStyle === "glass") {
    return (
      <div
        style={{
          ...posStyle,
          padding: "6px 14px",
          borderRadius: 999,
          fontFamily: "var(--font-mono)",
          fontSize: 12,
          fontWeight: 600,
          letterSpacing: "0.04em",
          color: isDark ? "#0c0e12" : "#ffffff",
          background: isDark ? "rgba(255,255,255,0.58)" : "rgba(12,14,18,0.45)",
          border: isDark
            ? "1px solid rgba(255,255,255,0.75)"
            : "1px solid rgba(255,255,255,0.22)",
          backdropFilter: "blur(14px)",
          boxShadow: "0 6px 20px rgba(0,0,0,0.16)",
        }}
      >
        {settings.watermarkText}
      </div>
    );
  }

  // badge
  return (
    <div
      style={{
        ...posStyle,
        padding: "7px 14px",
        borderRadius: 10,
        fontFamily: "var(--font-mono)",
        fontSize: 12,
        fontWeight: 700,
        letterSpacing: "0.04em",
        color: isDark ? "#ffffff" : "#0c0e12",
        background: isDark ? "#0c0e12" : "#ffffff",
        border: isDark ? "1px solid rgba(255,255,255,0.14)" : "1px solid rgba(12,14,18,0.12)",
        boxShadow: "0 8px 24px rgba(0,0,0,0.2)",
        display: "inline-flex",
        alignItems: "center",
        gap: 7,
      }}
    >
      <span
        style={{
          width: 7,
          height: 7,
          borderRadius: "50%",
          background: "#1e40ff",
          display: "inline-block",
        }}
      />
      <span>{settings.watermarkText}</span>
    </div>
  );
}

// ─── Filter & Glare Overlays ───────────────────────────────────────────────────
function FilterOverlay({
  effect,
  glare,
}: {
  effect: FramedSettings["filterEffect"];
  glare: boolean;
}) {
  return (
    <>
      {glare && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            pointerEvents: "none",
            zIndex: 12,
            borderRadius: "inherit",
            background:
              "linear-gradient(125deg, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0.06) 32%, transparent 52%, rgba(255,255,255,0.04) 100%)",
          }}
        />
      )}
      {effect === "noise" && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            pointerEvents: "none",
            zIndex: 10,
            borderRadius: "inherit",
            backgroundImage: NOISE_SVG_DATA,
            opacity: 0.08,
            mixBlendMode: "overlay",
          }}
        />
      )}
      {effect === "grain" && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            pointerEvents: "none",
            zIndex: 10,
            borderRadius: "inherit",
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='g'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23g)'/%3E%3C/svg%3E")`,
            opacity: 0.14,
            mixBlendMode: "multiply",
          }}
        />
      )}
      {effect === "vignette" && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            pointerEvents: "none",
            zIndex: 10,
            borderRadius: "inherit",
            background:
              "radial-gradient(ellipse at center, transparent 42%, rgba(0,0,0,0.62) 100%)",
          }}
        />
      )}
    </>
  );
}

// ─── Multi-Layer Physically Inspired Studio Shadow Builder ────────────────────
function hexToRgb(hex: string): string {
  const c = hex.replace("#", "");
  if (c.length < 6) return "0,0,0";
  const r = parseInt(c.slice(0, 2), 16);
  const g = parseInt(c.slice(2, 4), 16);
  const b = parseInt(c.slice(4, 6), 16);
  return isNaN(r) || isNaN(g) || isNaN(b) ? "0,0,0" : `${r},${g},${b}`;
}

function buildShadow(settings: FramedSettings): string {
  if (settings.shadowType === "none" || settings.shadow <= 0) return "none";
  const s = settings.shadow;
  const opacity = s / 100;
  const rgb = hexToRgb(settings.shadowColor || "#000000");
  const o = (mul: number) => Math.min(1, +(opacity * mul).toFixed(3));

  if (settings.shadowType === "ambient") {
    return [
      `0 2px 6px rgba(${rgb},${o(0.28)})`,
      `0 ${Math.round(s * 0.22)}px ${Math.round(s * 0.55)}px -6px rgba(${rgb},${o(0.36)})`,
      `0 ${Math.round(s * 0.58)}px ${Math.round(s * 1.45)}px -12px rgba(${rgb},${o(0.48)})`,
    ].join(", ");
  }
  if (settings.shadowType === "spread") {
    return `0 ${Math.round(s * 0.35)}px ${Math.round(s * 1.8)}px rgba(${rgb},${o(0.55)}), 0 4px 14px rgba(${rgb},${o(0.24)})`;
  }
  if (settings.shadowType === "hug") {
    return `0 ${Math.round(s * 0.16)}px ${Math.round(s * 0.7)}px rgba(${rgb},${o(0.5)}), 0 2px 6px rgba(${rgb},${o(0.25)})`;
  }
  if (settings.shadowType === "bottom") {
    return `0 ${Math.round(s * 0.85)}px ${Math.round(s * 1.35)}px -${Math.round(s * 0.28)}px rgba(${rgb},${o(0.65)})`;
  }
  return "none";
}

function buildDropShadowFilter(settings: FramedSettings): string | undefined {
  if (settings.shadowType === "none" || settings.shadow <= 0) return undefined;
  const s = settings.shadow;
  const opacity = s / 100;
  const rgb = hexToRgb(settings.shadowColor || "#000000");
  const o = (mul: number) => Math.min(1, +(opacity * mul).toFixed(3));

  if (settings.shadowType === "bottom") {
    return `drop-shadow(0 ${Math.round(s * 0.6)}px ${Math.round(s * 0.75)}px rgba(${rgb},${o(0.52)}))`;
  }
  if (settings.shadowType === "hug") {
    return `drop-shadow(0 ${Math.round(s * 0.14)}px ${Math.round(s * 0.35)}px rgba(${rgb},${o(0.5)}))`;
  }
  return `drop-shadow(0 ${Math.round(s * 0.34)}px ${Math.round(s * 0.8)}px rgba(${rgb},${o(0.45)})) drop-shadow(0 4px 10px rgba(${rgb},${o(0.22)}))`;
}

// ─── Calibrated HD Mockup Renderer ────────────────────────────────────────────
function HdMockupRenderer({
  mockup,
  imageSrc,
  maxWidth,
  maxHeight,
  transform,
  dropShadow,
  filterEffect,
  glare,
  imageFit,
  screenBg,
}: {
  mockup: HDMockup;
  imageSrc: string;
  maxWidth: number;
  maxHeight: number;
  transform: string;
  dropShadow?: string;
  filterEffect: FramedSettings["filterEffect"];
  glare: boolean;
  imageFit: FramedSettings["imageFit"];
  screenBg: string;
}) {
  // Compute exact fitted pixel box from natural dimensions so there is zero layout jitter
  const ratio = mockup.naturalWidth / mockup.naturalHeight;
  let w = maxWidth;
  let h = w / ratio;
  if (h > maxHeight) {
    h = maxHeight;
    w = h * ratio;
  }

  const { screen } = mockup;
  const screenW = w * (screen.width / 100);
  const screenH = h * (screen.height / 100);

  return (
    <div
      style={{
        position: "relative",
        width: Math.round(w),
        height: Math.round(h),
        transform,
        transformStyle: "preserve-3d",
        filter: dropShadow,
        flexShrink: 0,
      }}
    >
      {/* Calibrated user screenshot positioned directly behind the PNG cutout */}
      <div
        style={{
          position: "absolute",
          top: h * (screen.top / 100),
          left: w * (screen.left / 100),
          width: screenW,
          height: screenH,
          borderRadius: screenW * (screen.radius / 100),
          overflow: "hidden",
          background: screenBg,
          zIndex: 1,
        }}
      >
        <img
          src={imageSrc}
          alt="Preview"
          draggable={false}
          style={{
            width: "100%",
            height: "100%",
            objectFit: imageFit,
            display: "block",
          }}
        />
        <FilterOverlay effect={filterEffect} glare={glare} />
      </div>

      {/* Photorealistic HD Device PNG on top */}
      <img
        src={mockup.image}
        alt={mockup.name}
        draggable={false}
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          objectFit: "contain",
          display: "block",
          pointerEvents: "none",
          userSelect: "none",
          zIndex: 2,
        }}
      />
    </div>
  );
}

// ─── Main Auto-Fit Studio Canvas ──────────────────────────────────────────────
export const FrameCanvas = forwardRef<HTMLDivElement, FrameCanvasProps>(
  (
    {
      imageSrc,
      settings,
      onDragOffset,
      onResetOffset,
      onCanvasDimensionsChange,
    },
    ref
  ) => {
    const stageRef = useRef<HTMLDivElement>(null);
    const [stageSize, setStageSize] = useState<{ w: number; h: number }>({ w: 800, h: 600 });
    const [imgDims, setImgDims] = useState<{ w: number; h: number }>({ w: 1200, h: 800 });
    const [isDragging, setIsDragging] = useState(false);
    const dragStartRef = useRef<{ x: number; y: number } | null>(null);

    // Measure natural uploaded image dimensions for smart "auto" canvas sizing
    useEffect(() => {
      const img = new Image();
      img.onload = () => {
        if (img.naturalWidth && img.naturalHeight) {
          setImgDims({ w: img.naturalWidth, h: img.naturalHeight });
        }
      };
      img.src = imageSrc;
    }, [imageSrc]);

    // Measure viewport stage continuously so canvas ALWAYS fits 100% cleanly without clipping
    useEffect(() => {
      const el = stageRef.current;
      if (!el) return;
      const update = () => {
        setStageSize({ w: el.clientWidth, h: el.clientHeight });
      };
      update();
      const ro = new ResizeObserver(update);
      ro.observe(el);
      return () => ro.disconnect();
    }, []);

    // Compute exact logical studio resolution (1× base)
    const canvasDims = useMemo(() => {
      if (settings.aspectRatio !== "auto") {
        return ASPECT_DIMENSIONS[settings.aspectRatio];
      }
      const isMobile = ["iphone-14", "iphone-15-pro", "iphone-se", "android"].includes(
        settings.frameStyle
      );
      const isTablet = ["ipad", "android-tab"].includes(settings.frameStyle);
      const hd = settings.frameStyle === "hd" ? HD_MOCKUPS.find((m) => m.id === settings.hdMockupId) : null;

      if (isMobile) return { w: 960, h: 1120 };
      if (isTablet) return { w: 1080, h: 1200 };
      if (hd) {
        if (hd.category === "phone") return { w: 960, h: 1160 };
        if (hd.category === "tablet") return { w: 1080, h: 1200 };
        return { w: 1280, h: 840 };
      }

      const ratio = imgDims.w / Math.max(1, imgDims.h);
      if (ratio >= 1) {
        const w = 1200;
        const h = Math.round(Math.max(640, Math.min(1100, w / ratio)));
        return { w, h };
      } else {
        const h = 1120;
        const w = Math.round(Math.max(760, Math.min(1120, h * ratio)));
        return { w, h };
      }
    }, [settings.aspectRatio, settings.frameStyle, settings.hdMockupId, imgDims]);

    useEffect(() => {
      onCanvasDimensionsChange?.(canvasDims);
    }, [canvasDims, onCanvasDimensionsChange]);

    // Auto-fit scale factor so the full logical canvas fits comfortably inside the stage
    const fitScale = useMemo(() => {
      const availW = Math.max(120, stageSize.w - 32);
      const availH = Math.max(120, stageSize.h - 32);
      return Math.min(1, availW / canvasDims.w, availH / canvasDims.h);
    }, [stageSize, canvasDims]);

    const isTransparent = settings.background === "transparent" && !settings.customBgImage;
    const shadow = buildShadow(settings);
    const dropShadow = buildDropShadowFilter(settings);

    const transform = [
      settings.offsetX !== 0 || settings.offsetY !== 0
        ? `translate3d(${settings.offsetX}px, ${settings.offsetY}px, 0)`
        : "",
      `scale(${settings.zoom / 100})`,
      settings.tiltX !== 0 ? `rotateX(${settings.tiltX}deg)` : "",
      settings.tiltY !== 0 ? `rotateY(${settings.tiltY}deg)` : "",
      settings.rotateZ !== 0 ? `rotateZ(${settings.rotateZ}deg)` : "",
    ]
      .filter(Boolean)
      .join(" ");

    const isDeviceMobile = ["iphone-14", "iphone-15-pro", "iphone-se", "android"].includes(
      settings.frameStyle
    );
    const isDeviceTablet = ["ipad", "android-tab"].includes(settings.frameStyle);
    const isDevice = isDeviceMobile || isDeviceTablet;
    const isBrowser = settings.frameStyle === "browser";
    const isMacos = settings.frameStyle === "macos";
    const isStack = settings.frameStyle === "stack";
    const isHdMockup = settings.frameStyle === "hd";
    const selectedHdMockup = isHdMockup
      ? HD_MOCKUPS.find((m) => m.id === settings.hdMockupId) || HD_MOCKUPS[0]
      : null;
    const isStandard = !isDevice && !isBrowser && !isMacos && !isHdMockup && !isStack;

    const innerMaxW = Math.max(220, canvasDims.w - settings.padding * 2);
    const innerMaxH = Math.max(220, canvasDims.h - settings.padding * 2);

    // Compute fitted content dimensions for standard / browser / macOS / stack frames
    const imgRatio = imgDims.w / Math.max(1, imgDims.h);
    const chromeH = isBrowser ? 74 : isMacos ? 36 : 0;
    let contentW = innerMaxW;
    let contentH = contentW / imgRatio;
    if (contentH + chromeH > innerMaxH) {
      contentH = Math.max(140, innerMaxH - chromeH);
      contentW = contentH * imgRatio;
    }

    // Scale CSS device frames gracefully to inner canvas height
    const deviceTargetH = Math.min(innerMaxH * 0.94, 820);
    const mobileScreenW = Math.max(180, Math.min(340, Math.round(deviceTargetH / 2.3)));
    const tabletScreenW = Math.max(260, Math.min(480, Math.round(deviceTargetH / 1.55)));

    let stdStyle: React.CSSProperties = {
      boxShadow: shadow,
      borderRadius: settings.rounded,
      overflow: "hidden",
      position: "relative",
      width: Math.round(contentW),
      height: Math.round(contentH),
      background: settings.screenBg,
    };

    if (settings.frameStyle === "glass-light") {
      stdStyle = {
        ...stdStyle,
        padding: 12,
        background: "rgba(255,255,255,0.38)",
        backdropFilter: "blur(20px)",
        border: "1.5px solid rgba(255,255,255,0.65)",
        boxShadow: `${shadow !== "none" ? shadow + "," : ""} inset 0 1px 0 rgba(255,255,255,0.85)`,
      };
    } else if (settings.frameStyle === "glass-dark") {
      stdStyle = {
        ...stdStyle,
        padding: 12,
        background: "rgba(12,15,24,0.62)",
        backdropFilter: "blur(20px)",
        border: "1.5px solid rgba(255,255,255,0.14)",
        boxShadow: `${shadow !== "none" ? shadow + "," : ""} inset 0 1px 0 rgba(255,255,255,0.12)`,
      };
    } else if (settings.frameStyle === "liquid-glass") {
      stdStyle = {
        ...stdStyle,
        padding: 14,
        background:
          "linear-gradient(135deg, rgba(255,255,255,0.44) 0%, rgba(255,255,255,0.16) 45%, rgba(255,255,255,0.28) 100%)",
        backdropFilter: "blur(26px) saturate(165%)",
        border: "1.5px solid rgba(255,255,255,0.72)",
        boxShadow: `${
          shadow !== "none" ? shadow + "," : ""
        } inset 0 2px 1px rgba(255,255,255,0.92), inset 0 -2px 6px rgba(255,255,255,0.28), 0 0 0 1px rgba(255,255,255,0.22)`,
      };
    } else if (settings.frameStyle === "inset-light") {
      stdStyle = {
        ...stdStyle,
        padding: 14,
        background: "linear-gradient(160deg, #ffffff 0%, #eef0f4 100%)",
        border: "1px solid rgba(15,23,42,0.1)",
        boxShadow: `${
          shadow !== "none" ? shadow + "," : ""
        } inset 0 1px 0 rgba(255,255,255,1), inset 0 -1px 2px rgba(15,23,42,0.06)`,
      };
    } else if (settings.frameStyle === "inset-dark") {
      stdStyle = {
        ...stdStyle,
        padding: 14,
        background: "linear-gradient(160deg, #1b1f29 0%, #0d1017 100%)",
        border: "1px solid rgba(255,255,255,0.14)",
        boxShadow: `${
          shadow !== "none" ? shadow + "," : ""
        } inset 0 1px 0 rgba(255,255,255,0.14), inset 0 -1px 2px rgba(0,0,0,0.6)`,
      };
    } else if (settings.frameStyle === "outline") {
      stdStyle = { ...stdStyle, border: "1.5px solid rgba(15,23,42,0.16)" };
    } else if (settings.frameStyle === "border") {
      stdStyle = {
        ...stdStyle,
        border: "10px solid rgba(255,255,255,0.96)",
        boxShadow: `${shadow !== "none" ? shadow + "," : ""} 0 0 0 1px rgba(0,0,0,0.08)`,
      };
    }

    const hasInnerBezel =
      settings.frameStyle === "glass-light" ||
      settings.frameStyle === "glass-dark" ||
      settings.frameStyle === "liquid-glass" ||
      settings.frameStyle === "inset-light" ||
      settings.frameStyle === "inset-dark";

    const isInset =
      settings.frameStyle === "inset-light" || settings.frameStyle === "inset-dark";

    const screenImage = (
      <div
        style={{
          width: "100%",
          height: "100%",
          position: "relative",
          overflow: "hidden",
          background: settings.screenBg,
          borderRadius: hasInnerBezel ? Math.max(0, settings.rounded - 6) : 0,
          boxShadow: isInset
            ? "inset 0 2px 10px rgba(0,0,0,0.28), 0 0 0 1px rgba(0,0,0,0.12)"
            : undefined,
        }}
      >
        <img
          src={imageSrc}
          alt="Preview"
          draggable={false}
          style={{
            width: "100%",
            height: "100%",
            objectFit: settings.imageFit,
            display: "block",
          }}
        />
        <FilterOverlay effect={settings.filterEffect} glare={settings.glare} />
      </div>
    );

    // Direct canvas drag-to-position handlers
    const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
      if (!onDragOffset) return;
      e.currentTarget.setPointerCapture(e.pointerId);
      setIsDragging(true);
      dragStartRef.current = { x: e.clientX, y: e.clientY };
    };

    const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
      if (!isDragging || !dragStartRef.current || !onDragOffset) return;
      const dx = (e.clientX - dragStartRef.current.x) / fitScale;
      const dy = (e.clientY - dragStartRef.current.y) / fitScale;
      dragStartRef.current = { x: e.clientX, y: e.clientY };
      onDragOffset(dx, dy);
    };

    const handlePointerUp = () => {
      setIsDragging(false);
      dragStartRef.current = null;
    };

    const scaledW = Math.round(canvasDims.w * fitScale);
    const scaledH = Math.round(canvasDims.h * fitScale);
    const windowTheme = settings.deviceColor === "white" ? "light" : "dark";

    return (
      <div
        ref={stageRef}
        className="w-full h-full flex items-center justify-center relative select-none"
      >
        {/* Outer visual stage wrapper (checkerboard lives here so it's never baked into transparent exports) */}
        <div
          className={`relative shadow-[0_24px_70px_-24px_rgba(12,14,18,0.35)] ring-1 ring-black/10 ${
            isTransparent ? "checkerboard" : ""
          }`}
          style={{
            width: scaledW,
            height: scaledH,
            borderRadius: Math.round(settings.canvasRadius * fitScale),
            overflow: "hidden",
          }}
        >
          {/* Scaled transform wrapper around the unscaled logical export node */}
          <div
            style={{
              width: canvasDims.w,
              height: canvasDims.h,
              transform: `scale(${fitScale})`,
              transformOrigin: "top left",
            }}
          >
            {/* ══ EXPORTABLE STUDIO CANVAS NODE (exact logical 1× resolution) ══ */}
            <div
              ref={ref}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              onDoubleClick={onResetOffset}
              style={{
                width: canvasDims.w,
                height: canvasDims.h,
                position: "relative",
                background: isTransparent ? "transparent" : settings.background,
                borderRadius: settings.canvasRadius,
                padding: settings.padding,
                perspective: "1400px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                overflow: "hidden",
                cursor: isDragging ? "grabbing" : "grab",
              }}
            >
              {/* Optional Custom Background Image */}
              {settings.customBgImage && (
                <img
                  src={settings.customBgImage}
                  alt=""
                  draggable={false}
                  style={{
                    position: "absolute",
                    inset: settings.bgBlur > 0 ? -settings.bgBlur * 2 : 0,
                    width: settings.bgBlur > 0 ? `calc(100% + ${settings.bgBlur * 4}px)` : "100%",
                    height: settings.bgBlur > 0 ? `calc(100% + ${settings.bgBlur * 4}px)` : "100%",
                    objectFit: "cover",
                    filter: settings.bgBlur > 0 ? `blur(${settings.bgBlur}px)` : undefined,
                    pointerEvents: "none",
                    zIndex: 0,
                  }}
                />
              )}

              {/* Slide 2.0 Scene Layer (Window Shadow / Blinds / Geometric Shapes) */}
              {!isTransparent && (
                <SlideSceneLayer
                  scene={settings.slideScene}
                  opacity={settings.sceneOpacity}
                />
              )}

              {/* Subtle Studio Backdrop Grain / Noise */}
              {settings.bgNoise > 0 && !isTransparent && (
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    backgroundImage: NOISE_SVG_DATA,
                    opacity: settings.bgNoise / 160,
                    mixBlendMode: "overlay",
                    pointerEvents: "none",
                    zIndex: 1,
                  }}
                />
              )}

              {/* Foreground Mockup Layer */}
              <div
                style={{
                  position: "relative",
                  zIndex: 2,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  transformStyle: "preserve-3d",
                }}
              >
                {/* ── HD Photorealistic Mockup ── */}
                {isHdMockup && selectedHdMockup && (
                  <HdMockupRenderer
                    mockup={selectedHdMockup}
                    imageSrc={imageSrc}
                    maxWidth={innerMaxW}
                    maxHeight={innerMaxH}
                    transform={transform}
                    dropShadow={dropShadow}
                    filterEffect={settings.filterEffect}
                    glare={settings.glare}
                    imageFit={settings.imageFit}
                    screenBg={settings.screenBg}
                  />
                )}

                {/* ── CSS Device Frames ── */}
                {isDevice && (
                  <div
                    style={{
                      transform,
                      transformStyle: "preserve-3d",
                      filter: dropShadow,
                    }}
                  >
                    {settings.frameStyle === "iphone-15-pro" && (
                      <IPhoneFrame
                        screenWidth={mobileScreenW}
                        color={settings.deviceColor}
                        variant="dynamic-island"
                      >
                        {screenImage}
                      </IPhoneFrame>
                    )}
                    {settings.frameStyle === "iphone-14" && (
                      <IPhoneFrame
                        screenWidth={mobileScreenW}
                        color={settings.deviceColor}
                        variant="notch"
                      >
                        {screenImage}
                      </IPhoneFrame>
                    )}
                    {settings.frameStyle === "iphone-se" && (
                      <IPhoneSEFrame
                        screenWidth={Math.round(mobileScreenW * 0.9)}
                        color={settings.deviceColor}
                      >
                        {screenImage}
                      </IPhoneSEFrame>
                    )}
                    {settings.frameStyle === "android" && (
                      <AndroidFrame
                        screenWidth={mobileScreenW}
                        color={settings.deviceColor}
                      >
                        {screenImage}
                      </AndroidFrame>
                    )}
                    {settings.frameStyle === "ipad" && (
                      <IPadFrame
                        screenWidth={tabletScreenW}
                        color={settings.deviceColor}
                      >
                        {screenImage}
                      </IPadFrame>
                    )}
                    {settings.frameStyle === "android-tab" && (
                      <AndroidTabFrame
                        screenWidth={tabletScreenW}
                        color={settings.deviceColor}
                      >
                        {screenImage}
                      </AndroidTabFrame>
                    )}
                  </div>
                )}

                {/* ── Browser Frame ── */}
                {isBrowser && (
                  <div
                    style={{
                      transform,
                      transformStyle: "preserve-3d",
                      width: Math.round(contentW),
                    }}
                  >
                    <BrowserFrame
                      rounded={settings.rounded}
                      shadow={shadow}
                      url={settings.browserUrl || "clearcut.studio"}
                      theme={windowTheme}
                    >
                      <div style={{ width: Math.round(contentW), height: Math.round(contentH) }}>
                        {screenImage}
                      </div>
                    </BrowserFrame>
                  </div>
                )}

                {/* ── macOS Frame ── */}
                {isMacos && (
                  <div
                    style={{
                      transform,
                      transformStyle: "preserve-3d",
                      width: Math.round(contentW),
                    }}
                  >
                    <MacOSFrame
                      rounded={settings.rounded}
                      shadow={shadow}
                      url={settings.browserUrl || "clearcut.studio"}
                      theme={windowTheme}
                    >
                      <div style={{ width: Math.round(contentW), height: Math.round(contentH) }}>
                        {screenImage}
                      </div>
                    </MacOSFrame>
                  </div>
                )}

                {/* ── Stacked Cards Frame (shots.so signature) ── */}
                {isStack && (
                  <div
                    style={{
                      position: "relative",
                      transform,
                      transformStyle: "preserve-3d",
                      width: Math.round(contentW),
                      height: Math.round(contentH),
                    }}
                  >
                    <div
                      style={{
                        position: "absolute",
                        inset: 0,
                        transform: "translateY(-22px) scale(0.9)",
                        borderRadius: settings.rounded,
                        background: "rgba(255,255,255,0.28)",
                        border: "1px solid rgba(255,255,255,0.4)",
                        backdropFilter: "blur(8px)",
                      }}
                    />
                    <div
                      style={{
                        position: "absolute",
                        inset: 0,
                        transform: "translateY(-11px) scale(0.95)",
                        borderRadius: settings.rounded,
                        background: "rgba(255,255,255,0.5)",
                        border: "1px solid rgba(255,255,255,0.65)",
                        backdropFilter: "blur(12px)",
                      }}
                    />
                    <div
                      style={{
                        position: "relative",
                        width: "100%",
                        height: "100%",
                        borderRadius: settings.rounded,
                        overflow: "hidden",
                        boxShadow: shadow,
                        border: "1px solid rgba(255,255,255,0.45)",
                      }}
                    >
                      {screenImage}
                    </div>
                  </div>
                )}

                {/* ── Standard / Glass / Liquid Glass / Inset / Outline / Border Frames ── */}
                {isStandard && (
                  <div
                    style={{
                      ...stdStyle,
                      transform,
                      transformStyle: "preserve-3d",
                    }}
                  >
                    {screenImage}
                  </div>
                )}
              </div>

              {/* Slide 2.0 Portrait Lighting, VFX & Custom Watermark Overlays */}
              <SlideLightingLayer
                lighting={settings.slideLighting}
                intensity={settings.lightingIntensity}
                angle={settings.lightingAngle}
              />
              <SlideVfxLayer vfx={settings.slideVfx} intensity={settings.vfxIntensity} />
              <SlideWatermarkBadge settings={settings} />
            </div>
          </div>
        </div>
      </div>
    );
  }
);
FrameCanvas.displayName = "FrameCanvas";
