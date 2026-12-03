export interface MagicBackdrop {
  id: string;
  nameEs: string;
  nameEn: string;
  value: string;
  preview: string;
}

interface RGB {
  r: number;
  g: number;
  b: number;
}

function rgbToHsl({ r, g, b }: RGB): [number, number, number] {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const l = (max + min) / 2;
  if (max === min) return [0, 0, Math.round(l * 100)];
  const d = max - min;
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  let h = 0;
  if (max === rn) h = (gn - bn) / d + (gn < bn ? 6 : 0);
  else if (max === gn) h = (bn - rn) / d + 2;
  else h = (rn - gn) / d + 4;
  return [Math.round(h * 60), Math.round(s * 100), Math.round(l * 100)];
}

/**
 * Extracts dominant colors locally on an offscreen HTML5 Canvas (0 network bytes)
 * and synthesizes 4 studio-calibrated Magic Backdrops tailored to the uploaded screenshot.
 */
export async function generateMagicBackdrops(imageSrc: string): Promise<MagicBackdrop[]> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = "anonymous";

    img.onload = () => {
      try {
        const size = 48;
        const canvas = document.createElement("canvas");
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext("2d", { willReadFrequently: true });
        if (!ctx) {
          resolve(fallbackMagic());
          return;
        }
        ctx.drawImage(img, 0, 0, size, size);
        const { data } = ctx.getImageData(0, 0, size, size);

        // Coarse 3D color-bucket quantization
        const buckets = new Map<string, { r: number; g: number; b: number; count: number }>();
        for (let i = 0; i < data.length; i += 4) {
          const a = data[i + 3];
          if (a < 180) continue;
          const r = data[i];
          const g = data[i + 1];
          const b = data[i + 2];
          // Quantize to 24-step buckets
          const key = `${Math.floor(r / 28)}-${Math.floor(g / 28)}-${Math.floor(b / 28)}`;
          const entry = buckets.get(key);
          if (entry) {
            entry.r += r;
            entry.g += g;
            entry.b += b;
            entry.count++;
          } else {
            buckets.set(key, { r, g, b, count: 1 });
          }
        }

        const palette = Array.from(buckets.values())
          .sort((a, b) => b.count - a.count)
          .map((e) => ({
            r: Math.round(e.r / e.count),
            g: Math.round(e.g / e.count),
            b: Math.round(e.b / e.count),
          }))
          .map((rgb) => ({ rgb, hsl: rgbToHsl(rgb) }));

        // Pick a vibrant accent + a secondary hue + a base tone
        const vibrant =
          palette.find((p) => p.hsl[1] >= 28 && p.hsl[2] >= 22 && p.hsl[2] <= 80) ??
          palette[0] ?? { rgb: { r: 30, g: 64, b: 255 }, hsl: [228, 90, 56] as [number, number, number] };

        const secondary =
          palette.find(
            (p) =>
              Math.abs(p.hsl[0] - vibrant.hsl[0]) > 35 &&
              p.hsl[1] >= 20 &&
              p.hsl[2] >= 20 &&
              p.hsl[2] <= 85
          ) ?? {
            rgb: vibrant.rgb,
            hsl: [(vibrant.hsl[0] + 48) % 360, Math.max(45, vibrant.hsl[1]), 62] as [number, number, number],
          };

        const [h1, s1] = vibrant.hsl;
        const [h2, s2] = secondary.hsl;
        const sat1 = Math.min(92, Math.max(52, s1));
        const sat2 = Math.min(88, Math.max(48, s2));
        const h3 = (h1 + 165) % 360;

        const vibrantMesh = `radial-gradient(at 18% 20%, hsla(${h1},${sat1}%,64%,0.95) 0px, transparent 58%), radial-gradient(at 84% 18%, hsla(${h2},${sat2}%,60%,0.9) 0px, transparent 55%), radial-gradient(at 52% 92%, hsla(${h3},${Math.round(sat1 * 0.8)}%,58%,0.75) 0px, transparent 58%), hsl(${h1},38%,18%)`;
        const softPastel = `radial-gradient(at 15% 15%, hsla(${h1},${Math.min(80, sat1)}%,84%,1) 0px, transparent 58%), radial-gradient(at 88% 82%, hsla(${h2},${Math.min(75, sat2)}%,82%,1) 0px, transparent 58%), hsl(${h1},30%,95%)`;
        const darkroomGlow = `radial-gradient(at 24% 16%, hsla(${h1},${sat1}%,46%,0.55) 0px, transparent 56%), radial-gradient(at 82% 84%, hsla(${h2},${sat2}%,42%,0.45) 0px, transparent 56%), #090b12`;
        const editorialTint = `linear-gradient(140deg, hsl(${h1},22%,94%) 0%, hsl(${h2},24%,86%) 100%)`;

        resolve([
          {
            id: "magic-vibrant",
            nameEs: "Mesh Vivo",
            nameEn: "Vibrant Mesh",
            value: vibrantMesh,
            preview: vibrantMesh,
          },
          {
            id: "magic-darkroom",
            nameEs: "Darkroom",
            nameEn: "Darkroom",
            value: darkroomGlow,
            preview: darkroomGlow,
          },
          {
            id: "magic-soft",
            nameEs: "Suave",
            nameEn: "Soft Aura",
            value: softPastel,
            preview: softPastel,
          },
          {
            id: "magic-editorial",
            nameEs: "Editorial",
            nameEn: "Editorial",
            value: editorialTint,
            preview: editorialTint,
          },
        ]);
      } catch {
        resolve(fallbackMagic());
      }
    };

    img.onerror = () => resolve(fallbackMagic());
    img.src = imageSrc;
  });
}

