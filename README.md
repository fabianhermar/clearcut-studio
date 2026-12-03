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
    <strong>The privacy-first browser image studio powered by WebAssembly &amp; on-device AI.</strong>
    <br />
    Remove backgrounds, compress to AVIF/WebP, strip EXIF metadata, extract CSS gradients, generate favicons, and stream multimodal AI assets — directly in your browser.
  </p>

  <p align="center">
    <a href="https://github.com/fabianhermar/clearcut-studio/actions/workflows/ci.yml"><img src="https://github.com/fabianhermar/clearcut-studio/actions/workflows/ci.yml/badge.svg" alt="CI Quality, Security & E2E Gate" /></a>
    <a href="https://ccut.app"><img src="https://img.shields.io/badge/Live_App-ccut.app-2563eb?style=flat&logo=vercel&logoColor=white" alt="Live Studio — ccut.app" /></a>
    <a href="https://github.com/fabianhermar/clearcut-studio/discussions"><img src="https://img.shields.io/badge/Community-GitHub_Discussions-7c3aed?style=flat&logo=github&logoColor=white" alt="GitHub Discussions" /></a>
    <a href="https://nextjs.org"><img src="https://img.shields.io/badge/Next.js-16-000000?style=flat&logo=next.js&logoColor=white" alt="Next.js 16" /></a>
    <a href="https://react.dev"><img src="https://img.shields.io/badge/React-19-149eca?style=flat&logo=react&logoColor=white" alt="React 19" /></a>
    <a href="https://webassembly.org"><img src="https://img.shields.io/badge/Engine-WebAssembly_%26_ONNX-654ff0?style=flat&logo=webassembly&logoColor=white" alt="WebAssembly & ONNX" /></a>
    <a href="./LICENSE.md"><img src="https://img.shields.io/badge/License-PolyForm_Noncommercial_1.0.0-0f766e?style=flat" alt="PolyForm Noncommercial 1.0.0" /></a>
  </p>

  <p align="center">
    <a href="https://ccut.app/en"><strong>Launch ccut.app ↗</strong></a> ·
    <a href="#-studio-visual-tour">Visual Tour</a> ·
    <a href="#-mobile--pwa-experience">Mobile</a> ·
    <a href="#-available-tools">Tools</a> ·
    <a href="#-how-it-works">Architecture</a> ·
    <a href="#-getting-started">Getting Started</a> ·
    <a href="#-roadmap--studio-lab">Roadmap</a> ·
    <a href="https://github.com/fabianhermar/clearcut-studio/discussions">Discussions</a> ·
    <a href="./SECURITY.md">Security</a>
  </p>

  <br />

  <a href="https://ccut.app/en">
    <img src="docs/screenshots/01-hero-optical-bench.webp" alt="ClearCut Studio — Interactive Local Optical Bench Hero" width="100%" />
  </a>
  <p align="center">
    <sub><strong>CLEARCUT // LOCAL OPTICAL BENCH</strong> — Six interactive WebAssembly &amp; ONNX instruments running at <code>0 bytes</code> uploaded (<a href="https://ccut.app/en">ccut.app</a>).</sub>
  </p>
</div>

---

## 📖 Table of Contents

