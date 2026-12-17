import React, { useId } from "react";
import type {
  ClearCutLogoTheme,
  ClearCutLogoVariant,
} from "@/components/studio/clearcut-logo";

export type ClearCutSubBrandId = "photo" | "docs" | "media" | "design" | "dev";

interface SubBrandPalette {
  label: string;
  stop0: string;
  stop1: string;
  stop2: string;
  stop3: string;
  sparkle: string;
  accent: string;
  accentDark: string;
  badgeHex: string;
}

export const SUBBRAND_PALETTES: Record<ClearCutSubBrandId, SubBrandPalette> = {
  photo: {
    label: "PHOTO",
    stop0: "#b8f2ff",
    stop1: "#38bdf8",
    stop2: "#1e40ff",
    stop3: "#12267a",
    sparkle: "#7dd3fc",
    accent: "#1e40ff",
    accentDark: "#58ceff",
    badgeHex: "#1E40FF",
  },
  docs: {
    label: "DOCS",
    stop0: "#d1fae5",
    stop1: "#34d399",
    stop2: "#059669",
    stop3: "#064e3b",
    sparkle: "#6ee7b7",
    accent: "#059669",
    accentDark: "#34d399",
    badgeHex: "#059669",
  },
  media: {
    label: "MEDIA",
    stop0: "#ffedd5",
    stop1: "#fb923c",
    stop2: "#ff4d00",
    stop3: "#9a2300",
    sparkle: "#fdba74",
    accent: "#ff4d00",
    accentDark: "#fb923c",
    badgeHex: "#FF4D00",
  },
  design: {
    label: "DESIGN",
    stop0: "#f5d0fe",
    stop1: "#e879f9",
    stop2: "#7c3aed",
    stop3: "#4c1d95",
    sparkle: "#f0abfc",
    accent: "#7c3aed",
    accentDark: "#e879f9",
    badgeHex: "#7C3AED",
  },
  dev: {
    label: "DEV",
    stop0: "#cffafe",
    stop1: "#22d3ee",
    stop2: "#0f766e",
    stop3: "#115e59",
    sparkle: "#67e8f9",
    accent: "#0f766e",
    accentDark: "#22d3ee",
    badgeHex: "#0F766E",
  },
};

const CLEARCUT_WORDMARK_PATHS = (
  <>
    <path d="M37 12C37 4.5 32 0 24 0H12C4.5 0 0 4.5 0 12V30C0 37.5 4.5 42 12 42H24C32 42 37 37.5 37 30" />
    <path d="M51 -2V44.5" />
    <path d="M64 27H95V23C95 16.5 90.5 13 83 13H75C68 13 64 16.5 64 23V32C64 38.5 68 42 75 42H85C90.5 42 94 39.5 95 35.5" />
    <path d="M110 18.5C111 14.5 114.5 13 120 13H128C134.5 13 138 16.5 138 22.5V44.5" />
    <path d="M138 26.5H117C110.5 26.5 108 29.5 108 34.2C108 39 110.5 42 117 42H130C134.5 42 137 40 138 37" />
    <path d="M153 11.5V44.5" />
    <path d="M153 23C153 16 158 13 165 13H168C172.5 13 175 15.5 175.5 19.5" />
    <path d="M223 12C223 4.5 218 0 210 0H198C190.5 0 186 4.5 186 12V30C186 37.5 190.5 42 198 42H210C218 42 223 37.5 223 30" />
    <path d="M236 11.5V31.5C236 38.5 240.5 42 247.5 42H254.5C261 42 265 38.5 265 31.5V11.5" />
    <path d="M265 30V44.5" />
    <path d="M284 2V32C284 38.5 288 42 294.5 42H302" />
    <path d="M275 14H301" />
  </>
);

/**
 * Geometric vector alphabet matching STUDIO_WORDMARK_PATHS in ClearCutLogo
 * (same cap-height 0.5..19, rounded stroke geometry, and wide 21px tracking).
 */