function fallbackMagic(): MagicBackdrop[] {
  return [
    {
      id: "magic-vibrant",
      nameEs: "Mesh Vivo",
      nameEn: "Vibrant Mesh",
      value:
        "radial-gradient(at 20% 20%, hsla(228,90%,60%,0.9) 0px, transparent 55%), radial-gradient(at 85% 80%, hsla(280,85%,58%,0.85) 0px, transparent 55%), #0c0e12",
      preview:
        "radial-gradient(at 20% 20%, hsla(228,90%,60%,0.9) 0px, transparent 55%), radial-gradient(at 85% 80%, hsla(280,85%,58%,0.85) 0px, transparent 55%), #0c0e12",
    },
    {
      id: "magic-darkroom",
      nameEs: "Darkroom",
      nameEn: "Darkroom",
      value:
        "radial-gradient(at 25% 15%, hsla(224,95%,48%,0.48) 0px, transparent 56%), radial-gradient(at 80% 85%, hsla(18,95%,52%,0.35) 0px, transparent 56%), #090b12",
      preview:
        "radial-gradient(at 25% 15%, hsla(224,95%,48%,0.48) 0px, transparent 56%), radial-gradient(at 80% 85%, hsla(18,95%,52%,0.35) 0px, transparent 56%), #090b12",
    },
    {
      id: "magic-soft",
      nameEs: "Suave",
      nameEn: "Soft Aura",
      value:
        "radial-gradient(at 15% 15%, hsla(215,85%,84%,1) 0px, transparent 58%), radial-gradient(at 85% 85%, hsla(330,80%,85%,1) 0px, transparent 58%), #f4f3ef",
      preview:
        "radial-gradient(at 15% 15%, hsla(215,85%,84%,1) 0px, transparent 58%), radial-gradient(at 85% 85%, hsla(330,80%,85%,1) 0px, transparent 58%), #f4f3ef",
    },
    {
      id: "magic-editorial",
      nameEs: "Editorial",
      nameEn: "Editorial",
      value: "linear-gradient(145deg, #f4f3ef 0%, #dcdad0 100%)",
      preview: "linear-gradient(145deg, #f4f3ef 0%, #dcdad0 100%)",
    },
  ];
}
