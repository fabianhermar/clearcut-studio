---
title: "Changelog: Meet Latent, 5-Discipline Brand Identity, Experimental Credits & Security Hardening"
author: "Fabian H."
authorRole: "Founder"
date: "2026-12-12"
category: "Updates"
summary: "A complete breakdown of ClearCut Studio's latest release: rebranding Prompt Studio to Latent, new 2026 AI models with fixed 1K–8K resolution support, five vector sub-brand logos, optional experimental credits, and a full security and privacy audit."
image: "/blog/full-suite-evolution.webp"
---

# Changelog: Meet Latent, 5-Discipline Brand Identity, Experimental Credits & Security Hardening

Over the past few weeks we have shipped one of the most comprehensive updates since **ClearCut Studio** launched. This changelog documents—with full transparency—every product, design, engineering, and security improvement now live across the platform.

---

## 1. Prompt Studio Evolves into **Latent**

We have renamed our generative AI workspace from *Prompt Studio* to **Latent**.

### Why the rename?
What started as a prompt experiment has matured into a multi-provider creative studio supporting real-time image streaming, editing, video, and audio. **Latent** directly references the generative *latent space* and fits cleanly into ClearCut Studio's editorial, tool-first identity.

- All UI surfaces, navigation, and URLs now use `?tool=latent`, while preserving full backwards compatibility with `?tool=ai-image-streamer` so existing bookmarks keep working seamlessly.

---

## 2. New 2026 AI Models & Real Resolution Support (1K, 2K, 4K, and 8K)

During intensive testing, we uncovered a frustrating issue: even when selecting **2K** or **4K** on supported models, several generations silently fell back to **1K**.

### What we fixed
We audited and rebuilt the resolution adapters across every provider integrated into **Latent** (**Google Gemini, OpenAI, xAI, Black Forest Labs / FLUX, ByteDance Seedream via fal.ai, and custom endpoints**):
- Exact dimensions, `imageSize` flags, and aspect ratios now propagate end-to-end without falling back to provider defaults.
- Added support for the latest 2026 generation models:
  - **Google Nano Banana 3** (with native resolution support up to **8K**).
  - **OpenAI GPT Image 2.6 Sunburst & Flare**.
  - **xAI Grok Imagine Image 2.0**.
  - **Black Forest Labs FLUX.2 Max & FLUX.2 Pro**.
  - **ByteDance Seedream v5.5** (via fal.ai).
- Updated our unit and Playwright E2E test suites to continuously verify per-model resolution gating and prevent regressions.

---

## 3. 100% Free Local Tools + Experimental, Optional Credits & Subscription

We want our commitment to remain crystal clear:

> **Every local tool in ClearCut Studio (Background Remover, Image Optimizer, EXIF Stripper, Gradient Extractor, Favicon Generator, Aspect Ratio Fitter, and upcoming local utilities) remains completely free, local-first, and usable without an account.**

### Why introduce Pricing & Credits?
Many users told us they want to use **Latent** without creating accounts across multiple AI vendors, managing separate API keys, or configuring individual billing portals. To support both workflows without paywalling anyone, we built a **hybrid mode**:

1. **BYOK (Bring Your Own Key) — Free on ClearCut:** Continue bringing your own API keys—encrypted locally in your browser with AES-256-GCM—without paying ClearCut Studio a cent.
2. **Managed Credits / Subscription (Experimental & 100% Optional):** Built solely for users who prefer a single unified balance instead of managing provider keys. We designed three credit packs (**Lumen** 500 credits, **Prism** 1,800 credits, and **Spectrum** 4,800 credits) alongside the **Latent Pass** monthly subscription (2,000 credits/month), processed through an external Merchant of Record.

### Why is it labeled Experimental?
The credit checkout flow is explicitly marked as **Experimental** and availability-gated while we finalize managed provider operations—ensuring no user purchases credits before full availability is guaranteed. In addition:
- Pricing includes a transparent resolution breakdown showing estimated image counts across **1K, 2K, 4K, and 8K**, since higher resolutions require more compute.
- Every balance event is recorded in an auditable transaction history with **automatic refunds** on upstream provider failures and verifiable usage checks for refund requests.
- Optional user accounts (email + one-click **Google, Microsoft, and GitHub** sign-in) are available strictly for linking balances and subscriptions.