const STUDIO_FONT_GLYPHS: Record<string, { width: number; d: string }> = {
  A: { width: 17, d: "M0 19L8.5 0.5L17 19M3.4 13.2H13.6" },
  C: {
    width: 16.5,
    d: "M16.5 4.2C14.8 1.5 12 0.2 8.8 0.2C3.6 0.2 0 4.2 0 9.75C0 15.3 3.6 19.3 8.8 19.3C12 19.3 14.8 18 16.5 15.3",
  },
  D: {
    width: 16.5,
    d: "M0 0.5H7C12.8 0.5 16.5 4 16.5 9.75C16.5 15.5 12.8 19 7 19H0Z",
  },
  E: { width: 14.5, d: "M14.5 0.5H0V19H14.5M0 9.75H12.2" },
  G: {
    width: 17.5,
    d: "M16.8 4.2C15.1 1.5 12.3 0.2 9 0.2C3.7 0.2 0 4.2 0 9.75C0 15.3 3.7 19.3 9 19.3C14 19.3 17.5 16 17.5 11V10.2H10.5",
  },
  H: { width: 16, d: "M0 0.5V19M16 0.5V19M0 9.75H16" },
  I: { width: 1, d: "M0.5 0.5V19" },
  M: { width: 19, d: "M0 19V0.5L9.5 12.2L19 0.5V19" },
  N: { width: 16, d: "M0 19V0.5L16 19V0.5" },
  O: {
    width: 19,
    d: "M9.5 0.2C15 0.2 19 4.2 19 9.75C19 15.3 15 19.3 9.5 19.3C4 19.3 0 15.3 0 9.75C0 4.2 4 0.2 9.5 0.2Z",
  },
  P: {
    width: 15.5,
    d: "M0 19V0.5H8.5C12.8 0.5 15.5 2.8 15.5 6.2C15.5 9.6 12.8 11.9 8.5 11.9H0",
  },
  S: {
    width: 15,
    d: "M14.5 3.5C14 1 11.5 0 7.5 0C3.5 0 0.5 1.8 0.5 4.8C0.5 8 3.5 8.8 7.8 9.4C12.2 10 15 11.2 15 14.2C15 17.2 12 19 7.5 19C3 19 0.5 17.4 0 14.8",
  },
  T: { width: 16, d: "M0 0.5H16M8 0.5V19" },
  V: { width: 16.5, d: "M0 0.5L8.25 19L16.5 0.5" },
};

function buildWordmarkGlyphs(word: string, letterGap = 21) {
  const letters: { x: number; d: string; key: string }[] = [];
  let cursor = 0;
  for (let i = 0; i < word.length; i++) {
    const ch = word[i];
    const glyph = STUDIO_FONT_GLYPHS[ch];
    if (!glyph) continue;
    letters.push({ x: cursor, d: glyph.d, key: `${ch}-${i}` });
    cursor += glyph.width + (i < word.length - 1 ? letterGap : 0);
  }
  return { letters, totalWidth: cursor };
}

interface ClearCutSubBrandLogoProps {
  brand: ClearCutSubBrandId;
  variant?: ClearCutLogoVariant;
  theme?: ClearCutLogoTheme;
  className?: string;
}

