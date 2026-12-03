"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { Play, ShieldAlert } from "lucide-react";

interface PrivacySandboxAnimationProps {
  lang?: string;
  ariaLabel?: string;
}

interface FlowPacket {
  id: number;
  phase: "inbound" | "processing" | "outbound";
  progress: number; // 0..1 within current phase
  speed: number;
  size: number;
  yOffset: number;
}

interface BlockedProbe {
  id: number;
  targetServerIdx: number; // 0, 1, 2
  progress: number; // 0..1 rising to barrier
  state: "rising" | "deflected";
  deflectTime: number; // 0..1 fade after hit
  impactX: number;
  impactY: number;
}

interface Ripple {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  color: string;
  alpha: number;
}

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  color: string;
  size: number;
}

interface NeuralNode {
  nx: number; // normalized -1..1 inside shield
  ny: number;
  phase: number;
}

const NEURAL_NODES: NeuralNode[] = [
  { nx: -0.48, ny: -0.45, phase: 0.2 },
  { nx: 0.0, ny: -0.62, phase: 1.1 },
  { nx: 0.48, ny: -0.45, phase: 2.3 },
  { nx: -0.56, ny: 0.02, phase: 0.9 },
  { nx: 0.56, ny: 0.02, phase: 3.1 },
  { nx: -0.34, ny: 0.48, phase: 1.7 },
  { nx: 0.34, ny: 0.48, phase: 2.8 },
  { nx: 0.0, ny: 0.68, phase: 4.0 },
];

