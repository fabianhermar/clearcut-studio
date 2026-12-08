---
title: "ClearCut Studio Evolves: From Image Editor to a Complete Local-First Web Suite"
author: "Fabian H."
authorRole: "Founder & Lead Developer"
date: "2026-12-07"
category: "Updates"
summary: "Why we are keeping ClearCut Studio unified on a single domain (ccut.app) and expanding into 6 disciplines and 50 Studio Lab modules—covering images, documents, media, design, and engineering with 0 bytes uploaded."
image: "/blog/full-suite-evolution.webp"
---

# ClearCut Studio Evolves: One Local Studio for Images, Documents, Media & Design

When we first launched **ClearCut Studio**, our goal was focused and concrete: prove that everyday visual tasks like AI background removal and AVIF/WebP compression could execute **100% inside the browser**—with zero server uploads, zero watermarks, and zero subscriptions.

Along the way, we realized the problem was far broader. The exact same friction people face when editing a photo shows up every time they need to **merge a private PDF, scan lecture notes, trim a short video, vectorize a logo, or strip GPS metadata before sharing**: ad-cluttered sites, arbitrary daily quotas, and mandatory cloud uploads of sensitive personal files.

Today we are announcing the evolution of **ClearCut Studio** into a **complete local-first web suite**, engineered not only for developers and designers, but for **students, photographers, entrepreneurs, and everyday users**.

---

## Why We Kept ClearCut Studio — and a Single Domain (`ccut.app`)

As we planned this expansion, we faced two defining product and architectural decisions: *should we rebrand?* and *should each category live on a separate subdomain?*

Both answers pointed in the same strategic direction:

1. **The true contract behind *ClearCut Studio*:**
   - **Clear** stands for transparent, verifiable privacy (`0 bytes` uploaded across all local tools).
   - **Cut** stands for direct, zero-bloat precision without forced sign-ups or paywalls.
   - **Studio** is the umbrella that empowers the platform to expand beyond images into documents, media, design, and engineering.

2. **One origin (`ccut.app`), one installable offline PWA:**
   Rather than scattering tools across disconnected subdomains, the entire suite lives on `ccut.app`. That lets your browser share cached **WebAssembly & ONNX runtimes offline**, keep your **AES-256-GCM encrypted vault** unified, install ClearCut as a **single PWA** on desktop or mobile, and chain local workflows in RAM with zero quality loss.

---

## What Is Live Today — and What Is in QA

### 7 Active Production Tools
Available right now with no account and no caps:

1. **AI Background Remover (`ONNX + WASM`):** Automated subject, portrait, and product cutouts with a manual refine brush.
2. **WASM Image Optimizer & Converter:** Native `libavif`, `libwebp`, and `MozJPEG` Web Worker codecs with a live Split/Loupe comparator.
3. **EXIF Forensic Sanitizer:** Inspect and strip GPS coordinates, camera serials, and timestamps via clean Canvas pixel re-encoding.
4. **Aspect Ratio & 3D Fitter:** Adapt photos to `1:1`, `4:5`, `9:16`, and `16:9` without cropping using Smart Blur and Mesh backdrops.
5. **CSS Gradient & Chroma Studio:** Live pixel eyedropper, WCAG contrast verification, and one-click CSS / Tailwind v4 exports.
6. **Favicon & PWA Bundler:** Ready-to-drop 12-file `.zip` containing `favicon.ico`, Apple/Android icons, and web manifest markup.
7. **Prompt Studio (Opt-In BYOK):** Multimodal workspace for batch image streaming (`2–8×`), AI video, and audio using your own locally encrypted (`AES-256-GCM`) API keys and optional Google Drive sync.

### 2 Modules in Final QA (`Studio Lab`)
Currently undergoing final testing prior to public activation:
* **Framed — Mockup & Device Framer:** Turn raw screenshots into polished macOS, browser, iPhone, iPad, and 3D presentations.
* **Batch Watermarker:** Stamp typographic signatures or PNG brand logos across dozens of photos with single-click `.zip` export.

---

## The Roadmap: 50 Modules Across 6 Disciplines

To keep a growing studio intuitive and scannable, **Studio Lab** is organized into **six focused disciplines**—all designed for local on-device execution:

* **01 // Everyday & Privacy:** Private PDF Suite (merge, split, compress, sign), ID & Passport Photo Studio, Privacy Redactor (faces, plates & sensitive data), Sticker & Avatar Maker, Photo Collage, Quick Screenshot Annotator (`Ctrl+V`), Universal Batch Converter, Bulk HEIC Converter, Wallpaper Studio, and Safe QR Scanner.
* **02 // Study & Documents:** Document & Whiteboard Scanner (4-point perspective correction), Local OCR text extractor, Exact Target-Size Compressor (`< 500 KB`, `< 2 MB`), Lecture Audio & Local Transcriber, Local Screen & Webcam Recorder, Notes/Markdown to Slides, and Poster & Print Sheet Maker.
* **03 // Commerce & Social:** E-Commerce Product Studio (pure white backdrops & studio shadows), Seamless Carousel Splitter, Permanent Brand QR Generator, Thumbnail & Cover Studio (safe-zone guides), Batch Promo Badges, and Digital vCard Studio.
* **04 // Darkroom & Media:** Magic Eraser, Crop & Upscale, RAW Converter (`CR2`, `NEF`, `ARW`, `DNG`), LUT & Film Color Lab (`.cube` WebGL), Photo Culling & Sync Loupe, Editorial & Polaroid EXIF Frames, Short Video & GIF Studio, HD Video Frame Grabber, EXIF Batch Renamer, and Quick Audio Editor.
* **05 // Design Atelier:** OKLCH Color Palette Generator, Image Vectorizer (`Raster → SVG`), Accessibility & Vision Simulator, Patterns/Textures/Dithering, Shadow & Glassmorphism Studio, Font Inspector & WOFF2 Studio, and Moodboard & Brand Sheet Builder.
* **06 // Engineering & Web:** Responsive Images (`srcset`), SVG Optimizer, Open Graph & Social Cards, Code & Terminal Snapshots, Visual Pixel Diff Inspector, Sprite Sheet & Atlas Packer, Base64 & Inline SVG Inspector, and Placeholder & Avatar Generator.

---

## Verifiable Engineering: Hardened Gates Before Every Release

Scaling into a full studio demands enterprise-grade engineering discipline. Alongside this expansion, we strengthened our automated quality and security pipeline:

* **Static code & dependency auditing** on every commit (zero leaked secrets, zero dangerous sinks, automated vulnerability checks).
* **SSRF protection & strict API validation** across opt-in Prompt Studio routes.
* **Hardened HTTP headers (`COOP`, `COEP`, `HSTS`, `X-Frame-Options: DENY`)** verified continuously via Playwright E2E tests.
* **Gated production deployments:** No build ships to Vercel unless TypeScript, dependency audits, unit/security suites, production build, and Playwright E2E checks all pass 100%.

---

## What Comes Next

Studio Lab modules will ship progressively as each one passes WebAssembly performance benchmarks and our zero-upload (`0 B`) network audit.

Explore the studio today at **[ccut.app](https://ccut.app/en)** and let us know in **GitHub Discussions** which of the 50 upcoming modules you want us to prioritize first.