export function ClearCutSubBrandLogo({
  brand,
  variant = "icon",
  theme = "light",
  className = "h-12 w-auto",
}: ClearCutSubBrandLogoProps) {
  const uid = useId().replace(/:/g, "");
  const pal = SUBBRAND_PALETTES[brand];
  const isMono = theme === "mono-dark" || theme === "mono-light";
  const isDark = theme === "dark" || theme === "mono-light";

  const monoFill = theme === "mono-dark" ? "#0c0e12" : "#ffffff";
  const monoCutout = theme === "mono-dark" ? "#ffffff" : "#0c0e12";

  const wordmarkPrimary =
    theme === "dark" || theme === "mono-light"
      ? "#ffffff"
      : theme === "mono-dark"
      ? "#0c0e12"
      : "#151f6d";

  const wordmarkAccent =
    theme === "mono-light"
      ? "rgba(255,255,255,0.8)"
      : theme === "mono-dark"
      ? "rgba(12,14,18,0.72)"
      : theme === "dark"
      ? pal.accentDark
      : pal.accent;

  const surfaceFill = isMono
    ? monoCutout
    : isDark
    ? "#14171f"
    : "#ffffff";
  const primaryStroke = isMono ? monoFill : isDark ? pal.accentDark : pal.stop2;
  const secondaryStroke = isMono ? monoFill : pal.stop1;
  const collarFill = isMono ? monoFill : pal.stop3;

  /**
   * Discipline emblems seated directly onto the C paint stroke bevel (71.35, 72.27)..(89.25, 84.35).
   * - Photo, Docs, Media, Dev: upright (0°) and seated flush on the stroke bevel (zero gap).
   * - Design: Bézier pen nib angled along the stroke tangent (34°) so the C stroke tapers
   *   directly out of the nib tip and aligns with the nib's center ink slit.
   */
  const renderDisciplineEmblem = () => {
    switch (brand) {
      case "photo":
        return (
          <g>
            {/* Upright Camera Lens Barrel seated deeply into the stroke bevel (zero gap) */}
            <circle
              cx="84"
              cy="66"
              r="21"
              fill={collarFill}
              stroke={primaryStroke}
              strokeWidth="2.4"
            />
            {/* Optical focus ring marker at top of barrel */}
            <circle
              cx="84"
              cy="48.2"
              r="1.35"
              fill={isMono ? monoCutout : pal.stop0}
            />
            {/* Inner metallic lens bezel */}
            <circle
              cx="84"
              cy="66"
              r="15.2"
              fill={surfaceFill}
              stroke={secondaryStroke}
              strokeWidth="1.6"
            />
            {/* Deep optical glass chamber */}
            <circle
              cx="84"
              cy="66"
              r="11.2"
              fill={isMono ? monoFill : pal.stop3}
            />
            {/* Coated glass inner element */}
            <circle
              cx="84"
              cy="66"
              r="6.6"
              fill={isMono ? monoCutout : pal.stop2}
              fillOpacity={isMono ? "0.22" : "0.75"}
            />
            {/* Crisp curved lens glass specular reflection */}
            <path
              d="M76.6 62.8A8.2 8.2 0 0 1 86.2 58.1"
              stroke={isMono ? monoCutout : "#ffffff"}
              strokeWidth="2.4"
              strokeLinecap="round"
              fill="none"
            />
            {/* Secondary optical catchlight */}
            <circle
              cx="88.8"
              cy="70.6"
              r="1.9"
              fill={isMono ? monoCutout : "#ffffff"}
              fillOpacity={isMono ? "0.9" : "0.85"}
            />
          </g>
        );

      case "docs":
        return (
          <g>
            {/* Upright folded document sheet seated deeply into the stroke bevel (zero gap) */}
            <path
              d="M69 48C69 46.3 70.3 45 72 45H90.5L101 55.5V83C101 84.7 99.7 86 98 86H72C70.3 86 69 84.7 69 83V48Z"
              fill={surfaceFill}
              stroke={primaryStroke}
              strokeWidth="3"
              strokeLinejoin="round"
            />
            {/* Folded corner dog-ear */}
            <path
              d="M90.5 45V55.5H101"
              stroke={primaryStroke}
              strokeWidth="2.4"
              strokeLinejoin="round"
              fill="none"
            />
            {/* Clean horizontal document lines */}
            <line
              x1="75.5"
              y1="62"
              x2="93.5"
              y2="62"
              stroke={primaryStroke}
              strokeWidth="2.8"
              strokeLinecap="round"
            />
            <line
              x1="75.5"
              y1="69.5"
              x2="94.5"
              y2="69.5"
              stroke={secondaryStroke}
              strokeWidth="2.8"
              strokeLinecap="round"
            />
            <line
              x1="75.5"
              y1="77"
              x2="86.5"
              y2="77"
              stroke={primaryStroke}
              strokeWidth="2.8"
              strokeLinecap="round"
            />
            <circle cx="92.5" cy="77" r="2.3" fill={primaryStroke} />
          </g>
        );

      case "media":
        return (
          <g>
            {/* Upright cinema frame seated deeply into the stroke bevel (zero gap) */}
            <rect
              x="66"
              y="51"
              width="40"
              height="35"
              rx="8"
              fill={surfaceFill}
              stroke={primaryStroke}
              strokeWidth="3"
            />
            {/* Top & bottom film sprocket perforations */}
            <g fill={secondaryStroke}>
              <rect x="71.5" y="55.8" width="4.2" height="2.8" rx="0.8" />
              <rect x="96.3" y="55.8" width="4.2" height="2.8" rx="0.8" />
              <rect x="71.5" y="78.4" width="4.2" height="2.8" rx="0.8" />
              <rect x="96.3" y="78.4" width="4.2" height="2.8" rx="0.8" />
            </g>
            {/* Centered Play prism */}
            <path d="M81.5 61.5L94 68.5L81.5 75.5Z" fill={primaryStroke} />
          </g>
        );

      case "design":
        return (
          <g transform="translate(80.3 78.3) rotate(34)">
            {/* Dark ferrule / collar seated flush across the exact 21.6px width of the C stroke bevel */}
            <rect
              x="-11"
              y="-8"
              width="22"
              height="9.2"
              rx="2"
              fill={collarFill}
            />
            {/* Symmetrical fountain / vector pen nib pointing up-right from the collar */}
            <path
              d="M-8.8 -7.5L-13 -22.5L0 -45L13 -22.5L8.8 -7.5Z"
              fill={surfaceFill}
              stroke={primaryStroke}
              strokeWidth="3"
              strokeLinejoin="round"
            />
            {/* Centered ink slit running from the sharp tip to the breather hole */}
            <line
              x1="0"
              y1="-43.5"
              x2="0"
              y2="-26.5"
              stroke={primaryStroke}
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            {/* Centered breather hole */}
            <circle cx="0" cy="-24.5" r="3.2" fill={primaryStroke} />
          </g>
        );

      case "dev":
        return (
          <g>
            {/* Upright code terminal chip seated deeply into the stroke bevel (zero gap) */}
            <rect
              x="66"
              y="51"
              width="40"
              height="35"
              rx="8"
              fill={surfaceFill}
              stroke={primaryStroke}
              strokeWidth="3"
            />
            {/* Crisp upright </> code glyph */}
            <path
              d="M79 62.5L73 68.5L79 74.5"
              stroke={primaryStroke}
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M93 62.5L99 68.5L93 74.5"
              stroke={primaryStroke}
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <line
              x1="88.2"
              y1="61"
              x2="83.8"
              y2="76"
              stroke={secondaryStroke}
              strokeWidth="2.6"
              strokeLinecap="round"
            />
          </g>
        );
    }
  };

  const iconMark = (
    <g>
      {/* Original ClearCut Sweeping C Stroke */}
      <path
        d="M66 36C50 22 23 27 14 48C5 69 13 96 34 107C54 117 75 107 89.25 84.35L71.35 72.27C61 88 42 93 30 82C18 71 20 49 34 38C44 30 57 30 66 36Z"
        fill={isMono ? monoFill : `url(#cc-sub-sweep-${brand}-${uid})`}
      />

      {/* Luminous inner crescent highlight */}
      {!isMono && (
        <path
          d="M64 35.2C49.5 24 25.5 29.2 17 48.8C10.2 64.5 13 83.2 25.2 95.5C17.2 82.8 16.4 64.8 24.4 50.2C32.6 35.2 49.5 30.2 64 35.2Z"
          fill={`url(#cc-sub-inner-${brand}-${uid})`}
        />
      )}

      {/* Subtle deep inner shadow streak along lower-left curve (matches original ClearCutLogo) */}
      {!isMono && (
        <path
          d="M21.5 64C20.5 79.5 30.5 94 46.5 98C60.5 101.5 73.5 94.5 83.5 81.5L74 75C65.5 86.5 53 92.5 39.5 88.5C28.5 85.2 22.8 75 21.5 64Z"
          fill={pal.stop3}
          fillOpacity="0.28"
        />
      )}

      {/* Exact 7 signature sparkles centered along the medial axis of the crescent */}
      <g transform="translate(65.5 93)">
        <path
          d="M0-9.5L1.9-1.9L9.5 0L1.9 1.9L0 9.5L-1.9 1.9L-9.5 0L-1.9-1.9Z"
          fill={isMono ? monoCutout : "#ffffff"}
        />
        {!isMono && (
          <path
            d="M0-5.2L1.1-1.1L5.2 0L1.1 1.1L0 5.2L-1.1 1.1L-5.2 0L-1.1-1.1Z"
            fill={pal.sparkle}
            transform="rotate(45)"
          />
        )}
      </g>
      <path
        d="M46 94.5L47.3 99.2L52 100.5L47.3 101.8L46 106.5L44.7 101.8L40 100.5L44.7 99.2Z"
        fill={isMono ? monoCutout : pal.sparkle}
      />
      <path
        d="M29.5 88.5L30.5 92L34 93L30.5 94L29.5 97.5L28.5 94L25 93L28.5 92Z"
        fill={isMono ? monoCutout : pal.stop0}
      />
      <path
        d="M18.5 71.5L19.7 75.8L24 77L19.7 78.2L18.5 82.5L17.3 78.2L13 77L17.3 75.8Z"
        fill={isMono ? monoCutout : pal.stop0}
      />
      <path
        d="M17.5 49.5L18.5 53L22 54L18.5 55L17.5 58.5L16.5 55L13 54L16.5 53Z"
        fill={isMono ? monoCutout : "#ffffff"}
        fillOpacity={isMono ? undefined : "0.95"}
      />
      <path
        d="M30 31.5L30.8 34.4L33.7 35.2L30.8 36L30 38.9L29.2 36L26.3 35.2L29.2 34.4Z"
        fill={isMono ? monoCutout : "#ffffff"}
        fillOpacity={isMono ? undefined : "0.92"}
      />
      <path
        d="M44 26.5L44.6 28.6L46.7 29.2L44.6 29.8L44 31.9L43.4 29.8L41.3 29.2L43.4 28.6Z"
        fill={isMono ? monoCutout : "#ffffff"}
        fillOpacity={isMono ? undefined : "0.85"}
      />

      {/* Discipline emblem seated flush on the stroke bevel */}
      {renderDisciplineEmblem()}
    </g>
  );

  const defs = !isMono ? (
    <defs>
      <linearGradient
        id={`cc-sub-sweep-${brand}-${uid}`}
        x1="24"
        y1="26"
        x2="84"
        y2="92"
        gradientUnits="userSpaceOnUse"
      >
        <stop offset="0%" stopColor={pal.stop0} />
        <stop offset="28%" stopColor={pal.stop1} />
        <stop offset="68%" stopColor={pal.stop2} />
        <stop offset="100%" stopColor={pal.stop3} />
      </linearGradient>
      <linearGradient
        id={`cc-sub-inner-${brand}-${uid}`}
        x1="16"
        y1="34"
        x2="72"
        y2="92"
        gradientUnits="userSpaceOnUse"
      >
        <stop offset="0%" stopColor="#ffffff" stopOpacity="0.88" />
        <stop offset="48%" stopColor={pal.stop1} stopOpacity="0.28" />
        <stop offset="100%" stopColor={pal.stop3} stopOpacity="0" />
      </linearGradient>
    </defs>
  ) : null;

  if (variant === "icon") {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 128 128"
        fill="none"
        role="img"
        aria-label={`ClearCut ${pal.label}`}
        className={className}
      >
        {defs}
        {iconMark}
      </svg>
    );
  }

  const subWordmark = buildWordmarkGlyphs(pal.label);
  const stackedSubX = Math.round(140 - (subWordmark.totalWidth * 0.77) / 2);

  if (variant === "stacked") {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 280 212"
        fill="none"
        role="img"
        aria-label={`ClearCut ${pal.label}`}
        className={className}
      >
        {defs}
        <g transform="translate(76 2)">{iconMark}</g>
        <g
          transform="translate(27 136) scale(0.75)"
          stroke={wordmarkPrimary}
          strokeWidth="6.4"
          strokeLinecap="butt"
          strokeLinejoin="round"
          fill="none"
        >
          {CLEARCUT_WORDMARK_PATHS}
        </g>
        <g
          transform={`translate(${stackedSubX} 184) scale(0.77)`}
          stroke={wordmarkAccent}
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        >
          {subWordmark.letters.map((g) => (
            <g key={g.key} transform={`translate(${g.x} 0)`}>
              <path d={g.d} />
            </g>
          ))}
        </g>
      </svg>
    );
  }

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 460 128"
      fill="none"
      role="img"
      aria-label={`ClearCut ${pal.label}`}
      className={className}
    >
      {defs}
      {iconMark}
      <g
        transform="translate(142 30)"
        stroke={wordmarkPrimary}
        strokeWidth="6.4"
        strokeLinecap="butt"
        strokeLinejoin="round"
        fill="none"
      >
        {CLEARCUT_WORDMARK_PATHS}
      </g>
      <g
        transform="translate(144 88)"
        stroke={wordmarkAccent}
        strokeWidth="2.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      >
        {subWordmark.letters.map((g) => (
          <g key={g.key} transform={`translate(${g.x} 0)`}>
            <path d={g.d} />
          </g>
        ))}
      </g>
    </svg>
  );
}