const NEURAL_EDGES: [number, number][] = [
  [0, 1],
  [1, 2],
  [0, 3],
  [2, 4],
  [3, 5],
  [4, 6],
  [5, 7],
  [6, 7],
  [0, 5],
  [2, 6],
  [1, 3],
  [1, 4],
];

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + w - radius, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
  ctx.lineTo(x + w, y + h - radius);
  ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
  ctx.lineTo(x + radius, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

function createShieldPath(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  w: number,
  h: number
) {
  const topY = cy - h * 0.52;
  const shoulderY = cy - h * 0.34;
  const midY = cy + h * 0.06;
  const bottomY = cy + h * 0.52;
  const halfW = w * 0.5;

  ctx.beginPath();
  ctx.moveTo(cx, topY);
  ctx.bezierCurveTo(
    cx + halfW * 0.42,
    topY + h * 0.03,
    cx + halfW * 0.78,
    shoulderY - h * 0.02,
    cx + halfW,
    shoulderY
  );
  ctx.bezierCurveTo(
    cx + halfW,
    midY,
    cx + halfW * 0.76,
    bottomY - h * 0.14,
    cx,
    bottomY
  );
  ctx.bezierCurveTo(
    cx - halfW * 0.76,
    bottomY - h * 0.14,
    cx - halfW,
    midY,
    cx - halfW,
    shoulderY
  );
  ctx.bezierCurveTo(
    cx - halfW * 0.78,
    shoulderY - h * 0.02,
    cx - halfW * 0.42,
    topY + h * 0.03,
    cx,
    topY
  );
  ctx.closePath();
}

export function PrivacySandboxAnimation({
  lang = "es",
  ariaLabel,
}: PrivacySandboxAnimationProps) {
  const isEs = lang === "es";
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const [processedCount, setProcessedCount] = useState(12);
  const [blockedCount, setBlockedCount] = useState(4);

  const simulationRef = useRef<{
    packets: FlowPacket[];
    probes: BlockedProbe[];
    ripples: Ripple[];
    sparks: Spark[];
    nextId: number;
    lastPacketSpawn: number;
    lastProbeSpawn: number;
    barrierFlash: number;
    shieldPulse: number;
    leftNodePulse: number;
    rightNodePulse: number;
    pointerX: number;
    pointerY: number;
    smoothPointerX: number;
    smoothPointerY: number;
    isVisible: boolean;
    reducedMotion: boolean;
  }>({
    packets: [
      { id: 1, phase: "inbound", progress: 0.28, speed: 0.42, size: 1, yOffset: -3 },
      { id: 2, phase: "inbound", progress: 0.78, speed: 0.42, size: 0.9, yOffset: 3 },
      { id: 3, phase: "outbound", progress: 0.42, speed: 0.46, size: 1, yOffset: 0 },
    ],
    probes: [],
    ripples: [],
    sparks: [],
    nextId: 10,
    lastPacketSpawn: 0,
    lastProbeSpawn: 0,
    barrierFlash: 0,
    shieldPulse: 0.35,
    leftNodePulse: 0,
    rightNodePulse: 0,
    pointerX: 0,
    pointerY: 0,
    smoothPointerX: 0,
    smoothPointerY: 0,
    isVisible: true,
    reducedMotion: false,
  });

  const triggerBurst = useCallback(() => {
    const sim = simulationRef.current;
    // Queue 2 fresh local packets + 1 outbound upload probe that gets deflected at the air-gap
    sim.packets.push(
      {
        id: sim.nextId++,
        phase: "inbound",
        progress: 0,
        speed: 0.56,
        size: 1.15,
        yOffset: -4,
      },
      {
        id: sim.nextId++,
        phase: "inbound",
        progress: -0.18,
        speed: 0.56,
        size: 1.0,
        yOffset: 4,
      }
    );
    sim.leftNodePulse = 1;

    const targetIdx = Math.floor(Math.random() * 3);
    sim.probes.push({
      id: sim.nextId++,
      targetServerIdx: targetIdx,
      progress: 0,
      state: "rising",
      deflectTime: 0,
      impactX: 0,
      impactY: 0,
    });
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const sim = simulationRef.current;
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    sim.reducedMotion = mediaQuery.matches;

    let width = 0;
    let height = 0;
    let dpr = 1;

    const resize = () => {
      const nextW = Math.max(260, container.clientWidth || 480);
      const nextH = Math.max(260, container.clientHeight || 480);
      const nextDpr = Math.min(window.devicePixelRatio || 1, 2);
      const targetW = Math.round(nextW * nextDpr);
      const targetH = Math.round(nextH * nextDpr);
      if (
        nextW === width &&
        nextH === height &&
        nextDpr === dpr &&
        canvas.width === targetW &&
        canvas.height === targetH
      ) {
        return;
      }
      width = nextW;
      height = nextH;
      dpr = nextDpr;
      canvas.width = targetW;
      canvas.height = targetH;
    };
    resize();

    let resizeRafId = 0;
    const resizeObserver = new ResizeObserver(() => {
      cancelAnimationFrame(resizeRafId);
      resizeRafId = requestAnimationFrame(() => {
        resize();
        if (sim.reducedMotion) {
          drawFrame(0, 0);
        }
      });
    });
    resizeObserver.observe(container);

    const drawServerRack = (
      x: number,
      y: number,
      w: number,
      h: number,
      label: string,
      accentColor: string,
      t: number,
      idx: number
    ) => {
      ctx.save();

      // Subtle shadow underneath rack
      ctx.fillStyle = "rgba(0, 0, 0, 0.55)";
      ctx.beginPath();
      ctx.ellipse(x, y + h * 0.52, w * 0.58, h * 0.1, 0, 0, Math.PI * 2);
      ctx.fill();

      // Rack chassis body
      const bodyGrad = ctx.createLinearGradient(x - w / 2, y - h / 2, x + w / 2, y + h / 2);
      bodyGrad.addColorStop(0, "#1c212c");
      bodyGrad.addColorStop(0.55, "#11151d");
      bodyGrad.addColorStop(1, "#0b0d13");

      drawRoundedRect(ctx, x - w / 2, y - h / 2, w, h, 7);
      ctx.fillStyle = bodyGrad;
      ctx.fill();
      ctx.strokeStyle = "rgba(255, 255, 255, 0.12)";
      ctx.lineWidth = 1;
      ctx.stroke();

      // Top bezel highlight
      ctx.fillStyle = "rgba(255, 255, 255, 0.05)";
      drawRoundedRect(ctx, x - w / 2 + 2, y - h / 2 + 2, w - 4, h * 0.14, 4);
      ctx.fill();

      // Horizontal server blade vents
      const bladeCount = 3;
      for (let i = 0; i < bladeCount; i++) {
        const by = y - h * 0.24 + i * (h * 0.14);
        ctx.fillStyle = "rgba(255, 255, 255, 0.06)";
        drawRoundedRect(ctx, x - w * 0.36, by, w * 0.54, h * 0.065, 2);
        ctx.fill();

        // Dim offline/standby LED
        const blink = 0.25 + 0.2 * Math.sin(t * 1.8 + idx * 1.4 + i);
        ctx.fillStyle = i === 0 ? `rgba(239, 68, 68, ${blink + 0.25})` : `rgba(148, 163, 184, ${blink})`;
        ctx.beginPath();
        ctx.arc(x + w * 0.28, by + h * 0.032, Math.max(1.5, w * 0.035), 0, Math.PI * 2);
        ctx.fill();
      }

      // Provider badge pill at lower front plate
      const badgeH = h * 0.24;
      const badgeY = y + h * 0.19;
      drawRoundedRect(ctx, x - w * 0.39, badgeY, w * 0.78, badgeH, 4);
      ctx.fillStyle = "rgba(255, 255, 255, 0.04)";
      ctx.fill();
      ctx.strokeStyle = `${accentColor}44`;
      ctx.lineWidth = 0.9;
      ctx.stroke();

      ctx.fillStyle = "rgba(226, 232, 240, 0.75)";
      ctx.font = `700 ${Math.max(8, Math.round(w * 0.2))}px ui-monospace, SFMono-Regular, Menlo, monospace`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(label, x, badgeY + badgeH * 0.52);

      ctx.restore();
    };

    const drawFileIcon = (cx: number, cy: number, r: number) => {
      ctx.save();
      const w = r * 0.82;
      const h = r * 1.02;
      const fold = w * 0.34;
      const left = cx - w / 2;
      const top = cy - h / 2;

      ctx.beginPath();
      ctx.moveTo(left + 3, top);
      ctx.lineTo(left + w - fold, top);
      ctx.lineTo(left + w, top + fold);
      ctx.lineTo(left + w, top + h - 3);
      ctx.quadraticCurveTo(left + w, top + h, left + w - 3, top + h);
      ctx.lineTo(left + 3, top + h);
      ctx.quadraticCurveTo(left, top + h, left, top + h - 3);
      ctx.lineTo(left, top + 3);
      ctx.quadraticCurveTo(left, top, left + 3, top);
      ctx.closePath();

      ctx.fillStyle = "rgba(255, 138, 43, 0.16)";
      ctx.fill();
      ctx.strokeStyle = "#fb923c";
      ctx.lineWidth = 1.8;
      ctx.stroke();

      // Fold corner
      ctx.beginPath();
      ctx.moveTo(left + w - fold, top);
      ctx.lineTo(left + w - fold, top + fold);
      ctx.lineTo(left + w, top + fold);
      ctx.strokeStyle = "rgba(251, 146, 60, 0.85)";
      ctx.lineWidth = 1.4;
      ctx.stroke();

      // Image mountain + sun glyph inside file
      ctx.beginPath();
      ctx.arc(left + w * 0.35, top + h * 0.48, r * 0.08, 0, Math.PI * 2);
      ctx.fillStyle = "#fdba74";
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(left + w * 0.18, top + h * 0.78);
      ctx.lineTo(left + w * 0.44, top + h * 0.56);
      ctx.lineTo(left + w * 0.62, top + h * 0.7);
      ctx.lineTo(left + w * 0.74, top + h * 0.6);
      ctx.lineTo(left + w * 0.85, top + h * 0.78);
      ctx.closePath();
      ctx.fillStyle = "rgba(251, 146, 60, 0.8)";
      ctx.fill();
      ctx.restore();
    };

    const drawVerifiedIcon = (cx: number, cy: number, r: number) => {
      ctx.save();
      createShieldPath(ctx, cx, cy, r * 0.92, r * 1.06);
      ctx.fillStyle = "rgba(16, 185, 129, 0.18)";
      ctx.fill();
      ctx.strokeStyle = "#34d399";
      ctx.lineWidth = 1.9;
      ctx.stroke();

      // Crisp checkmark
      ctx.beginPath();
      ctx.moveTo(cx - r * 0.22, cy + r * 0.02);
      ctx.lineTo(cx - r * 0.05, cy + r * 0.2);
      ctx.lineTo(cx + r * 0.25, cy - r * 0.15);
      ctx.strokeStyle = "#6ee7b7";
      ctx.lineWidth = 2.2;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.stroke();
      ctx.restore();
    };

    const drawPadlock = (cx: number, cy: number, scale: number, pulse: number) => {
      ctx.save();
      const plateSize = 62 * scale;
      const plateX = cx - plateSize / 2;
      const plateY = cy - plateSize / 2;

      // Subtle emerald backlight behind plate
      const glow = ctx.createRadialGradient(cx, cy, 4, cx, cy, plateSize * 0.95);
      glow.addColorStop(0, `rgba(16, 185, 129, ${0.32 + pulse * 0.28})`);
      glow.addColorStop(1, "rgba(16, 185, 129, 0)");
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(cx, cy, plateSize * 0.95, 0, Math.PI * 2);
      ctx.fill();

      // Anodized optical badge plate
      const plateGrad = ctx.createLinearGradient(plateX, plateY, plateX + plateSize, plateY + plateSize);
      plateGrad.addColorStop(0, "#1c2330");
      plateGrad.addColorStop(1, "#0d1118");
      drawRoundedRect(ctx, plateX, plateY, plateSize, plateSize, 16 * scale);
      ctx.fillStyle = plateGrad;
      ctx.fill();

      ctx.strokeStyle = `rgba(52, 211, 153, ${0.55 + pulse * 0.45})`;
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Inner hairline bevel
      drawRoundedRect(ctx, plateX + 3, plateY + 3, plateSize - 6, plateSize - 6, 13 * scale);
      ctx.strokeStyle = "rgba(255, 255, 255, 0.09)";
      ctx.lineWidth = 1;
      ctx.stroke();

      // Lock shackle
      const lockW = 26 * scale;
      const lockH = 21 * scale;
      const shackleR = 8.5 * scale;
      ctx.beginPath();
      ctx.arc(cx, cy - 5 * scale, shackleR, Math.PI, 0, false);
      ctx.lineTo(cx + shackleR, cy + 1 * scale);
      ctx.moveTo(cx - shackleR, cy - 5 * scale);
      ctx.lineTo(cx - shackleR, cy + 1 * scale);
      ctx.strokeStyle = "#e2e8f0";
      ctx.lineWidth = 3.2 * scale;
      ctx.lineCap = "round";
      ctx.stroke();

      // Lock body
      const bodyGrad = ctx.createLinearGradient(cx, cy - 1 * scale, cx, cy + lockH);
      bodyGrad.addColorStop(0, "#f8fafc");
      bodyGrad.addColorStop(1, "#cbd5e1");
      drawRoundedRect(ctx, cx - lockW / 2, cy - 1 * scale, lockW, lockH, 5.5 * scale);
      ctx.fillStyle = bodyGrad;
      ctx.fill();

      // Keyhole
      ctx.fillStyle = "#0c0e12";
      ctx.beginPath();
      ctx.arc(cx, cy + 7.5 * scale, 2.7 * scale, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(cx - 1.5 * scale, cy + 8.5 * scale);
      ctx.lineTo(cx + 1.5 * scale, cy + 8.5 * scale);
      ctx.lineTo(cx + 2.3 * scale, cy + 14.5 * scale);
      ctx.lineTo(cx - 2.3 * scale, cy + 14.5 * scale);
      ctx.closePath();
      ctx.fill();

      ctx.restore();
    };

    const drawFrame = (t: number, dt: number) => {
      ctx.save();
      ctx.scale(dpr, dpr);

      // Smooth pointer parallax interpolation
      sim.smoothPointerX += (sim.pointerX - sim.smoothPointerX) * Math.min(1, dt * 5 || 1);
      sim.smoothPointerY += (sim.pointerY - sim.smoothPointerY) * Math.min(1, dt * 5 || 1);
      const px = sim.smoothPointerX;
      const py = sim.smoothPointerY;

      const s = Math.max(0.66, Math.min(1.16, Math.min(width, height) / 480));
      const cx = width * 0.5;

      // Clear background with deep obsidian darkroom gradient
      const bgGrad = ctx.createRadialGradient(
        cx,
        height * 0.66,
        20,
        cx,
        height * 0.52,
        Math.max(width, height) * 0.72
      );
      bgGrad.addColorStop(0, "#0f1c1b");
      bgGrad.addColorStop(0.42, "#0c1017");
      bgGrad.addColorStop(1, "#080a0f");
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      // Subtle upper crimson ambient halo behind blocked cloud zone
      const redHalo = ctx.createRadialGradient(
        cx,
        height * 0.22,
        10,
        cx,
        height * 0.24,
        width * 0.42
      );
      redHalo.addColorStop(0, `rgba(239, 68, 68, ${0.13 + sim.barrierFlash * 0.14})`);
      redHalo.addColorStop(1, "rgba(239, 68, 68, 0)");
      ctx.fillStyle = redHalo;
      ctx.fillRect(0, 0, width, height * 0.5);

      // Precision Swiss optical drafting grid
      const gridStep = 28 * s;
      ctx.strokeStyle = "rgba(255, 255, 255, 0.032)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let gx = (cx % gridStep); gx < width; gx += gridStep) {
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, height);
      }
      for (let gy = (height * 0.5) % gridStep; gy < height; gy += gridStep) {
        ctx.moveTo(0, gy);
        ctx.lineTo(width, gy);
      }
      ctx.stroke();

      // Anchor coordinates
      const cloudY = height * 0.228 + py * -3;
      const barrierY = height * 0.395 + py * -1.5;
      const coreY = height * 0.662 + py * 3.5;
      const coreX = cx + px * 4.5;
      const leftNodeX = width * 0.145 + px * 2.5;
      const rightNodeX = width * 0.855 + px * 2.5;
      const serverSpacing = Math.min(width * 0.205, 88 * s);
      const serverXs = [
        cx - serverSpacing + px * -3.5,
        cx + px * -3.5,
        cx + serverSpacing + px * -3.5,
      ];

      // =====================================================
      // 1. UPPER ZONE: THIRD-PARTY CLOUD SERVERS (SEVERED)
      // =====================================================
      // Cloud pedestal base
      ctx.save();
      const cloudDiscGrad = ctx.createLinearGradient(cx - 110 * s, cloudY + 34 * s, cx + 110 * s, cloudY + 34 * s);
      cloudDiscGrad.addColorStop(0, "rgba(239, 68, 68, 0.05)");
      cloudDiscGrad.addColorStop(0.5, "rgba(239, 68, 68, 0.22)");
      cloudDiscGrad.addColorStop(1, "rgba(239, 68, 68, 0.05)");
      ctx.fillStyle = cloudDiscGrad;
      ctx.beginPath();
      ctx.ellipse(cx + px * -3.5, cloudY + 36 * s, 128 * s, 16 * s, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "rgba(239, 68, 68, 0.32)";
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.restore();

      // Three external cloud server racks
      drawServerRack(serverXs[0], cloudY + 3 * s, 50 * s, 64 * s, "AWS", "#f59e0b", t, 0);
      drawServerRack(serverXs[1], cloudY - 5 * s, 54 * s, 74 * s, "GCP", "#38bdf8", t, 1);
      drawServerRack(serverXs[2], cloudY + 3 * s, 50 * s, 64 * s, "AZURE", "#60a5fa", t, 2);

      // Animated Crimson Severed Cross (X) over cloud servers
      ctx.save();
      const crossHalfW = 76 * s;
      const crossHalfH = 42 * s;
      const crossCenterX = cx + px * -3.5;
      const crossCenterY = cloudY + 1 * s;
      const crossAlpha = 0.72 + 0.16 * Math.sin(t * 2.4) + sim.barrierFlash * 0.2;

      ctx.shadowColor = "rgba(239, 68, 68, 0.85)";
      ctx.shadowBlur = 14 * s;
      ctx.strokeStyle = `rgba(248, 113, 113, ${Math.min(1, crossAlpha)})`;
      ctx.lineWidth = 2.6 * s;
      ctx.lineCap = "round";

      ctx.beginPath();
      ctx.moveTo(crossCenterX - crossHalfW, crossCenterY - crossHalfH);
      ctx.lineTo(crossCenterX + crossHalfW, crossCenterY + crossHalfH);
      ctx.moveTo(crossCenterX + crossHalfW, crossCenterY - crossHalfH);
      ctx.lineTo(crossCenterX - crossHalfW, crossCenterY + crossHalfH);
      ctx.stroke();
      ctx.restore();

      // =====================================================
      // 2. AIR-GAP FIREWALL BARRIER ARC
      // =====================================================
      ctx.save();
      const barrierLeft = width * 0.08;
      const barrierRight = width * 0.92;
      const barrierCtrlY = barrierY - 22 * s;

      // Soft crimson glow band along barrier
      ctx.beginPath();
      ctx.moveTo(barrierLeft, barrierY + 14 * s);
      ctx.quadraticCurveTo(cx, barrierCtrlY, barrierRight, barrierY + 14 * s);
      ctx.strokeStyle = `rgba(239, 68, 68, ${0.14 + sim.barrierFlash * 0.25})`;
      ctx.lineWidth = 10 * s;
      ctx.stroke();

      // Crisp animated dashed crimson line
      ctx.beginPath();
      ctx.setLineDash([6 * s, 6 * s]);
      ctx.lineDashOffset = -t * 16;
      ctx.moveTo(barrierLeft, barrierY + 14 * s);
      ctx.quadraticCurveTo(cx, barrierCtrlY, barrierRight, barrierY + 14 * s);
      ctx.strokeStyle = `rgba(248, 113, 113, ${0.62 + sim.barrierFlash * 0.38})`;
      ctx.lineWidth = 1.6 * s;
      ctx.stroke();
      ctx.setLineDash([]);

      // Center Air-Gap status pill on the barrier apex
      const pillText = isEs ? "✕ CERO SUBIDAS A LA NUBE" : "✕ ZERO CLOUD UPLINK";
      ctx.font = `700 ${Math.max(9, Math.round(10 * s))}px ui-monospace, SFMono-Regular, Menlo, monospace`;
      const pillTextW = ctx.measureText(pillText).width;
      const pillW = pillTextW + 20 * s;
      const pillH = 22 * s;
      const pillX = cx - pillW / 2;
      const pillY = barrierY - 12 * s - pillH / 2;

      drawRoundedRect(ctx, pillX, pillY, pillW, pillH, pillH / 2);
      ctx.fillStyle = "#160c10";
      ctx.fill();
      ctx.strokeStyle = `rgba(248, 113, 113, ${0.55 + sim.barrierFlash * 0.45})`;
      ctx.lineWidth = 1.1;
      ctx.stroke();

      ctx.fillStyle = "#fca5a5";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(pillText, cx, pillY + pillH / 2 + 0.5);
      ctx.restore();

      // =====================================================
      // 3. HORIZONTAL LOCAL CONDUITS (LEFT -> CORE -> RIGHT)
      // =====================================================
      const nodeRadius = 31 * s;
      const shieldW = 132 * s;
      const shieldH = 152 * s;
      const leftStartX = leftNodeX + nodeRadius + 6 * s;
      const leftEndX = coreX - shieldW * 0.54;
      const rightStartX = coreX + shieldW * 0.54;
      const rightEndX = rightNodeX - nodeRadius - 6 * s;

      const drawConduit = (
        x1: number,
        x2: number,
        y: number,
        colorRgb: string,
        chevronOffset: number
      ) => {
        ctx.save();
        // Outer glow corridor
        const grad = ctx.createLinearGradient(x1, y, x2, y);
        grad.addColorStop(0, `rgba(${colorRgb}, 0.08)`);
        grad.addColorStop(0.5, `rgba(${colorRgb}, 0.22)`);
        grad.addColorStop(1, `rgba(${colorRgb}, 0.08)`);
        ctx.fillStyle = grad;
        ctx.fillRect(x1, y - 9 * s, Math.max(0, x2 - x1), 18 * s);

        // Top & bottom hairline rails
        ctx.strokeStyle = `rgba(${colorRgb}, 0.34)`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(x1, y - 9 * s);
        ctx.lineTo(x2, y - 9 * s);
        ctx.moveTo(x1, y + 9 * s);
        ctx.lineTo(x2, y + 9 * s);
        ctx.stroke();

        // Center dotted trace
        ctx.strokeStyle = `rgba(${colorRgb}, 0.45)`;
        ctx.setLineDash([3 * s, 5 * s]);
        ctx.lineDashOffset = -t * 28;
        ctx.beginPath();
        ctx.moveTo(x1, y);
        ctx.lineTo(x2, y);
        ctx.stroke();
        ctx.setLineDash([]);

        // Animated directional chevrons
        const span = x2 - x1;
        if (span > 16) {
          const step = 18 * s;
          const count = Math.max(2, Math.floor(span / step));
          for (let i = 0; i < count; i++) {
            const frac = ((i / count) + chevronOffset) % 1;
            const chX = x1 + frac * span;
            const edgeFade = Math.sin(frac * Math.PI);
            ctx.strokeStyle = `rgba(${colorRgb}, ${0.65 * edgeFade})`;
            ctx.lineWidth = 1.5 * s;
            ctx.lineCap = "round";
            ctx.lineJoin = "round";
            ctx.beginPath();
            ctx.moveTo(chX - 3.5 * s, y - 4 * s);
            ctx.lineTo(chX + 1.5 * s, y);
            ctx.lineTo(chX - 3.5 * s, y + 4 * s);
            ctx.stroke();
          }
        }
        ctx.restore();
      };

      drawConduit(leftStartX, leftEndX, coreY, "251, 146, 60", (t * 0.45) % 1);
      drawConduit(rightStartX, rightEndX, coreY, "52, 211, 153", (t * 0.45) % 1);

      // =====================================================
      // 4. LOCAL SANDBOX SHIELD PEDESTAL & OPTICAL RINGS
      // =====================================================
      ctx.save();
      const baseY = coreY + shieldH * 0.56;

      // Ground emerald radiance
      const floorGlow = ctx.createRadialGradient(coreX, baseY, 6, coreX, baseY, 125 * s);
      floorGlow.addColorStop(0, `rgba(16, 185, 129, ${0.32 + sim.shieldPulse * 0.18})`);
      floorGlow.addColorStop(0.55, "rgba(16, 185, 129, 0.08)");
      floorGlow.addColorStop(1, "rgba(16, 185, 129, 0)");
      ctx.fillStyle = floorGlow;
      ctx.beginPath();
      ctx.ellipse(coreX, baseY, 125 * s, 28 * s, 0, 0, Math.PI * 2);
      ctx.fill();

      // Concentric glowing holographic rings
      for (let i = 0; i < 2; i++) {
        const rx = (72 + i * 24) * s;
        const ry = (13 + i * 5) * s;
        ctx.strokeStyle = i === 0 ? "rgba(52, 211, 153, 0.65)" : "rgba(52, 211, 153, 0.28)";
        ctx.lineWidth = i === 0 ? 1.6 * s : 1.1 * s;
        ctx.beginPath();
        ctx.ellipse(coreX, baseY - i * 2 * s, rx, ry, 0, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Rotating precision optical calibration ring around shield
      ctx.save();
      ctx.translate(coreX, coreY);
      ctx.rotate(t * 0.22);
      ctx.strokeStyle = "rgba(52, 211, 153, 0.22)";
      ctx.lineWidth = 1.2 * s;
      ctx.setLineDash([12 * s, 10 * s, 4 * s, 10 * s]);
      ctx.beginPath();
      ctx.arc(0, 0, 88 * s, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();

      ctx.save();
      ctx.translate(coreX, coreY);
      ctx.rotate(-t * 0.16);
      ctx.strokeStyle = "rgba(30, 64, 255, 0.24)";
      ctx.lineWidth = 1 * s;
      ctx.setLineDash([5 * s, 16 * s]);
      ctx.beginPath();
      ctx.arc(0, 0, 96 * s, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();

      ctx.restore();

      // =====================================================
      // 5. CENTER SANDBOX SHIELD + WASM NEURAL MESH + PADLOCK
      // =====================================================
      ctx.save();
      createShieldPath(ctx, coreX, coreY, shieldW, shieldH);

      // Shield obsidian-emerald glass fill
      const shieldGrad = ctx.createLinearGradient(
        coreX,
        coreY - shieldH * 0.52,
        coreX,
        coreY + shieldH * 0.52
      );
      shieldGrad.addColorStop(0, "#102b24");
      shieldGrad.addColorStop(0.5, "#0a1c19");
      shieldGrad.addColorStop(1, "#071312");
      ctx.fillStyle = shieldGrad;
      ctx.fill();

      // Clip interior for neural mesh & optical scanline
      ctx.save();
      ctx.clip();

      // Internal WASM neural constellation
      const nodeCoords = NEURAL_NODES.map((n) => ({
        x: coreX + n.nx * shieldW * 0.44,
        y: coreY + n.ny * shieldH * 0.44,
        glow: 0.4 + 0.6 * (0.5 + 0.5 * Math.sin(t * 2.2 + n.phase)),
      }));

      ctx.lineWidth = 0.9 * s;
      for (const [a, b] of NEURAL_EDGES) {
        const na = nodeCoords[a];
        const nb = nodeCoords[b];
        const edgeAlpha = 0.16 + sim.shieldPulse * 0.22 + ((na.glow + nb.glow) * 0.08);
        ctx.strokeStyle = `rgba(52, 211, 153, ${edgeAlpha})`;
        ctx.beginPath();
        ctx.moveTo(na.x, na.y);
        ctx.lineTo(nb.x, nb.y);
        ctx.stroke();
      }

      for (const nc of nodeCoords) {
        ctx.fillStyle = `rgba(110, 231, 183, ${0.35 + nc.glow * 0.5 + sim.shieldPulse * 0.25})`;
        ctx.beginPath();
        ctx.arc(nc.x, nc.y, 2.1 * s, 0, Math.PI * 2);
        ctx.fill();
      }

      // Sweeping optical WASM scanline inside shield
      const scanCycle = (t * 0.42) % 1;
      const scanY = coreY - shieldH * 0.52 + scanCycle * shieldH * 1.04;
      const scanGrad = ctx.createLinearGradient(coreX, scanY - 18 * s, coreX, scanY + 4 * s);
      scanGrad.addColorStop(0, "rgba(52, 211, 153, 0)");
      scanGrad.addColorStop(0.82, "rgba(52, 211, 153, 0.16)");
      scanGrad.addColorStop(1, "rgba(110, 231, 183, 0.55)");
      ctx.fillStyle = scanGrad;
      ctx.fillRect(coreX - shieldW * 0.55, scanY - 18 * s, shieldW * 1.1, 22 * s);

      ctx.restore();

      // Shield luminous perimeter stroke
      ctx.shadowColor = "rgba(16, 185, 129, 0.65)";
      ctx.shadowBlur = (14 + sim.shieldPulse * 12) * s;
      ctx.strokeStyle = `rgba(52, 211, 153, ${0.82 + sim.shieldPulse * 0.18})`;
      ctx.lineWidth = 2.4 * s;
      ctx.stroke();

      // Subtle inner rim
      ctx.shadowBlur = 0;
      createShieldPath(ctx, coreX, coreY, shieldW - 10 * s, shieldH - 10 * s);
      ctx.strokeStyle = "rgba(167, 243, 208, 0.22)";
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.restore();

      // Padlock emblem centered inside shield
      drawPadlock(coreX, coreY - 2 * s, s, sim.shieldPulse);

      // Shield bottom label
      ctx.save();
      ctx.font = `700 ${Math.max(8, Math.round(9.5 * s))}px ui-monospace, SFMono-Regular, Menlo, monospace`;
      ctx.fillStyle = "rgba(110, 231, 183, 0.92)";
      ctx.textAlign = "center";
      ctx.fillText(
        isEs ? "SANDBOX WASM · RAM LOCAL" : "WASM SANDBOX · LOCAL RAM",
        coreX,
        baseY + 26 * s
      );
      ctx.restore();

      // =====================================================
      // 6. LEFT INPUT NODE & RIGHT VERIFIED OUTPUT NODE
      // =====================================================
      const drawEndpointNode = (
        nx: number,
        ny: number,
        rgb: string,
        label: string,
        sublabel: string,
        pulse: number,
        renderIcon: () => void
      ) => {
        ctx.save();
        // Outer ambient glow
        const g = ctx.createRadialGradient(nx, ny, 4, nx, ny, nodeRadius * 1.8);
        g.addColorStop(0, `rgba(${rgb}, ${0.26 + pulse * 0.25})`);
        g.addColorStop(1, `rgba(${rgb}, 0)`);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(nx, ny, nodeRadius * 1.8, 0, Math.PI * 2);
        ctx.fill();

        // Subtle pulse ring
        if (pulse > 0.02) {
          ctx.strokeStyle = `rgba(${rgb}, ${pulse * 0.65})`;
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.arc(nx, ny, nodeRadius * (1 + (1 - pulse) * 0.55), 0, Math.PI * 2);
          ctx.stroke();
        }

        // Main circular chassis
        const bodyGrad = ctx.createLinearGradient(nx - nodeRadius, ny - nodeRadius, nx + nodeRadius, ny + nodeRadius);
        bodyGrad.addColorStop(0, "#171c26");
        bodyGrad.addColorStop(1, "#0b0e14");
        ctx.fillStyle = bodyGrad;
        ctx.beginPath();
        ctx.arc(nx, ny, nodeRadius, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = `rgba(${rgb}, ${0.68 + pulse * 0.32})`;
        ctx.lineWidth = 2 * s;
        ctx.stroke();

        renderIcon();

        // Labels below node
        ctx.font = `700 ${Math.max(8, Math.round(9.5 * s))}px ui-monospace, SFMono-Regular, Menlo, monospace`;
        ctx.fillStyle = `rgba(${rgb}, 0.95)`;
        ctx.textAlign = "center";
        ctx.fillText(label, nx, ny + nodeRadius + 16 * s);

        ctx.font = `500 ${Math.max(7.5, Math.round(8.5 * s))}px ui-monospace, SFMono-Regular, Menlo, monospace`;
        ctx.fillStyle = "rgba(148, 163, 184, 0.8)";
        ctx.fillText(sublabel, nx, ny + nodeRadius + 28 * s);
        ctx.restore();
      };

      drawEndpointNode(
        leftNodeX,
        coreY,
        "251, 146, 60",
        isEs ? "ORIGINAL" : "RAW FILE",
        "IMG.RAW",
        sim.leftNodePulse,
        () => drawFileIcon(leftNodeX, coreY, nodeRadius * 0.92)
      );

      drawEndpointNode(
        rightNodeX,
        coreY,
        "52, 211, 153",
        isEs ? "SALIDA" : "LOCAL OUT",
        isEs ? "VERIFICADO" : "VERIFIED",
        sim.rightNodePulse,
        () => drawVerifiedIcon(rightNodeX, coreY, nodeRadius * 0.92)
      );

      // =====================================================
      // 7. ANIMATED LOCAL DATA PACKETS (AMBER -> EMERALD)
      // =====================================================
      for (const pkt of sim.packets) {
        if (pkt.progress < 0) continue;

        if (pkt.phase === "inbound") {
          const x = leftStartX + (leftEndX - leftStartX) * pkt.progress;
          const y = coreY + pkt.yOffset * s;
          ctx.save();
          // Trail
          const trailGrad = ctx.createLinearGradient(x - 24 * s, y, x, y);
          trailGrad.addColorStop(0, "rgba(251, 146, 60, 0)");
          trailGrad.addColorStop(1, "rgba(251, 146, 60, 0.78)");
          ctx.strokeStyle = trailGrad;
          ctx.lineWidth = 3 * s * pkt.size;
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(Math.max(leftStartX, x - 24 * s), y);
          ctx.lineTo(x, y);
          ctx.stroke();

          // Luminous packet core
          ctx.shadowColor = "#fb923c";
          ctx.shadowBlur = 10 * s;
          ctx.fillStyle = "#ffedd5";
          ctx.beginPath();
          ctx.arc(x, y, 3.6 * s * pkt.size, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        } else if (pkt.phase === "outbound") {
          const x = rightStartX + (rightEndX - rightStartX) * pkt.progress;
          const y = coreY + pkt.yOffset * s;
          ctx.save();
          const trailGrad = ctx.createLinearGradient(x - 26 * s, y, x, y);
          trailGrad.addColorStop(0, "rgba(52, 211, 153, 0)");
          trailGrad.addColorStop(1, "rgba(52, 211, 153, 0.85)");
          ctx.strokeStyle = trailGrad;
          ctx.lineWidth = 3 * s * pkt.size;
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(Math.max(rightStartX, x - 26 * s), y);
          ctx.lineTo(x, y);
          ctx.stroke();

          ctx.shadowColor = "#34d399";
          ctx.shadowBlur = 10 * s;
          ctx.fillStyle = "#ecfdf5";
          ctx.beginPath();
          ctx.arc(x, y, 3.6 * s * pkt.size, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }

      // =====================================================
      // 8. BLOCKED CLOUD UPLOAD PROBES (DEFLECTED AT AIR-GAP)
      // =====================================================
      for (const probe of sim.probes) {
        const targetX = serverXs[probe.targetServerIdx] ?? cx;
        const startX = coreX;
        const startY = coreY - shieldH * 0.5;
        // Exact point on the quadratic air-gap barrier curve corresponding to normalized u
        const u = Math.max(0.15, Math.min(0.85, (targetX - barrierLeft) / (barrierRight - barrierLeft)));
        const inv = 1 - u;
        const hitX = inv * inv * barrierLeft + 2 * inv * u * cx + u * u * barrierRight;
        const hitY =
          inv * inv * (barrierY + 14 * s) +
          2 * inv * u * barrierCtrlY +
          u * u * (barrierY + 14 * s) +
          5 * s;

        probe.impactX = hitX;
        probe.impactY = hitY;

        if (probe.state === "rising") {
          const pxPos = startX + (hitX - startX) * probe.progress;
          const pyPos = startY + (hitY - startY) * probe.progress;

          ctx.save();
          // Faint dashed attempt vector
          ctx.strokeStyle = "rgba(248, 113, 113, 0.22)";
          ctx.setLineDash([3 * s, 4 * s]);
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(startX, startY);
          ctx.lineTo(pxPos, pyPos);
          ctx.stroke();
          ctx.setLineDash([]);

          // Rising probe dot
          ctx.shadowColor = "#ef4444";
          ctx.shadowBlur = 10 * s;
          ctx.fillStyle = "#fca5a5";
          ctx.beginPath();
          ctx.arc(pxPos, pyPos, 3.4 * s, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        } else {
          // Deflected floating tag ("BLOCKED · 0 B")
          const alpha = Math.max(0, 1 - probe.deflectTime);
          const floatY = hitY + 14 * s + probe.deflectTime * 14 * s;
          const tagText = isEs ? "BLOQUEADO · 0 B" : "BLOCKED · 0 B";
          ctx.save();
          ctx.globalAlpha = alpha;
          ctx.font = `700 ${Math.max(8, Math.round(9 * s))}px ui-monospace, SFMono-Regular, Menlo, monospace`;
          const tw = ctx.measureText(tagText).width;
          drawRoundedRect(ctx, hitX - tw / 2 - 6 * s, floatY - 8 * s, tw + 12 * s, 16 * s, 4 * s);
          ctx.fillStyle = "rgba(16, 10, 14, 0.85)";
          ctx.fill();
          ctx.strokeStyle = "rgba(248, 113, 113, 0.45)";
          ctx.lineWidth = 0.8;
          ctx.stroke();
          ctx.fillStyle = "#fecaca";
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText(tagText, hitX, floatY + 0.5);
          ctx.restore();
        }
      }

      // =====================================================
      // 9. RIPPLES & DEFLECTION SPARKS
      // =====================================================
      for (const r of sim.ripples) {
        ctx.save();
        ctx.strokeStyle = r.color.replace("ALPHA", r.alpha.toFixed(3));
        ctx.lineWidth = 1.6 * s;
        ctx.beginPath();
        ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      for (const sp of sim.sparks) {
        ctx.save();
        ctx.fillStyle = sp.color.replace("ALPHA", Math.max(0, sp.life).toFixed(3));
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, sp.size * s, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      ctx.restore();
    };

    const stepSimulation = (t: number, dt: number) => {
      const s = Math.max(0.66, Math.min(1.16, Math.min(width, height) / 480));
      const cx = width * 0.5;
      const coreX = cx + sim.smoothPointerX * 4.5;
      const coreY = height * 0.662 + sim.smoothPointerY * 3.5;
      const rightNodeX = width * 0.855 + sim.smoothPointerX * 2.5;

      // Decay pulses
      sim.barrierFlash = Math.max(0, sim.barrierFlash - dt * 1.8);
      sim.shieldPulse = Math.max(0, sim.shieldPulse - dt * 1.4);
      sim.leftNodePulse = Math.max(0, sim.leftNodePulse - dt * 1.6);
      sim.rightNodePulse = Math.max(0, sim.rightNodePulse - dt * 1.6);

      // Periodic local packet spawn
      if (t - sim.lastPacketSpawn > 1.35) {
        sim.lastPacketSpawn = t;
        sim.leftNodePulse = 0.85;
        sim.packets.push({
          id: sim.nextId++,
          phase: "inbound",
          progress: 0,
          speed: 0.42 + Math.random() * 0.08,
          size: 0.9 + Math.random() * 0.25,
          yOffset: (Math.random() - 0.5) * 9,
        });
      }

      // Periodic blocked cloud probe spawn
      if (t - sim.lastProbeSpawn > 3.1) {
        sim.lastProbeSpawn = t;
        sim.probes.push({
          id: sim.nextId++,
          targetServerIdx: Math.floor(Math.random() * 3),
          progress: 0,
          state: "rising",
          deflectTime: 0,
          impactX: 0,
          impactY: 0,
        });
      }

      // Update flow packets
      for (let i = sim.packets.length - 1; i >= 0; i--) {
        const pkt = sim.packets[i];
        pkt.progress += dt * pkt.speed;

        if (pkt.phase === "inbound" && pkt.progress >= 1) {
          pkt.phase = "processing";
          pkt.progress = 0;
          pkt.speed = 2.1; // short processing beat inside WASM shield
          sim.shieldPulse = 1;
          sim.ripples.push({
            x: coreX,
            y: coreY,
            radius: 18 * s,
            maxRadius: 72 * s,
            color: "rgba(52, 211, 153, ALPHA)",
            alpha: 0.65,
          });
        } else if (pkt.phase === "processing" && pkt.progress >= 1) {
          pkt.phase = "outbound";
          pkt.progress = 0;
          pkt.speed = 0.48;
        } else if (pkt.phase === "outbound" && pkt.progress >= 1) {
          sim.rightNodePulse = 1;
          sim.ripples.push({
            x: rightNodeX,
            y: coreY,
            radius: 26 * s,
            maxRadius: 54 * s,
            color: "rgba(52, 211, 153, ALPHA)",
            alpha: 0.72,
          });
          sim.packets.splice(i, 1);
          setProcessedCount((c) => (c >= 999 ? 1 : c + 1));
        }
      }

      // Update blocked probes
      for (let i = sim.probes.length - 1; i >= 0; i--) {
        const probe = sim.probes[i];
        if (probe.state === "rising") {
          probe.progress += dt * 1.15;
          if (probe.progress >= 1) {
            probe.progress = 1;
            probe.state = "deflected";
            probe.deflectTime = 0;
            sim.barrierFlash = 1;
            setBlockedCount((c) => (c >= 999 ? 1 : c + 1));

            // Impact ripple + deflection sparks
            sim.ripples.push({
              x: probe.impactX,
              y: probe.impactY,
              radius: 4 * s,
              maxRadius: 34 * s,
              color: "rgba(248, 113, 113, ALPHA)",
              alpha: 0.9,
            });
            for (let k = 0; k < 7; k++) {
              const angle = Math.PI * 0.15 + Math.random() * Math.PI * 0.7;
              const spd = 28 + Math.random() * 55;
              sim.sparks.push({
                x: probe.impactX,
                y: probe.impactY,
                vx: Math.cos(angle) * spd * (Math.random() > 0.5 ? 1 : -1),
                vy: Math.abs(Math.sin(angle) * spd) * 0.8,
                life: 1,
                color: "rgba(252, 165, 165, ALPHA)",
                size: 1.5 + Math.random() * 1.5,
              });
            }
          }
        } else {
          probe.deflectTime += dt * 0.9;
          if (probe.deflectTime >= 1) {
            sim.probes.splice(i, 1);
          }
        }
      }

      // Update ripples
      for (let i = sim.ripples.length - 1; i >= 0; i--) {
        const r = sim.ripples[i];
        r.radius += (r.maxRadius - r.radius) * Math.min(1, dt * 4.5);
        r.alpha -= dt * 1.15;
        if (r.alpha <= 0.01) {
          sim.ripples.splice(i, 1);
        }
      }

      // Update sparks
      for (let i = sim.sparks.length - 1; i >= 0; i--) {
        const sp = sim.sparks[i];
        sp.x += sp.vx * dt;
        sp.y += sp.vy * dt;
        sp.vy += 85 * dt;
        sp.life -= dt * 1.8;
        if (sp.life <= 0) {
          sim.sparks.splice(i, 1);
        }
      }
    };

    let rafId = 0;
    let isLoopRunning = false;
    let lastTs = performance.now();
    let elapsed = 0;

    const startLoop = () => {
      if (isLoopRunning || !sim.isVisible || sim.reducedMotion || document.hidden) return;
      isLoopRunning = true;
      lastTs = performance.now();
      rafId = requestAnimationFrame(loop);
    };

    const stopLoop = () => {
      if (!isLoopRunning) return;
      isLoopRunning = false;
      cancelAnimationFrame(rafId);
      rafId = 0;
    };

    const loop = (now: number) => {
      if (!sim.isVisible || sim.reducedMotion || document.hidden) {
        stopLoop();
        return;
      }
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTs) / 1000));
      lastTs = now;
      elapsed += dt;

      stepSimulation(elapsed, dt);
      drawFrame(elapsed, dt);
      rafId = requestAnimationFrame(loop);
    };

    const handleMotionChange = (e: MediaQueryListEvent) => {
      sim.reducedMotion = e.matches;
      if (sim.reducedMotion) {
        stopLoop();
        drawFrame(elapsed, 0);
      } else {
        startLoop();
      }
    };
    mediaQuery.addEventListener("change", handleMotionChange);

    const handleVisibilityChange = () => {
      if (document.hidden) {
        stopLoop();
      } else {
        startLoop();
      }
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries[0]?.isIntersecting ?? false;
        sim.isVisible = visible;
        if (visible) {
          startLoop();
        } else {
          stopLoop();
        }
      },
      { threshold: 0.05 }
    );
    intersectionObserver.observe(container);

    // Draw initial crisp frame immediately
    drawFrame(0, 0);
    startLoop();

    return () => {
      stopLoop();
      cancelAnimationFrame(resizeRafId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      mediaQuery.removeEventListener("change", handleMotionChange);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [isEs]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    simulationRef.current.pointerX = Math.max(-1, Math.min(1, nx));
    simulationRef.current.pointerY = Math.max(-1, Math.min(1, ny));
  };

  const handlePointerLeave = () => {
    simulationRef.current.pointerX = 0;
    simulationRef.current.pointerY = 0;
  };

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onClick={triggerBurst}
      role="img"
      aria-label={
        ariaLabel ||
        (isEs
          ? "Animación interactiva de arquitectura local: tus archivos se procesan dentro del escudo WebAssembly en la memoria RAM de tu navegador mientras las conexiones a servidores en la nube como AWS, GCP y Azure permanecen bloqueadas con 0 bytes subidos."
          : "Interactive local-first architecture animation: your files are processed inside the browser WebAssembly sandbox shield in local RAM while connections to cloud servers such as AWS, GCP, and Azure remain blocked with 0 bytes uploaded.")
      }
      className="relative w-full max-w-full aspect-square min-h-[330px] sm:min-h-[450px] rounded-xl sm:rounded-2xl overflow-hidden bg-[#080a0f] border border-white/10 select-none cursor-pointer group"
    >
      {/* Full-bleed HiDPI Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 block w-full h-full" aria-hidden="true" />

      {/* Optical viewfinder corner markers */}
      <span
        className="pointer-events-none absolute top-3 left-3 w-3 h-3 border-t border-l border-white/25"
        aria-hidden="true"
      />
      <span
        className="pointer-events-none absolute top-3 right-3 w-3 h-3 border-t border-r border-white/25"
        aria-hidden="true"
      />
      <span
        className="pointer-events-none absolute bottom-3 left-3 w-3 h-3 border-b border-l border-white/25"
        aria-hidden="true"
      />
      <span
        className="pointer-events-none absolute bottom-3 right-3 w-3 h-3 border-b border-r border-white/25"
        aria-hidden="true"
      />

      {/* Top HUD Bar */}
      <div className="absolute top-3 inset-x-3 sm:top-3.5 sm:inset-x-4 flex flex-wrap items-center justify-between gap-1.5 sm:gap-2 pointer-events-none">
        <div className="inline-flex items-center gap-1.5 sm:gap-2 px-2 sm:px-2.5 py-1 rounded-full bg-black/65 backdrop-blur-md border border-white/10 font-mono text-[9px] sm:text-[10px] text-slate-300 tracking-wider">
          <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
          </span>
          <span>{isEs ? "AISLAMIENTO LOCAL" : "LOCAL ISOLATION"}</span>
        </div>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            triggerBurst();
          }}
          className="pointer-events-auto inline-flex items-center gap-1.5 px-2 sm:px-2.5 py-1 rounded-full bg-white/8 hover:bg-white/15 active:scale-95 text-slate-200 border border-white/15 font-mono text-[9px] sm:text-[10px] uppercase tracking-wider transition-all cursor-pointer backdrop-blur-md shrink-0"
        >
          <Play className="w-2.5 h-2.5 text-emerald-400 fill-emerald-400" aria-hidden="true" />
          <span>{isEs ? "Probar flujo" : "Test flow"}</span>
        </button>
      </div>

      {/* Bottom Live Telemetry Strip inside Canvas */}
      <div className="pointer-events-none absolute bottom-3 inset-x-3 sm:bottom-3.5 sm:inset-x-4 flex flex-wrap items-center justify-between gap-1.5 sm:gap-2 font-mono text-[9px] sm:text-[10px] tabular-nums">
        <div className="inline-flex items-center gap-1.5 sm:gap-2 px-2 sm:px-2.5 py-1 rounded-md bg-black/70 backdrop-blur-md border border-white/10 text-slate-300">
          <span className="text-emerald-400 font-semibold">
            {isEs ? "PROCESADOS" : "LOCAL OPS"}: {String(processedCount).padStart(2, "0")}
          </span>
          <span className="text-white/20">|</span>
          <span className="inline-flex items-center gap-1 text-red-300">
            <ShieldAlert className="w-3 h-3 text-red-400 shrink-0" aria-hidden="true" />
            <span>
              {isEs ? "BLOQUEADOS" : "BLOCKED"}: {String(blockedCount).padStart(2, "0")}
            </span>
          </span>
        </div>

        <div className="px-2 sm:px-2.5 py-1 rounded-md bg-emerald-950/75 backdrop-blur-md border border-emerald-400/30 text-emerald-300 font-semibold">
          NET OUT: 0 B
        </div>
      </div>
    </div>
  );
}
