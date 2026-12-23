<div align="center">
  <br />
  <a href="https://ccut.app/en">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="public/logos/clearcut-logo-dark.svg" />
      <source media="(prefers-color-scheme: light)" srcset="public/logos/clearcut-logo.svg" />
      <img src="public/logos/clearcut-logo.svg" alt="ClearCut Studio Logo" width="340" />
    </picture>
  </a>
  <br />
  <br />

  <p align="center">
    <strong>The enterprise-grade, local-first web studio for images, documents, media &amp; digital assets.</strong>
    <br />
    Powered by WebAssembly, on-device ONNX AI &amp; Canvas/WebGL — <code>0 bytes</code> uploaded, zero watermarks, offline PWA.
  </p>

  <p align="center">
    <a href="https://github.com/fabianhermar/clearcut-studio/actions/workflows/ci.yml"><img src="https://github.com/fabianhermar/clearcut-studio/actions/workflows/ci.yml/badge.svg" alt="CI Quality, Security & E2E Gate" /></a>
    <a href="https://ccut.app"><img src="https://img.shields.io/badge/Live_Suite-ccut.app-1e40ff?style=flat&logo=cloudflare&logoColor=white" alt="Live Suite — ccut.app" /></a>
    <a href="https://github.com/fabianhermar/clearcut-studio/discussions"><img src="https://img.shields.io/badge/Community-GitHub_Discussions-7c3aed?style=flat&logo=github&logoColor=white" alt="GitHub Discussions" /></a>
    <a href="https://nextjs.org"><img src="https://img.shields.io/badge/Next.js-16-000000?style=flat&logo=next.js&logoColor=white" alt="Next.js 16" /></a>
    <a href="https://react.dev"><img src="https://img.shields.io/badge/React-19-149eca?style=flat&logo=react&logoColor=white" alt="React 19" /></a>
    <a href="https://webassembly.org"><img src="https://img.shields.io/badge/Runtime-WebAssembly_%26_ONNX-654ff0?style=flat&logo=webassembly&logoColor=white" alt="WebAssembly & ONNX" /></a>
    <a href="./LICENSE.md"><img src="https://img.shields.io/badge/License-PolyForm_Noncommercial_1.0.0-0f766e?style=flat" alt="PolyForm Noncommercial 1.0.0" /></a>
  </p>

  <p align="center">
    <a href="https://ccut.app/en"><strong>Launch ccut.app ↗</strong></a> ·
    <a href="#-suite-architecture">Suite Architecture</a> ·
    <a href="#-active-production-tools">Live Tools</a> ·
    <a href="#-studio-lab--50-module-roadmap">Studio Lab (50 Modules)</a> ·
    <a href="#-visual-tour">Visual Tour</a> ·
    <a href="#-local-first-engineering">Engineering</a> ·
    <a href="#-getting-started">Getting Started</a> ·
    <a href="./SECURITY.md">Security</a>
  </p>

  <br />

  <a href="https://ccut.app/en">
    <img src="docs/screenshots/01-hero-optical-bench.webp" alt="ClearCut Studio — Local-First Web Suite & Interactive Optical Bench" width="100%" />
  </a>
  <p align="center">
    <sub><strong>CLEARCUT STUDIO // LOCAL-FIRST WEB SUITE</strong> — On-device WebAssembly, ONNX AI &amp; Canvas instruments running at <code>0 bytes</code> uploaded (<a href="https://ccut.app/en">ccut.app</a>).</sub>
  </p>
</div>

---

## 📖 Table of Contents

