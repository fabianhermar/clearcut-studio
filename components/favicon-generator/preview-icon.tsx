"use client";

import { FaviconSettings } from "./types";

interface PreviewIconProps {
  size: number;
  settings: FaviconSettings;
  imageSrc: string;
  forceSolidBg?: boolean;
}

export function PreviewIcon({
  size,
  settings,
  imageSrc,
  forceSolidBg,
}: PreviewIconProps) {
  const paddingPx = (size * settings.padding) / 100;
  const drawAreaSize = size - paddingPx * 2;
  const radiusPx = (size * settings.backgroundRadius) / 100;

  let bg = settings.backgroundColor;
  if (forceSolidBg && bg === "transparent") bg = "#ffffff";

  return (
    <div
      style={{
        width: size,
        height: size,
        backgroundColor: bg === "transparent" ? undefined : bg,
        borderRadius: radiusPx,
        position: "relative",
        overflow: "hidden",
        flexShrink: 0,
      }}
    >
      <div
        style={{
          position: "absolute",
          top: paddingPx,
          left: paddingPx,
          width: drawAreaSize,
          height: drawAreaSize,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <img
          src={imageSrc}
          style={{
            width: "100%",
            height: "100%",
            objectFit: settings.imageScaling,
            display: "block",
          }}
          alt=""
        />
      </div>
    </div>
  );
}
