import React, { useId } from "react";

export type ClearCutLogoVariant = "full" | "icon" | "stacked";
export type ClearCutLogoTheme = "light" | "dark" | "mono-dark" | "mono-light";

interface ClearCutLogoProps {
  variant?: ClearCutLogoVariant;
  theme?: ClearCutLogoTheme;
  className?: string;
}

const CLEARCUT_WORDMARK_PATHS = (
  <>
    {/* C */}
    <path d="M37 12C37 4.5 32 0 24 0H12C4.5 0 0 4.5 0 12V30C0 37.5 4.5 42 12 42H24C32 42 37 37.5 37 30" />
    {/* l */}
    <path d="M51 -2V44.5" />
    {/* e */}
    <path d="M64 27H95V23C95 16.5 90.5 13 83 13H75C68 13 64 16.5 64 23V32C64 38.5 68 42 75 42H85C90.5 42 94 39.5 95 35.5" />
    {/* a */}
    <path d="M110 18.5C111 14.5 114.5 13 120 13H128C134.5 13 138 16.5 138 22.5V44.5" />
    <path d="M138 26.5H117C110.5 26.5 108 29.5 108 34.2C108 39 110.5 42 117 42H130C134.5 42 137 40 138 37" />
    {/* r */}
    <path d="M153 11.5V44.5" />
    <path d="M153 23C153 16 158 13 165 13H168C172.5 13 175 15.5 175.5 19.5" />
    {/* C */}
    <path d="M223 12C223 4.5 218 0 210 0H198C190.5 0 186 4.5 186 12V30C186 37.5 190.5 42 198 42H210C218 42 223 37.5 223 30" />
    {/* u */}
    <path d="M236 11.5V31.5C236 38.5 240.5 42 247.5 42H254.5C261 42 265 38.5 265 31.5V11.5" />
    <path d="M265 30V44.5" />
    {/* t */}
    <path d="M284 2V32C284 38.5 288 42 294.5 42H302" />
    <path d="M275 14H301" />
  </>
);

const STUDIO_WORDMARK_PATHS = (
  <>
    {/* S */}
    <path d="M14.5 3.5C14 1 11.5 0 7.5 0C3.5 0 0.5 1.8 0.5 4.8C0.5 8 3.5 8.8 7.8 9.4C12.2 10 15 11.2 15 14.2C15 17.2 12 19 7.5 19C3 19 0.5 17.4 0 14.8" />
    {/* T */}
    <path d="M36 0.5H52M44 0.5V19" />
    {/* U */}
    <path d="M72 0.5V12C72 16.5 75.2 19 80 19C84.8 19 88 16.5 88 12V0.5" />
    {/* D */}
    <path d="M110 0.5H117C122.8 0.5 126.5 4 126.5 9.75C126.5 15.5 122.8 19 117 19H110Z" />
    {/* I */}
    <path d="M148 0.5V19" />
    {/* O */}
    <path d="M178 0.2C183.5 0.2 187.5 4.2 187.5 9.75C187.5 15.3 183.5 19.3 178 19.3C172.5 19.3 168.5 15.3 168.5 9.75C168.5 4.2 172.5 0.2 178 0.2Z" />
  </>
);

