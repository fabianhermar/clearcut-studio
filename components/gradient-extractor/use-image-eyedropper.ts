"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { buildGradientStop } from "./extractor";

export interface HoverColorSample {
  hex: string;
  x: number;
  y: number;
}

export interface PixelSample {
  r: number;
  g: number;
  b: number;
  x: number;
  y: number;
}

/**
 * Offscreen 300×200 cover-fitted canvas pixel sampler for live eyedropper selection.
 */
export function useImageEyedropper(imageSrc: string) {
  const [hoverSample, setHoverSample] = useState<HoverColorSample | null>(null);
  const samplerCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const sourceImgBoxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = 300;
      canvas.height = 200;
      const ctx = canvas.getContext("2d", { willReadFrequently: true });
      if (!ctx) return;

      const imgAspect = img.naturalWidth / img.naturalHeight;
      const canvasAspect = canvas.width / canvas.height;
      let sx = 0;
      let sy = 0;
      let sw = img.naturalWidth;
      let sh = img.naturalHeight;

      if (imgAspect > canvasAspect) {
        sw = img.naturalHeight * canvasAspect;
        sx = (img.naturalWidth - sw) / 2;
      } else {
        sh = img.naturalWidth / canvasAspect;
        sy = (img.naturalHeight - sh) / 2;
      }

      ctx.drawImage(img, sx, sy, sw, sh, 0, 0, canvas.width, canvas.height);
      samplerCanvasRef.current = canvas;
    };
    img.src = imageSrc;
  }, [imageSrc]);

  const sampleAtPointer = useCallback(
    (clientX: number, clientY: number): PixelSample | null => {
      const box = sourceImgBoxRef.current;
      const canvas = samplerCanvasRef.current;
      if (!box || !canvas) return null;
      const rect = box.getBoundingClientRect();
      const xPct = Math.max(
        0,
        Math.min(100, ((clientX - rect.left) / rect.width) * 100)
      );
      const yPct = Math.max(
        0,
        Math.min(100, ((clientY - rect.top) / rect.height) * 100)
      );
      const ctx = canvas.getContext("2d", { willReadFrequently: true });
      if (!ctx) return null;
      const px = Math.min(
        canvas.width - 1,
        Math.floor((xPct / 100) * canvas.width)
      );
      const py = Math.min(
        canvas.height - 1,
        Math.floor((yPct / 100) * canvas.height)
      );
      const d = ctx.getImageData(px, py, 1, 1).data;
      return { r: d[0], g: d[1], b: d[2], x: xPct, y: yPct };
    },
    []
  );

  const handleMouseMove = useCallback(
    (e: React.MouseEvent) => {
      const res = sampleAtPointer(e.clientX, e.clientY);
      if (!res) return;
      const stop = buildGradientStop(res.r, res.g, res.b, 0, "hover");
      setHoverSample({ hex: stop.hex, x: res.x, y: res.y });
    },
    [sampleAtPointer]
  );

  const handleMouseLeave = useCallback(() => {
    setHoverSample(null);
  }, []);

  return {
    sourceImgBoxRef,
    hoverSample,
    sampleAtPointer,
    handleMouseMove,
    handleMouseLeave,
  };
}