- [Executive Overview](#-executive-overview)
- [Brand Philosophy & Suite Architecture](#-suite-architecture)
- [Active Production Tools (7 Live)](#-active-production-tools)
- [Studio Lab & 50-Module Roadmap](#-studio-lab--50-module-roadmap)
- [Visual Tour & Mobile PWA](#-visual-tour)
- [Local-First Engineering](#-local-first-engineering)
- [Verifiable Privacy & Network Matrix](#-verifiable-privacy--network-matrix)
- [Tech Stack](#-tech-stack)
- [Getting Started](#-getting-started)
- [Testing, Security & CI Gate](#-testing-security--ci-gate)
- [Project Structure](#-project-structure)
- [Community, Governance & Support](#-community-governance--support)
- [License](#-license)

---

## ✨ Executive Overview

**ClearCut Studio** ([ccut.app](https://ccut.app)) is a **local-first web studio suite** built to replace fragmented, ad-heavy, cloud-upload utility websites with a single, verifiable, desktop-grade platform running directly inside modern browsers.

Designed for **everyday users, students, entrepreneurs, photographers, designers, and software engineers**, ClearCut executes neural segmentation (`ONNX Runtime Web`), native C/C++/Rust codecs (`libavif`, `libwebp`, `MozJPEG`), pixel pipelines (`Canvas 2D` / `WebGL`), and upcoming document, OCR, and media engines inside isolated **Web Workers** on your own hardware — with **zero subscriptions, zero watermarks, and zero server uploads**.

> [!IMPORTANT]
> **Verifiable Zero-Upload Guarantee:** Every local tool in ClearCut Studio executes **100% on-device inside browser memory**. Open `DevTools → Network` during any session to verify that `0 bytes` of your files are ever transmitted to ClearCut servers.

---

## 🏛️ Suite Architecture

The name **ClearCut Studio** defines our product contract:

| Pillar | Meaning | Engineering Commitment |
| :--- | :--- | :--- |
| **Clear** | Transparent, unambiguous privacy | Verifiable `0 B` network telemetry on all local utilities; `AES-256-GCM` local vault for opt-in BYOK AI keys. |
| **Cut** | Direct, zero-bloat precision | Calibrated optical controls with instant feedback — no forced sign-ups, paywalls, or artificial queues. |
| **Studio** | Unified multi-discipline platform | One domain (`ccut.app`), one installable offline PWA, shared WASM cache, and seamless cross-tool workflows. |

### Six Disciplines Under One Roof (`ccut.app`)

Rather than fragmenting users across disconnected subdomains, ClearCut Studio unifies six specialized disciplines under a single origin and shared local runtime:

| Code | Discipline | Target Audience | Scope |
| :---: | :--- | :--- | :--- |
| **`01`** | **Everyday & Privacy** | General public & daily tasks | ID/passport photos, face/data redaction, private PDFs, screenshots, universal conversion, stickers & safe QR scanning. |
| **`02`** | **Study & Documents** | Students, educators & office | Document & whiteboard scanning, local OCR, exact target-size compression, lecture audio & screen recording. |
| **`03`** | **Commerce & Social** | E-commerce, founders & creators | Product photography studio, seamless carousels, static brand QR codes, thumbnails, promo badges & digital vCards. |
| **`04`** | **Darkroom & Media** | Photographers & video/audio creators | AI cutouts, magic eraser, RAW/HEIC, `.cube` LUTs, focus culling, EXIF frames, short video/GIF & audio editing. |
| **`05`** | **Design Atelier** | Graphic, brand & UI/UX designers | CSS gradients, 3D framing, device mockups, OKLCH palettes, raster-to-SVG vectorization, accessibility & font tooling. |
| **`06`** | **Engineering & Web** | Developers & frontend teams | WASM AVIF/WebP compression, PWA favicon bundles, responsive `srcset`, SVG optimization, Open Graph, code snapshots & visual diffs. |

---

## 🧰 Active Production Tools

ClearCut Studio currently ships **7 production-ready workspaces** in **English (`/en`)** and **Spanish (`/es`)**:

| # | Tool | Engine / Runtime | Primary Output | Privacy Model |
| :-: | :--- | :--- | :--- | :--- |
| **01** | **AI Background Remover** (`?tool=background-remover`) | `@imgly/background-removal` (`ONNX` + `WASM` Worker) | Transparent `PNG`, `WebP`, `AVIF` + manual refine brush | `0 B` Local |
| **02** | **WASM Image Optimizer** (`?tool=image-optimizer`) | `@jsquash` (`libavif`, `libwebp`, `MozJPEG` Worker) | Up to `-90%` payload reduction with Split/Loupe comparator | `0 B` Local |
| **03** | **EXIF Forensic Sanitizer** (`?tool=exif-stripper`) | `exifr` + `Canvas 2D` pixel re-encoding | Clean pixel-only copy + JSON forensic audit report | `0 B` Local |
| **04** | **Aspect Ratio & 3D Fitter** (`?tool=aspect-ratio-fitter`) | `Canvas 2D` + WebGL perspective compositor | `1:1`, `4:5`, `9:16`, `16:9` no-crop framing & Smart Blur/Mesh | `0 B` Local |
| **05** | **CSS Gradient & Chroma Studio** (`?tool=gradient-extractor`) | `colorthief` + live canvas pixel eyedropper | WCAG contrast ratios, `HEX`/`RGB`/`HSL`, CSS & Tailwind v4 | `0 B` Local |
| **06** | **Favicon & PWA Bundler** (`?tool=favicon-generator`) | Local Canvas resizer + `JSZip` | 12-file `.zip` (`favicon.ico`, Apple/Android icons, manifest) | `0 B` Local |
| **07** | **Latent (Multimodal AI)** (`?tool=ai-image-streamer`) | Opt-in Cloud **BYOK** + `AES-256-GCM` Local Vault | `2–8×` batch image streaming, AI video/audio, ZIP & Google Drive | Opt-In BYOK |

> [!WARNING]
> **Opt-In Cloud Exception (`Latent` Only):** Frontier multimodal generative models exceed local browser hardware limits. **Latent** connects directly to your chosen AI providers (Google Gemini, OpenAI, xAI Grok, Black Forest Labs FLUX, Fal.ai, Seedream, etc.) using **your own API keys (BYOK)** encrypted locally with `AES-256-GCM + PBKDF2`, plus optional Google Drive OAuth. ClearCut Studio charges `0%` markup and stores no prompts or media.

---

## 🧪 Studio Lab & 50-Module Roadmap

Every upcoming utility in **Studio Lab** undergoes internal WebAssembly performance benchmarking, mobile/PWA QA, and a strict `0 bytes` network audit before public activation.

### Stage 1 — In Active QA (`Studio Lab`)
- **Framed — Mockup & Device Framer (`mockup-generator`):** macOS, browser chrome, iPhone, iPad, laptop, desktop, and 3D presentation frames.
- **Batch Watermarker (`batch-watermarker`):** Bulk typographic or PNG brand watermarking with single-click `.zip` export.

### Stage 2 — 6-Discipline Expansion Catalog (`50 Modules Queued`)

<details>
<summary><strong>01 // Everyday &amp; Privacy (10 Modules)</strong> — IDs, redaction, private PDFs, captures &amp; daily files</summary>

- **ID & Passport Photo Studio** — Official country dimensions (`35×45 mm`, `2×2"`) with print sheets.
- **Privacy Redactor** — Face, license plate, and sensitive data blur/pixelation before sharing.
- **Private PDF Suite** — Merge, split, reorder, compress, image-to-PDF, and local signing (`0 B` uploaded).
- **Sticker & Avatar Maker** — Local AI cutout with sticker outline or clean circular profile frames.
- **Photo Collage & Before/After** — Minimalist grids and side-by-side comparison cards.
- **Quick Screenshot Annotator** — `Ctrl+V` paste, arrows, numbered steps, highlights, and instant clipboard copy.
- **Universal Batch Converter** — Bulk local transcoding across PNG, JPG, WebP, AVIF, BMP, TIFF, ICO, and PDF.
- **Bulk HEIC Converter** — Batch-convert mobile `HEIC`/`HEIF` photos to JPG, PNG, or WebP.
- **Wallpaper & Lockscreen Studio** — Exact phone, 4K, and ultrawide framing with soft widget blur.
- **Safe QR & Barcode Scanner** — Decode QR/barcodes locally to audit destination URLs before opening.

</details>

<details>
<summary><strong>02 // Study &amp; Documents (7 Modules)</strong> — Notes, scanning, local OCR &amp; coursework</summary>

- **Document & Whiteboard Scanner** — 4-point perspective deskew, background whitening, and multi-page PDF export.
- **Local Text Extractor (OCR)** — Copy text from slides, screenshots, and scans 100% in-browser.
- **Exact Target-Size Compressor** — Auto-calibrate compression to meet strict upload ceilings (`< 500 KB`, `< 2 MB`).
- **Lecture Audio & Local Transcriber** — Denoise voice memos, trim silence, compress, and transcribe on-device.
- **Local Screen & Webcam Recorder** — Capture screen/tab + optional camera bubble with no accounts or time caps.
- **Notes & Markdown to Slides** — Convert Markdown, LaTeX equations, and study cards into crisp HD slides.
- **Poster & Print Sheet Maker** — Tile large posters across A4/Letter sheets or pack cards per page.

</details>

<details>
<summary><strong>03 // Commerce &amp; Social (6 Modules)</strong> — Product catalogs, carousels &amp; brand assets</summary>

- **E-Commerce Product Studio** — Pure white backdrops, realistic contact shadows, and Amazon/Shopify margins.
- **Seamless Carousel Splitter** — Slice panoramic visuals into 3–10 exact slides for Instagram & LinkedIn.
- **Brand QR Code Studio** — Permanent static SVG/PNG QR codes with logos, frames, Wi-Fi, and WhatsApp presets.
- **Thumbnail & Cover Studio** — Safe-zone overlays for YouTube, Reels, TikTok, and Spotify.
- **Batch Promo Badge Studio** — Stamp consistent discount tags, prices, or store badges across product batches.
- **Digital Contact & vCard Studio** — Shareable contact cards paired with `.vcf` files and QR codes.

</details>

<details>
<summary><strong>04 // Darkroom &amp; Media (11 Modules)</strong> — Photo, color grading, short video &amp; audio</summary>

- **Batch Watermarker** *(Stage 1 QA)* · **Magic Eraser** · **Crop & Upscale** · **RAW Converter** (`CR2`, `NEF`, `ARW`, `DNG`)
- **LUT & Film Color Lab** — Real-time `.cube` LUTs, analog film stocks, grain, and tone curves in WebGL.
- **Photo Culling & Sync Loupe** — Compare 2–4 burst shots side by side with synced zoom and focus peaking.
- **Editorial & Polaroid EXIF Frames** — Auto-stamp real camera, lens, aperture, shutter, and ISO onto gallery frames.
- **Short Video & GIF Studio** — Trim, mute, compress clips, and export animated GIF/WebP locally.
- **HD Video Frame Grabber** — Step frame-by-frame and save lossless PNG/JPG stills from local video.
- **EXIF Batch Photo Renamer** — Organize shoots by capture date/camera model with ZIP export.
- **Quick Audio Editor & Converter** — Trim, fade, LUFS loudness normalization, and WAV/MP3/OGG/M4A conversion.

</details>

<details>
<summary><strong>05 // Design Atelier (8 Modules)</strong> — Vectors, typography &amp; visual systems</summary>

- **Framed — Mockup & Device Framer** *(Stage 1 QA)* · **Color Palette Generator** (`OKLCH`, CSS, JSON)
- **Image Vectorizer (Raster → SVG)** — Trace logos and sketches into clean editable SVGs via WASM.
- **Accessibility & Vision Simulator** — Real-time colorblindness simulation + WCAG/APCA contrast auditing.
- **Patterns, Textures & Dithering** — Seamless SVG patterns, halftone, and Atkinson/Floyd-Steinberg dithering.
- **Shadow & Glassmorphism Studio** — Layered realistic shadows and frosted glass exported to CSS/Tailwind.
- **Font Inspector & WOFF2 Studio** — Inspect glyphs, test variable axes, compress to WOFF2, and subset fonts.
- **Moodboard & Brand Sheet Builder** — Drop references to synthesize a unified palette and client art board.

</details>

<details>
<summary><strong>06 // Engineering &amp; Web (8 Modules)</strong> — Code, Open Graph, SVG &amp; frontend assets</summary>

- **Responsive Images (`srcset`)** · **SVG Optimizer**
- **Open Graph & Social Card Studio** — `1200×630` cards with live X, LinkedIn, and Discord link previews.
- **Code & Terminal Snapshot Studio** — Framed syntax-highlighted snippets, terminal output, and git diffs.
- **Visual Pixel Diff Inspector** — Compare before/after UI screenshots via split slider, onion-skin, and diff heatmaps.
- **Sprite Sheet & Atlas Packer** — Pack or slice 2D sprite sheets with JSON/CSS coordinate maps.
- **Base64 & Inline SVG Inspector** — Encode Data URIs, preview pasted SVG markup, and rasterize `1×/2×/3×` PNGs.
- **Placeholder & Avatar Generator** — Exact-dimension mocks and deterministic geometric avatars.

</details>

---

## 🎬 Visual Tour

### Precision Darkroom & WASM Codec Telemetry
Real-time `AVIF`, `WebP`, `MozJPEG`, and `PNG` encoding inside a dedicated Web Worker, complete with a live **Split / Loupe** optical comparator and exact byte-delta telemetry:

<p align="center">
  <a href="https://ccut.app/en?tool=image-optimizer">
    <img src="docs/screenshots/02-image-optimizer-darkroom.webp" alt="ClearCut WASM Image Optimizer Darkroom" width="100%" />
  </a>
</p>

### Specialized Local Workspaces (`0 B Uploaded`)

<table>
  <tr>
    <td width="50%" valign="top">
      <a href="https://ccut.app/en?tool=exif-stripper">
        <img src="docs/screenshots/04-exif-forensic-studio.webp" alt="EXIF Metadata Forensic Studio" width="100%" />
      </a>
      <p align="center">
        <strong>EXIF Forensic Sanitizer</strong><br />
        <sub>Inspect hidden GPS, lens &amp; serial tags, verify clean pixel re-encoding, and export a JSON audit report.</sub>
      </p>
    </td>
    <td width="50%" valign="top">
      <a href="https://ccut.app/en?tool=aspect-ratio-fitter">
        <img src="docs/screenshots/05-aspect-ratio-fitter.webp" alt="Aspect Ratio & 3D Canvas Fitter" width="100%" />
      </a>
      <p align="center">
        <strong>Aspect Ratio &amp; 3D Canvas Fitter</strong><br />
        <sub>Adapt photos to <code>1:1</code>, <code>4:5</code>, <code>9:16</code> &amp; <code>16:9</code> without cropping using Smart Blur, Mesh backdrops, and 3D tilt.</sub>
      </p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="https://ccut.app/en?tool=gradient-extractor">
        <img src="docs/screenshots/06-gradient-code-studio.webp" alt="CSS Gradient & Chroma Extractor" width="100%" />
      </a>
      <p align="center">
        <strong>CSS Gradient &amp; Chroma Studio</strong><br />
        <sub>Sample live pixels, synthesize Organic Mesh gradients, check WCAG contrast, and export CSS / Tailwind v4 tokens.</sub>
      </p>
    </td>
    <td width="50%" valign="top">
      <a href="https://ccut.app/en?tool=favicon-generator">
        <img src="docs/screenshots/07-favicon-pwa-bundler.webp" alt="Favicon & PWA Asset Generator" width="100%" />
      </a>
      <p align="center">
        <strong>Favicon &amp; PWA Asset Bundler</strong><br />
        <sub>Preview icons across light/dark browser tabs, Google SERP, iOS &amp; Android, and export a 12-file <code>.zip</code> bundle.</sub>
      </p>
    </td>
  </tr>
</table>

### Latent — Opt-In Multimodal AI Workspace (`BYOK`)

<table>
  <tr>
    <td width="50%" valign="top">
      <a href="https://ccut.app/en?tool=ai-image-streamer">
        <img src="docs/screenshots/03-prompt-studio-workspace.webp" alt="Latent Batch Image Streaming Bench" width="100%" />
      </a>
      <p align="center">
        <strong>Real-Time Batch Streaming Bench</strong><br />
        <sub>Multi-provider model selector (Gemini, OpenAI, Flux, Grok, Seedream), style references, and 4K batch controls.</sub>
      </p>
    </td>
    <td width="50%" valign="top">
      <a href="https://ccut.app/en?tool=ai-image-streamer">
        <img src="docs/screenshots/03b-prompt-studio-library.webp" alt="Latent Unified Session Library" width="100%" />
      </a>
      <p align="center">
        <strong>Unified Session Media Library</strong><br />
        <sub>Inspect, filter, batch-resize, export as <code>.zip</code>, or persist generated assets directly to Google Drive.</sub>
      </p>
    </td>
  </tr>
</table>

### Mobile & Offline PWA Experience
Built responsive-first and installable as a single **Progressive Web App (PWA)** powered by `@serwist/next`:

<table>
  <tr>
    <td width="25%" valign="top">
      <img src="docs/screenshots/mobile-01-hero.webp" alt="Mobile Landing & Touch Optical Loupe" width="100%" />
      <p align="center">
        <strong>Touch Optical Bench</strong><br />
        <sub>Interactive alpha loupe &amp; instant clipboard/camera upload</sub>
      </p>
    </td>
    <td width="25%" valign="top">
      <img src="docs/screenshots/mobile-02-drawer.webp" alt="Mobile Studio Tool Drawer" width="100%" />
      <p align="center">
        <strong>Unified Tool Drawer</strong><br />
        <sub>One-tap switching across active tools &amp; Studio Lab</sub>
      </p>
    </td>
    <td width="25%" valign="top">
      <img src="docs/screenshots/mobile-03-exif.webp" alt="Mobile EXIF Privacy Sanitizer" width="100%" />
      <p align="center">
        <strong>On-the-Go Privacy</strong><br />
        <sub>Strip GPS location from camera roll photos before sharing</sub>
      </p>
    </td>
    <td width="25%" valign="top">
      <img src="docs/screenshots/mobile-04-prompt-studio.webp" alt="Mobile Latent" width="100%" />
      <p align="center">
        <strong>Mobile Latent</strong><br />
        <sub>Stream multimodal batches &amp; sync to Drive from any phone</sub>
      </p>
    </td>
  </tr>
</table>

---

## 🧭 Local-First Engineering

ClearCut Studio decouples UI rendering from compute-heavy workloads using multi-threaded browser primitives and strict cross-origin isolation (`COOP` + `COEP`):

```mermaid
flowchart LR
    subgraph Device["Client Browser Sandbox (0 Bytes Uploaded)"]
        direction TB
        Input["Local File Input (RAM / ArrayBuffer)"]
        UI["Next.js 16 + React 19 UI (Main Thread)"]
        Worker["Dedicated Web Workers (WASM + ONNX + Canvas/WebGL)"]
        Cache["Offline PWA & Model Cache (@serwist/next)"]
        Export["Instant Local Export (AVIF / WebP / PNG / SVG / PDF / ZIP)"]

        Input --> UI
        UI <-->|"Zero-Copy Transfer"| Worker
        Cache -.->|"Instant Offline Reuse"| Worker
        Worker --> Export
    end

    subgraph OptIn["Optional Opt-In Cloud (Latent Only)"]
        BYOK["External AI Providers (User BYOK API Key)"]
        Drive["Google Drive Sync (Optional User OAuth)"]
    end

    UI -.->|"Explicit BYOK Request"| BYOK
    UI -.->|"Explicit Export"| Drive
```

### Core Engineering Pillars

1. **Zero-Server Processing Pipeline:** Files loaded into local tools stay strictly in browser memory (`Blob` / `ArrayBuffer`). No `multipart/form-data` uploads hit backend storage buckets.
2. **Cross-Origin Isolation (`COOP` + `COEP`):** `next.config.mjs` enforces `Cross-Origin-Opener-Policy: same-origin` and `Cross-Origin-Embedder-Policy: require-corp`, unlocking `SharedArrayBuffer` and multi-threaded WebAssembly execution.
3. **Off-Main-Thread Web Workers:** Heavy ONNX neural inference and `AVIF`/`WebP`/`MozJPEG` encoding run inside dedicated worker threads (`public/workers/encoder.js`), keeping sliders and canvas interactions at 60 fps.
4. **Single-Origin Offline PWA:** Powered by `@serwist/next`, static shells and cached WASM/ONNX models work offline across the entire suite with a dedicated `/offline` fallback.
5. **Edge Locale Negotiation (`i18n`):** `middleware.ts` inspects `Accept-Language` headers and `NEXT_LOCALE` cookies to route cleanly between `/en` and `/es`.

---

## 🔒 Verifiable Privacy & Network Matrix

<p align="center">
  <a href="https://ccut.app/en/privacy">
    <img src="docs/screenshots/09-verifiable-privacy-sandbox.webp" alt="ClearCut Verifiable Privacy Sandbox Architecture" width="100%" />
  </a>
</p>

Every tool's runtime behavior is transparent and directly auditable via **DevTools → Network**:

| Tool / Workspace | Execution Layer | File Network Traffic | Account Required |
| :--- | :--- | :--- | :---: |
| **AI Background Remover** | Local (`ONNX Runtime Web` + `WASM`) | `0 bytes` sent | No |
| **WASM Image Optimizer** | Local (`WASM` Web Worker) | `0 bytes` sent | No |
| **EXIF Forensic Sanitizer** | Local (`exifr` + `Canvas 2D`) | `0 bytes` sent | No |
| **Aspect Ratio & 3D Fitter** | Local (`Canvas 2D` + `WebGL`) | `0 bytes` sent | No |
| **CSS Gradient & Chroma Studio** | Local (`Canvas` Pixel Buffer) | `0 bytes` sent | No |
| **Favicon & PWA Bundler** | Local (`Canvas` + `JSZip`) | `0 bytes` sent | No |
| **Studio Lab Modules (50 Queued)** | Local (`WASM` / `Canvas` / `WebCodecs`) | `0 bytes` sent | No |
| **Latent (Multimodal AI)** | Cloud BYOK (`AES-256-GCM` Local Vault) | Direct to user's chosen AI provider / Drive | Optional OAuth |

---

## 🔧 Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Framework & UI** | [Next.js 16](https://nextjs.org/) (App Router), [React 19](https://react.dev/), [TypeScript 7](https://www.typescriptlang.org/) |
| **Design System** | [Tailwind CSS 4](https://tailwindcss.com/), [Radix UI Primitives](https://www.radix-ui.com/), [Lucide Icons](https://lucide.dev/), Fontsource (`Albert Sans`, `Urbanist`, `Caveat`) |
| **WASM & AI Runtime** | `@imgly/background-removal` (ONNX/WASM), `@jsquash/avif`, `@jsquash/webp`, `@jsquash/jpeg` |
| **Media & Archive Utilities** | `exifr` (EXIF parser), `colorthief` (quantization), `jszip` (ZIP bundling), `html-to-image` |
| **PWA & Offline** | [`@serwist/next`](https://serwist.pages.dev/) (Service Worker & local runtime caching) |
| **Observability & QA** | [Sentry](https://sentry.io/), [Vitest](https://vitest.dev/) (Unit & Security tests), [Playwright](https://playwright.dev/) (Chromium E2E), GitHub Actions |
| **Package Manager** | [`pnpm`](https://pnpm.io/) |

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** `>= 22.x` (LTS recommended)
- **pnpm** `>= 10.x` (configured with `pnpm@12.21.0` via Corepack)

### Local Development

1. **Clone the repository:**
   ```bash
   git clone https://github.com/fabianhermar/clearcut-studio.git
   cd clearcut-studio
   ```

2. **Install dependencies:**
   ```bash
   pnpm install
   ```

3. **Configure environment variables *(optional)*:**
   All local suite tools run out of the box with zero configuration. To test **Google Drive OAuth sync** inside *Latent*, copy `.env.example` to `.env.local` and set `GOOGLE_CLIENT_ID`:
   ```bash
   cp .env.example .env.local
   ```

4. **Start the development server:**
   ```bash
   pnpm dev
   ```
   Open [http://localhost:3000](http://localhost:3000) — you will be automatically routed to `/en` or `/es` based on your browser locale.

> [!TIP]
> Deep-link directly into any active workspace using query parameters — e.g. `https://ccut.app/en?tool=background-remover` or `https://ccut.app/en?tool=image-optimizer`.

---

## ☁️ Deploying to Cloudflare

The app runs on Cloudflare Workers through [OpenNext](https://opennext.js.org/cloudflare). See [docs/DEPLOY_CLOUDFLARE.md](docs/DEPLOY_CLOUDFLARE.md).

---

## 🧪 Testing, Security & CI Gate

Every pull request and push to `main` passes through an automated **CI Quality, Security & E2E Gate** (`.github/workflows/ci.yml`):

```bash
# Static type-checking across the entire codebase
pnpm typecheck

# Run unit & security test suites (Vitest)
pnpm test:unit

# Audit dependencies for high/critical vulnerabilities
pnpm security:audit

# Production build verification
pnpm build

# End-to-end browser tests (Playwright Chromium)
pnpm test:e2e

# Same suite against the Cloudflare build in the local Workers runtime
pnpm cf:build && pnpm test:e2e:workers

# Complete verification pipeline
pnpm test:all
```

---

## 📂 Project Structure

```text
clearcut-studio/
├── app/
│   ├── [lang]/                 # Localized App Router pages (/en & /es)
│   │   ├── about/              # Local-first architecture & mission
│   │   ├── blog/               # Technical & product articles (Markdown)
│   │   ├── brand/              # Manifesto, sub-studio architecture & SVG Brand Lab
│   │   ├── pricing/            # Free forever & community sponsorship model
│   │   ├── privacy/            # Verifiable per-tool privacy specification
│   │   └── terms/              # Terms of use
│   ├── api/                    # Opt-in Latent AI & Google Drive OAuth routes
│   └── offline/                # Offline PWA fallback route
├── components/
│   ├── ai-streamer/            # Latent (BYOK multimodal workspace & AES-256 Vault)
│   ├── aspect-ratio-fitter/    # Aspect Ratio & 3D Canvas Fitter workspace
│   ├── background-remover/     # ONNX AI Background Remover + manual brush editor
│   ├── batch-watermarker/      # Studio Lab QA: Bulk watermarking module
│   ├── exif-stripper/          # EXIF metadata forensic inspector & sanitizer
│   ├── favicon-generator/      # Favicon & PWA asset bundler
│   ├── gradient-extractor/     # Dominant palette & CSS gradient studio
│   ├── image-optimizer/        # WASM AVIF/WebP/MozJPEG optimizer workspace
│   ├── landing/                # Suite hero, catalog, workflows, privacy sandbox & footer
│   ├── mockup-generator/       # Studio Lab QA: Framed device mockup studio
│   ├── studio/                 # Shared studio shell, dropzone, icons & vector logos
│   └── ui/                     # Accessible Radix UI + Tailwind primitives
├── dictionaries/               # English (en.json) & Spanish (es.json) translations
├── docs/screenshots/           # High-DPI desktop & mobile documentation assets
├── lib/
│   ├── catalog/                # Active tools, 50-module Studio Lab catalog & discipline types
│   └── ...                     # AI Vault crypto, dictionary loader & core utilities
├── public/
│   ├── logos/                  # Official SVG light/dark brand assets
│   ├── wasm/                   # Compiled libavif, libwebp & MozJPEG WASM binaries
│   └── workers/                # Dedicated Web Worker scripts
├── tests/                      # Vitest unit/security suites & Playwright E2E specs
├── middleware.ts               # Locale negotiation & routing
├── worker.ts                   # Cloudflare Worker entry (OpenNext + Sentry)
└── wrangler.jsonc              # Cloudflare configuration
```

---

## 🤝 Community, Governance & Support

ClearCut Studio is free to use, ad-free, and engineered without paywalls or watermarks. We welcome bug reports, UX refinements, performance optimizations, and new local-first WASM module proposals:

- 💬 **[GitHub Discussions](https://github.com/fabianhermar/clearcut-studio/discussions):** Propose new local tools, vote on Studio Lab priorities, or share workflows.
- 📜 **[Contributing Guide (`CONTRIBUTING.md`)](./CONTRIBUTING.md):** Architecture guidelines, i18n rules, and PR verification checklist.
- 🛡️ **[Security Policy & Advisories (`SECURITY.md`)](./SECURITY.md):** Security headers, COOP/COEP policy, and responsible vulnerability disclosure.
- 🤝 **[Code of Conduct (`CODE_OF_CONDUCT.md`)](./CODE_OF_CONDUCT.md):** Community standards.
- 🐛 **[Issue Tracker](https://github.com/fabianhermar/clearcut-studio/issues):** Report reproducible bugs or track enhancements.

If ClearCut Studio saves you time or replaces paid cloud subscriptions, consider supporting ongoing development:

<a href="https://www.buymeacoffee.com/fabianhermar" target="_blank" rel="noopener noreferrer">
  <img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me A Coffee" height="48" width="174" />
</a>

---

## 📄 License

> [!CAUTION]
> **Source-Available Noncommercial License:** ClearCut Studio is licensed under the **[PolyForm Noncommercial License 1.0.0](./LICENSE.md)** — it is **not** licensed for commercial redistribution or commercial SaaS hosting without explicit permission.

- **Permitted:** Personal projects, academic & educational use, public research, charitable/nonprofit organizations, and learning or contributing to the repository.
- **Restricted:** Commercial redistribution or offering ClearCut Studio as a paid/monetized commercial service requires a separate commercial agreement from the copyright holder.

Copyright &copy; [Fabian Herrera](https://fabianh.me) ([ccut.app](https://ccut.app)). See [LICENSE.md](./LICENSE.md) for the full legal text and required notices.