export function ClearCutLogo({
  variant = "full",
  theme = "light",
  className = "h-12 w-auto",
}: ClearCutLogoProps) {
  const uid = useId().replace(/:/g, "");
  const isMono = theme === "mono-dark" || theme === "mono-light";
  const monoFill = theme === "mono-dark" ? "#0c0e12" : "#ffffff";
  const monoCutout = theme === "mono-dark" ? "#ffffff" : "#0c0e12";
  const paintTipColor = theme === "dark" ? "#16308f" : "#12267a";

  const wordmarkPrimary =
    theme === "dark" || theme === "mono-light"
      ? "#ffffff"
      : theme === "mono-dark"
      ? "#0c0e12"
      : "#151f6d";

  const wordmarkSecondary =
    theme === "dark"
      ? "#58ceff"
      : theme === "mono-light"
      ? "rgba(255,255,255,0.78)"
      : theme === "mono-dark"
      ? "rgba(12,14,18,0.68)"
      : "#29abe2";

  const iconMark = (
    <g>
      {/* Sweeping C paint stroke — mathematically tangent to the paintbrush bristles at (71.35, 72.27) .. (89.25, 84.35) */}
      <path
        d="M66 36C50 22 23 27 14 48C5 69 13 96 34 107C54 117 75 107 89.25 84.35L71.35 72.27C61 88 42 93 30 82C18 71 20 49 34 38C44 30 57 30 66 36Z"
        fill={isMono ? monoFill : `url(#cc-sweep-${uid})`}
      />

      {/* Luminous inner crescent highlight */}
      {!isMono && (
        <path
          d="M64 35.2C49.5 24 25.5 29.2 17 48.8C10.2 64.5 13 83.2 25.2 95.5C17.2 82.8 16.4 64.8 24.4 50.2C32.6 35.2 49.5 30.2 64 35.2Z"
          fill={`url(#cc-inner-${uid})`}
        />
      )}

      {/* Subtle deep-blue inner shadow streak along lower-left curve */}
      {!isMono && (
        <path
          d="M21.5 64C20.5 79.5 30.5 94 46.5 98C60.5 101.5 73.5 94.5 83.5 81.5L74 75C65.5 86.5 53 92.5 39.5 88.5C28.5 85.2 22.8 75 21.5 64Z"
          fill={paintTipColor}
          fillOpacity="0.28"
        />
      )}

      {/* All 7 sparkles centered along the medial axis of the crescent */}
      <g transform="translate(65.5 93)">
        <path
          d="M0-9.5L1.9-1.9L9.5 0L1.9 1.9L0 9.5L-1.9 1.9L-9.5 0L-1.9-1.9Z"
          fill={isMono ? monoCutout : "#ffffff"}
        />
        {!isMono && (
          <path
            d="M0-5.2L1.1-1.1L5.2 0L1.1 1.1L0 5.2L-1.1 1.1L-5.2 0L-1.1-1.1Z"
            fill="#7dd3fc"
            transform="rotate(45)"
          />
        )}
      </g>
      <path
        d="M46 94.5L47.3 99.2L52 100.5L47.3 101.8L46 106.5L44.7 101.8L40 100.5L44.7 99.2Z"
        fill={isMono ? monoCutout : "#7dd3fc"}
      />
      <path
        d="M29.5 88.5L30.5 92L34 93L30.5 94L29.5 97.5L28.5 94L25 93L28.5 92Z"
        fill={isMono ? monoCutout : "#bae6fd"}
      />
      <path
        d="M18.5 71.5L19.7 75.8L24 77L19.7 78.2L18.5 82.5L17.3 78.2L13 77L17.3 75.8Z"
        fill={isMono ? monoCutout : "#e0f2fe"}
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

      {/* Paintbrush — seamlessly aligned with the C-stroke end */}
      <g transform="translate(94 58) rotate(34)">
        <path
          d="M-4 -44.5C-4 -48 -2.1 -50.8 0 -50.8C2.1 -50.8 4 -48 4 -44.5L5 -25.5C5.4 -18.8 8.4 -14 10.2 -9.4C11 -7.2 11 -4.8 10.2 -3.4H-10.2C-11 -4.8 -11 -7.2 -10.2 -9.4C-8.4 -14 -5.4 -18.8 -5 -25.5L-4 -44.5Z"
          fill={isMono ? monoFill : `url(#cc-wood-${uid})`}
          stroke={isMono ? "none" : "#9f622c"}
          strokeWidth="0.95"
        />
        <ellipse
          cx="0"
          cy="-40.8"
          rx="2"
          ry="2.6"
          fill={isMono ? monoCutout : theme === "dark" ? "#0c0e12" : "#ffffff"}
          stroke={isMono ? "none" : "#9f622c"}
          strokeWidth="0.85"
        />
        <rect
          x="-10.6"
          y={isMono ? "-1.8" : "-3.4"}
          width="21.2"
          height={isMono ? "12" : "13.8"}
          rx="1.4"
          fill={isMono ? monoFill : `url(#cc-ferrule-${uid})`}
          stroke={isMono ? "none" : "#475569"}
          strokeWidth="0.85"
        />
        {isMono ? (
          <>
            <line x1="-10.4" y1="2.2" x2="10.4" y2="2.2" stroke={monoCutout} strokeWidth="1.2" />
            <line x1="-10.4" y1="6.4" x2="10.4" y2="6.4" stroke={monoCutout} strokeWidth="1.2" />
          </>
        ) : (
          <>
            <line x1="-10.2" y1="0.8" x2="10.2" y2="0.8" stroke="#64748b" strokeWidth="0.85" />
            <line x1="-10.2" y1="6.6" x2="10.2" y2="6.6" stroke="#64748b" strokeWidth="0.85" />
            <circle cx="0" cy="3.7" r="1.6" fill="#e2e8f0" stroke="#475569" strokeWidth="0.8" />
          </>
        )}
        <path
          d="M-10.2 10.4H10.2L10.8 25H-10.8L-10.2 10.4Z"
          fill={isMono ? monoFill : `url(#cc-bristle-${uid})`}
        />
        {!isMono ? (
          <>
            <g stroke="#8a5624" strokeWidth="0.7" strokeOpacity="0.62">
              <line x1="-6.6" y1="11" x2="-7" y2="21.5" />
              <line x1="-3.3" y1="11" x2="-3.5" y2="21.5" />
              <line x1="0" y1="11" x2="0" y2="22" />
              <line x1="3.3" y1="11" x2="3.5" y2="21.5" />
              <line x1="6.6" y1="11" x2="7" y2="21.5" />
            </g>
            <path
              d="M-10.8 18.8C-6.8 21.2 -3.6 17.6 0.4 20C4.2 22.4 7.2 19 10.8 19.6L10.95 25.8C4 26.8 -4 26.8 -10.95 25.8L-10.8 18.8Z"
              fill={paintTipColor}
            />
          </>
        ) : (
          <path
            d="M-10.8 18.8C-6.8 21.2 -3.6 17.6 0.4 20C4.2 22.4 7.2 19 10.8 19.6"
            stroke={monoCutout}
            strokeWidth="1.6"
            strokeLinecap="round"
            fill="none"
          />
        )}
      </g>

      {/* Vertical Paint Drip hanging naturally by gravity */}
      <path
        d="M88.4 83.2C89.8 86 91 89.2 90.2 91.5C89.6 93 87.6 93 87 91.5C86.2 89.2 87.3 86 88.4 83.2Z"
        fill={isMono ? monoFill : paintTipColor}
      />
    </g>
  );

  const defs = !isMono ? (
    <defs>
      <linearGradient id={`cc-sweep-${uid}`} x1="28" y1="28" x2="80" y2="86" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#b8f2ff" />
        <stop offset="26%" stopColor="#38bdf8" />
        <stop offset="62%" stopColor={theme === "dark" ? "#2563eb" : "#1d5fe2"} />
        <stop offset="90%" stopColor={paintTipColor} />
        <stop offset="100%" stopColor={paintTipColor} />
      </linearGradient>
      <linearGradient id={`cc-inner-${uid}`} x1="16" y1="34" x2="72" y2="92" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#e8fbff" stopOpacity="0.92" />
        <stop offset="45%" stopColor="#60a5fa" stopOpacity="0.32" />
        <stop offset="100%" stopColor={paintTipColor} stopOpacity="0" />
      </linearGradient>
      <linearGradient id={`cc-wood-${uid}`} x1="-10" y1="-48" x2="10" y2="-4" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#f6cfa0" />
        <stop offset="55%" stopColor="#e0a668" />
        <stop offset="100%" stopColor="#be7b3d" />
      </linearGradient>
      <linearGradient id={`cc-ferrule-${uid}`} x1="-11" y1="0" x2="11" y2="0" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#cbd5e1" />
        <stop offset="35%" stopColor="#f8fafc" />
        <stop offset="70%" stopColor="#94a3b8" />
        <stop offset="100%" stopColor="#64748b" />
      </linearGradient>
      <linearGradient id={`cc-bristle-${uid}`} x1="-11" y1="11" x2="11" y2="25" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#f0c488" />
        <stop offset="60%" stopColor="#cc914e" />
        <stop offset="100%" stopColor="#9a642c" />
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
        aria-label="ClearCut Studio"
        className={className}
      >
        {defs}
        {iconMark}
      </svg>
    );
  }

  if (variant === "stacked") {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 280 212"
        fill="none"
        role="img"
        aria-label="ClearCut Studio"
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
          transform="translate(68 184) scale(0.77)"
          stroke={wordmarkSecondary}
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        >
          {STUDIO_WORDMARK_PATHS}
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
      aria-label="ClearCut Studio"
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
        stroke={wordmarkSecondary}
        strokeWidth="2.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      >
        {STUDIO_WORDMARK_PATHS}
      </g>
    </svg>
  );
}