---

## 4. Brand Umbrella Architecture: 5 Disciplines with Dedicated Vector Logos

As ClearCut Studio expands, grouping every tool under one generic label no longer reflected how creators actually work. We organized the **ccut.app** ecosystem into **five focused disciplines**:

- **ClearCut Photo:** Photography, background removal, darkroom tuning, and image optimization—featuring a **real camera lens** with optical bezel and glass specular highlights seated flush into the sweeping stroke.
- **ClearCut Docs:** Local document hygiene, conversion, and PDF utilities—featuring a crisp **folded document sheet** anchored directly onto the stroke.
- **ClearCut Media:** Video frames, audio, and multimedia workflows—featuring a **cinema film frame with play prism** fused seamlessly to the stroke.
- **ClearCut Design:** Brand systems, palettes, favicons, and vector composition—featuring an angled **vector pen nib** whose dark collar connects flush to the paint stroke.
- **ClearCut Dev:** Developer utilities, metadata inspection, and web assets—featuring a **code terminal `</>`** seated directly onto the stroke.

### Built from the exact DNA of ClearCut Studio
Every sub-brand logo preserves the exact sweeping `C` stroke, the **7 signature sparkles** along its inner axis, and the **same custom geometric `<path>` alphabet** used in `STUDIO`—ensuring 100% visual cohesion and crisp vector rendering anywhere with zero external font dependencies.

We also upgraded the interactive **Brand Lab** at `/brand`: use the top selector pills (**Studio, Photo, Docs, Media, Design, Dev**) to inspect all 6 identities across 5 surfaces, toggle the `1x` clearspace grid, view all **6 official variants** (Primary Light, Darkroom, Standalone Isotype, Monochrome Black, Monochrome White, and Monochrome Isotype) side by side, and export straight to **SVG** or **4× PNG**.

---

## 5. Security Inspections, Privacy & Corporate Legal Framework

Alongside product and brand work, we completed a full-stack security audit across HTTP headers, client execution, webhooks, and Postgres:

- **Hardened Content-Security-Policy (CSP):** Deployed strict HTTP security headers protecting against script injection while preserving controlled compatibility for the local **ONNX / WebAssembly** background removal engine (also resolving dynamic WASM module loading issues in the browser).
- **Responsible disclosure (`security.txt`):** Published `/.well-known/security.txt` following RFC 9116.
- **Privacy-first telemetry migration:** Removed Microsoft Clarity entirely and switched to lightweight, privacy-respecting analytics with zero invasive session recordings.
- **Account isolation & verified billing:** Enforced strict per-user data isolation at the database layer, server-only atomic balance operations, and cryptographic verification of all billing events before crediting or reversing any transaction.
- **Corporate Legal Docs v2.0 & Official Support:** Rewrote our **Privacy Policy** and **Terms & Conditions** to enterprise-grade v2.0 standards covering local processing, BYOK, experimental credits, and refunds, and launched official support at **support@ccut.app**.

---

## 6. UI Polish, Dependency Hygiene & Build Stability

- **Interactive Optical 404 Page:** Designed a custom camera viewfinder 404 screen with an animated inspecting loupe that stays true to our *Optical Atelier* visual language.
- **Streamlined Header:** Removed the redundant *Open Studio* button from the top navigation bar so the Hero actions, language switcher, and account controls breathe cleanly.
- **Dependency & CI/CD Cleanup:** Removed deprecated stub type packages (`@types/colorthief` and `@types/jszip`) and aligned dependency pins with strict supply-chain release-age policies in production builds.

---

We will keep building under the same core rule: **engineering rigor, verifiable privacy, and free local tools for everyone**. Questions or feedback? Reach us anytime at **support@ccut.app**.

*— The ClearCut Studio Team*