- [Overview](#-overview)
- [Studio Visual Tour](#-studio-visual-tour)
- [Mobile & PWA Experience](#-mobile--pwa-experience)
- [Available Tools](#-available-tools)
- [How It Works](#-how-it-works)
- [Privacy & Network Matrix](#-privacy--network-matrix)
- [Tech Stack](#-tech-stack)
- [Getting Started](#-getting-started)
- [Testing & Quality Assurance](#-testing--quality-assurance)
- [Project Structure](#-project-structure)
- [Roadmap & Studio Lab](#-roadmap--studio-lab)
- [Community, Governance & Security](#-community-governance--security)
- [Support the Project](#-support-the-project)
- [License](#-license)

---

## ✨ Overview

**ClearCut Studio** ([ccut.app](https://ccut.app)) is a precision web suite engineered to bring desktop-grade image editing, next-gen compression, forensic privacy sanitization, and frontend asset preparation directly into modern browsers — without subscriptions, watermarks, or invasive cloud uploads.

Instead of uploading sensitive photographs or proprietary product shots to third-party servers, ClearCut executes neural segmentation (`ONNX Runtime Web`), native image codecs (`libavif`, `libwebp`, `MozJPEG`), and pixel pipelines inside isolated **Web Workers** and **HTML5 Canvas** memory on your own machine.

> [!IMPORTANT]
> **Verifiable Zero-Upload Guarantee:** All core image processing, compression, metadata stripping, and asset generation tools run **100% locally on your device**. Zero bytes of your images are ever transmitted to ClearCut servers.

---

## 🎬 Studio Visual Tour

### Precision Darkroom & WASM Codec Telemetry
Real-time `AVIF`, `WebP`, `MozJPEG`, and `PNG` encoding inside a dedicated Web Worker, complete with a live **Split / Loupe** optical comparator and byte-exact savings metrics:

<p align="center">
  <a href="https://ccut.app/en?tool=image-optimizer">
    <img src="docs/screenshots/02-image-optimizer-darkroom.webp" alt="ClearCut WASM Image Optimizer Darkroom" width="100%" />
  </a>
</p>

### Specialized Local Workspaces (`0 B Uploaded`)
Every tool features a dedicated studio layout tailored to its optical or developer workflow:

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

### Prompt Studio — Opt-In Multimodal AI Workspace (`BYOK`)
For heavy generative workflows, **Prompt Studio** provides real-time batch streaming (`2–8×`), AI video & audio synthesis, an `AES-256-GCM` encrypted local API Key Vault, unified session media management, and optional Google Drive sync:

<table>
  <tr>
    <td width="50%" valign="top">
      <a href="https://ccut.app/en?tool=ai-image-streamer">
        <img src="docs/screenshots/03-prompt-studio-workspace.webp" alt="Prompt Studio Batch Image Streaming Bench" width="100%" />
      </a>
      <p align="center">
        <strong>Real-Time Batch Streaming Bench</strong><br />
        <sub>Multi-provider model selector (Gemini, OpenAI, Flux, Grok, Seedream), style references, and 4K batch controls.</sub>
      </p>
    </td>
    <td width="50%" valign="top">
      <a href="https://ccut.app/en?tool=ai-image-streamer">
        <img src="docs/screenshots/03b-prompt-studio-library.webp" alt="Prompt Studio Unified Session Library" width="100%" />
      </a>
      <p align="center">
        <strong>Unified Session Media Library</strong><br />
        <sub>Inspect, filter, batch-resize, export as <code>.zip</code>, or persist generated assets directly to Google Drive.</sub>
      </p>
    </td>
  </tr>
</table>

---

## 📱 Mobile & PWA Experience

ClearCut Studio is built responsive-first and ships as an installable **Progressive Web App (PWA)** powered by `@serwist/next` — bringing local WebAssembly codecs, touch-enabled optical loupes, and drawer navigation to iOS and Android devices with zero horizontal overflow.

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
        <sub>One-tap switching across all 7 active tools &amp; Studio Lab</sub>
      </p>
    </td>
    <td width="25%" valign="top">
      <img src="docs/screenshots/mobile-03-exif.webp" alt="Mobile EXIF Privacy Sanitizer" width="100%" />
      <p align="center">
        <strong>On-the-Go EXIF Stripper</strong><br />
        <sub>Strip GPS location from camera roll photos before sharing</sub>
      </p>
    </td>
    <td width="25%" valign="top">
      <img src="docs/screenshots/mobile-04-prompt-studio.webp" alt="Mobile Prompt Studio" width="100%" />
      <p align="center">
        <strong>Mobile Prompt Studio</strong><br />
        <sub>Stream multimodal batches &amp; sync to Drive from any phone</sub>
      </p>
    </td>
  </tr>
</table>

---

## 🧰 Available Tools

<p align="center">
  <img src="docs/screenshots/08-studio-workbench-catalog.webp" alt="ClearCut Studio Workbench Catalog" width="100%" />
</p>

ClearCut Studio currently ships **7 production-ready tools**, accessible in both **English (`/en`)** and **Spanish (`/es`)**:

### 1. AI Background Remover (`?tool=background-remover`)
Isolate complex subjects, hair strands, portraits, and e-commerce products in seconds using in-browser neural networks.
- **Engine:** `@imgly/background-removal` (`ONNX` + `WebAssembly`) running inside a dedicated Web Worker.
- **Interactive Refinement:** Manual restore/erase brush, custom solid or transparent backdrops, aspect-ratio cropping, and live brightness, contrast, saturation, and temperature controls.
- **Clean Export:** Full-resolution `PNG`, `WebP`, or `AVIF` downloads with zero watermarks.

### 2. WASM Image Optimizer & Converter (`?tool=image-optimizer`)
Compress heavy raster images by up to **90%** without perceptible quality loss, or transcode between modern web formats.
- **Engine:** Native C/C++/Rust encoders compiled to WebAssembly via `@jsquash` (`libavif`, `libwebp`, and `MozJPEG`).
- **Visual Calibration:** Real-time interactive Before/After split-screen slider, `1×`/`2×`/`4×` zoom loupe, quality presets, and exact byte-level savings telemetry.

### 3. EXIF Metadata Stripper (`?tool=exif-stripper`)
Inspect and sanitize hidden tracking metadata embedded inside your photos before publishing them online.
- **Engine:** `exifr` inspection paired with pure pixel re-encoding via the `Canvas 2D` API.
- **What It Removes:** GPS latitude/longitude coordinates, camera serial numbers, lens models, software tags, and capture timestamps — with optional filename anonymization and JSON forensic audit export.

### 4. Aspect Ratio & Canvas Fitter (`?tool=aspect-ratio-fitter`)
Adapt any image to social media or video dimensions (`1:1`, `4:5`, `9:16`, `16:9`, or custom free ratio) without cropping out parts of your original composition.
- **Engine:** Client-side `Canvas 2D` & 3D perspective compositor.
- **Backdrops & Frames:** Smart Gaussian blur fill, 4-stop linear/radial/conic/mesh gradients, solid colors, Swiss editorial frames, or transparent PNG padding.

### 5. CSS Gradient & Palette Extractor (`?tool=gradient-extractor`)
Extract dominant color palettes from any photograph, illustration, or UI screenshot and turn them into production-ready code.
- **Engine:** Client-side RGB pixel quantization (`colorthief`) + live canvas pixel eyedropper.
- **Developer Output:** WCAG contrast ratios, UI Card surface preview, one-click `HEX`/`RGB`/`HSL` swatches, and CSS / Tailwind v4 / SVG gradient exports.

### 6. Favicon & PWA Asset Generator (`?tool=favicon-generator`)
Generate every icon asset modern web applications require from a single master image.
- **Engine:** Local Canvas resizer + `JSZip` bundler.
- **Live Previews & Bundle:** Preview icons across light/dark browser tabs, Google Search results, iOS Home Screen, and Android adaptive masks. Exports a ready-to-drop `.zip` containing `favicon.ico`, `16×16` & `32×32` PNGs, Apple Touch icons, Android icons, `site.webmanifest`, and HTML `<head>` markup.

### 7. Prompt Studio — Multimodal AI Workspace (`?tool=ai-image-streamer`)
A high-throughput creative studio for generating batches of AI images, video, and audio using a **Bring Your Own Key (BYOK)** architecture.
- **Capabilities:** Stream batches of 2–8× images simultaneously, generate AI video and audio across top providers (Google Gemini, OpenAI, xAI Grok, Black Forest Labs FLUX, ByteDance Seedream, Fal.ai, and more), protect credentials inside a client-side `AES-256-GCM` encrypted Vault, batch-resize/edit assets, download `.zip` archives, or sync directly to **Google Drive**.

> [!WARNING]
> **Cloud Exception (`Prompt Studio` Only):** Generative multimodal models exceed local browser hardware limits. Unlike the 6 local tools above, **Prompt Studio** connects to external AI providers using **your own API keys (BYOK)** and optional Google Drive OAuth. No cloud transmission ever happens outside this opt-in workspace, and ClearCut charges zero markup on your API usage.

---

## 🧭 How It Works

ClearCut Studio separates UI rendering from heavy pixel computation using multi-threaded browser primitives and strict cross-origin isolation.

```mermaid
flowchart LR
    subgraph Device["Your Browser (Client Device)"]
        direction TB
        Input["Local Image Input (RAM / ArrayBuffer)"]
        UI["Next.js 16 + React 19 UI (Main Thread)"]
        Worker["Dedicated Web Workers (WASM + ONNX + Canvas 2D)"]
        Export["Instant Local Export (PNG / WebP / AVIF / JPEG / ZIP)"]

        Input --> UI
        UI <-->|"Zero-Copy Transfer"| Worker
        Worker --> Export
    end

    subgraph OptIn["Optional Opt-In Cloud (Prompt Studio Only)"]
        BYOK["External AI Providers (User BYOK API Key)"]
        Drive["Google Drive Sync (Optional User OAuth)"]
    end

    UI -.->|"Explicit BYOK Request"| BYOK
    UI -.->|"Explicit Export"| Drive
```

### Key Architectural Pillars

1. **Zero-Server Pixel Pipeline:** Files dropped into local tools are read directly into browser memory (`Blob` / `ArrayBuffer`). No `multipart/form-data` image uploads hit a backend storage bucket.
2. **Cross-Origin Isolation (`COOP` + `COEP`):** `next.config.mjs` enforces `Cross-Origin-Opener-Policy: same-origin` and `Cross-Origin-Embedder-Policy: require-corp`, unlocking `SharedArrayBuffer` and multi-threaded WebAssembly execution.
3. **Dedicated Web Workers:** CPU-intensive neural inference and `AVIF`/`WebP`/`MozJPEG` encoding run off the main thread (`public/workers/encoder.js` & ONNX workers), keeping sliders and canvas interactions responsive.
4. **Progressive Web App (PWA) & Offline Support:** Powered by `@serwist/next`, static app shells and cached assets work seamlessly offline (with a dedicated `/offline` fallback).
5. **Automatic Internationalization (i18n):** Edge/request negotiation (`proxy.ts`) detects `Accept-Language` headers and `NEXT_LOCALE` cookies to serve `/en` or `/es` without external i18n bloat.

> [!NOTE]
> **First-Run Model & Codec Caching:** The first time you launch the AI Background Remover or WASM Image Optimizer, your browser downloads static ONNX neural weights and `.wasm` binaries from the CDN into local browser cache. Subsequent runs execute instantly — even if you disconnect from the internet.

---

## 🔒 Privacy & Network Matrix

<p align="center">
  <a href="https://ccut.app/en/privacy">
    <img src="docs/screenshots/09-verifiable-privacy-sandbox.webp" alt="ClearCut Verifiable Privacy Sandbox Architecture" width="100%" />
  </a>
</p>

Every tool's runtime behavior is transparent and verifiable directly from your browser's **DevTools → Network** tab:

| Tool | Execution Layer | Image Network Traffic | Account Required |
| :--- | :--- | :--- | :---: |
| **AI Background Remover** | Local (`ONNX Runtime Web` + `WASM`) | `0 bytes` sent | No |
| **Image Optimizer & Converter** | Local (`WASM` Web Worker) | `0 bytes` sent | No |
| **EXIF Metadata Stripper** | Local (`exifr` + `Canvas 2D`) | `0 bytes` sent | No |
| **Aspect Ratio Fitter** | Local (`Canvas 2D`) | `0 bytes` sent | No |
| **CSS Gradient Extractor** | Local (`Canvas` Pixel Buffer) | `0 bytes` sent | No |
| **Favicon & PWA Generator** | Local (`Canvas` + `JSZip`) | `0 bytes` sent | No |
| **Prompt Studio (Multimodal AI)** | Cloud BYOK (`AES-256-GCM` Local Vault) | Direct to chosen AI provider / Google Drive | Optional OAuth |

---

## 🔧 Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Framework & UI** | [Next.js 16](https://nextjs.org/) (App Router), [React 19](https://react.dev/), [TypeScript 7](https://www.typescriptlang.org/) |
| **Styling & Design System** | [Tailwind CSS 4](https://tailwindcss.com/), [Radix UI Primitives](https://www.radix-ui.com/), [Lucide Icons](https://lucide.dev/), Fontsource (`Albert Sans`, `Urbanist`, `Caveat`) |
| **WASM & AI Processing** | `@imgly/background-removal` (ONNX/WASM), `@jsquash/avif`, `@jsquash/webp`, `@jsquash/jpeg` |
| **Media & Archive Utilities** | `exifr` (EXIF parser), `colorthief` (quantization), `jszip` (ZIP bundling), `html-to-image` |
| **PWA & Offline** | [`@serwist/next`](https://serwist.pages.dev/) (Service Worker & asset caching) |
| **Testing & CI** | [Vitest](https://vitest.dev/) (Unit & Security tests), [Playwright](https://playwright.dev/) (Chromium E2E), GitHub Actions |
| **Package Manager** | [`pnpm`](https://pnpm.io/) |

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** `>= 22.x` (LTS recommended)
- **pnpm** `>= 10.x` (configured with `pnpm@12.21.0` via Corepack)

### Installation & Local Development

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
   All local image tools work out of the box with zero configuration. If you want to test **Google Drive OAuth sync** inside *Prompt Studio*, copy `.env.example` to `.env.local`:
   ```bash
   cp .env.example .env.local
   ```
   Then set your `GOOGLE_CLIENT_ID` in `.env.local`.

4. **Start the development server:**
   ```bash
   pnpm dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser. You will be automatically routed to `/en` or `/es` based on your browser locale.

> [!TIP]
> You can deep-link directly into any studio workspace using query parameters — for example: `https://ccut.app/en?tool=background-remover` or `http://localhost:3000/en?tool=image-optimizer`.

---

## 🧪 Testing & Quality Assurance

Every pull request and push to `main` passes through an automated **CI Quality, Security & E2E Gate** (`.github/workflows/ci.yml`):

```bash
# Type-check the entire TypeScript codebase
pnpm typecheck

# Run unit & security test suites (Vitest)
pnpm test:unit

# Audit dependencies for high/critical vulnerabilities
pnpm security:audit

# Build production bundle
pnpm build

# Run end-to-end browser tests (Playwright Chromium)
pnpm test:e2e

# Run the complete verification pipeline (Typecheck + Unit + Build + E2E)
pnpm test:all
```

---

## 📂 Project Structure

```text
clearcut-studio/
├── app/
│   ├── [lang]/                 # Localized App Router pages (/en & /es)
│   │   ├── about/              # Mission & project story
│   │   ├── blog/               # Technical & product articles (Markdown)
│   │   ├── brand/              # Brand manifesto, swatches & logo playground
│   │   ├── pricing/            # Free forever & sponsorship model
│   │   ├── privacy/            # Verifiable per-tool privacy specification
│   │   └── terms/              # Terms of use
│   ├── api/                    # Opt-in Prompt Studio AI & Google Drive OAuth routes
│   └── offline/                # Offline PWA fallback route
├── components/
│   ├── ai-streamer/            # Prompt Studio (BYOK multimodal workspace & AES-256 Vault)
│   ├── aspect-ratio-fitter/    # Aspect Ratio & 3D Canvas Fitter workspace
│   ├── background-remover/     # ONNX AI Background Remover + brush editor
│   ├── batch-watermarker/      # Studio Lab: Bulk watermarking module
│   ├── exif-stripper/          # EXIF metadata forensic inspector & cleaner
│   ├── favicon-generator/      # Favicon & PWA bundle generator
│   ├── gradient-extractor/     # Dominant palette & CSS gradient generator
│   ├── image-optimizer/        # WASM AVIF/WebP/MozJPEG optimizer workspace
│   ├── landing/                # Marketing sections, Optical Bench & privacy visuals
│   ├── mockup-generator/       # Studio Lab: Framed device mockup studio
│   ├── studio/                 # Shared studio shell, dropzone & vector logos
│   └── ui/                     # Accessible Radix UI + Tailwind primitives
├── dictionaries/               # English (en.json) & Spanish (es.json) translations
├── docs/
│   └── screenshots/            # High-DPI desktop & mobile documentation assets
├── lib/                        # Tool catalog, AI Vault crypto & core helpers
├── public/
│   ├── logos/                  # Official SVG light/dark brand assets
│   ├── wasm/                   # Compiled libavif, libwebp & MozJPEG WASM binaries
│   └── workers/                # Dedicated Web Worker scripts
├── tests/                      # Vitest unit suites & Playwright E2E specs
└── proxy.ts                    # Locale detection & routing proxy
```

---

## 📍 Roadmap & Studio Lab

ClearCut Studio continuously expands its suite of browser-native utilities. Upcoming modules are developed in two stages:

### Stage 1 — In Testing (`Studio Lab`)
- [x] **Core Engine & UI Scaffolding** → Currently undergoing QA before public activation:
  - **Framed — Mockup & Device Framer (`mockup-generator`):** Turn raw screenshots into polished presentations using macOS windows, browser chrome, iPhone, iPad, laptop, desktop, and 3D frames.
  - **Batch Watermarker (`batch-watermarker`):** Apply custom typography or PNG brand logos across dozens of photographs simultaneously with single-click `.zip` export.

### Stage 2 — Planned Local Tools
- [ ] **Magic Eraser (`magic-eraser`):** In-browser smart object and distraction removal with natural background reconstruction.
- [ ] **Crop & Upscale (`crop-upscale`):** Precision aspect-ratio cropping paired with edge-preserving super-resolution upscaling.
- [ ] **Bulk HEIC Converter (`heic-converter`):** Batch-convert mobile `HEIC`/`HEIF` photos into universally compatible `JPG`, `PNG`, or `WebP` locally.
- [ ] **RAW Photo Viewer & Converter (`raw-converter`):** Inspect and develop digital camera `CR2`, `NEF`, `ARW`, and `DNG` files directly in the browser.
- [ ] **Responsive Images Generator (`responsive-images`):** Automatically generate multi-breakpoint image variants and ready-to-paste HTML `srcset` markup.
- [ ] **SVG Optimizer (`svg-optimizer`):** Strip redundant vector nodes, editor metadata, and unused attributes for clean inline SVG embedding.
- [ ] **Color Palette System Generator (`color-palette`):** Harmonize and export complete UI color scales to `HEX`, `OKLCH`, JSON design tokens, and CSS variables.

---

## 🤝 Community, Governance & Security

We welcome bug reports, UX improvements, performance optimizations, and new client-side tool proposals! Join our community and review our governance documents before participating:

- 💬 **[GitHub Discussions](https://github.com/fabianhermar/clearcut-studio/discussions):** Share workflows, propose new local WASM tools, or ask questions.
- 📜 **[Contributing Guide (`CONTRIBUTING.md`)](./CONTRIBUTING.md):** Development workflow, architecture rules, i18n requirements, and PR checklist.
- 🛡️ **[Security Policy & Advisories (`SECURITY.md`)](./SECURITY.md):** Supported versions, security headers, and how to privately report vulnerabilities.
- 🤝 **[Code of Conduct (`CODE_OF_CONDUCT.md`)](./CODE_OF_CONDUCT.md):** Standards for maintaining a respectful, inclusive community.
- 🐛 **[Issue Tracker](https://github.com/fabianhermar/clearcut-studio/issues):** Report reproducible bugs or track enhancements.

---

## 💙 Support the Project

ClearCut Studio is free to use, ad-free, and built without paywalls or watermarks. Maintaining the codebase, refining UI/UX, and hosting static CDN assets takes ongoing time and care. If ClearCut saves you time or subscription costs, consider supporting its development:

<a href="https://www.buymeacoffee.com/fabianhermar" target="_blank" rel="noopener noreferrer">
  <img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me A Coffee" height="48" width="174" />
</a>

---

## 📄 License

> [!CAUTION]
> **Source-Available Noncommercial License:** ClearCut Studio is licensed under the **[PolyForm Noncommercial License 1.0.0](./LICENSE.md)** — it is **not** licensed for commercial redistribution or commercial SaaS hosting without explicit permission.

- **Permitted:** Personal projects, academic & educational use, public research, charitable/nonprofit organizations, and learning or contributing to the repository.
- **Restricted:** Commercial use, commercial redistribution, or offering ClearCut Studio as a paid/monetized commercial service requires a separate commercial agreement from the copyright holder.

Copyright &copy; [Fabian Herrera](https://fabianh.me) ([ccut.app](https://ccut.app)). See [LICENSE.md](./LICENSE.md) for the full legal text and required notices.
