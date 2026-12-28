# Contributing to ClearCut Studio

Thank you for your interest in contributing to **ClearCut Studio**! Every bug report, performance improvement, accessibility fix, and new browser-native image tool helps keep professional creative workflows private and accessible.

Please take a moment to review these guidelines before opening an issue or pull request.

---

## 📜 Code of Conduct & License Notice

- By participating in this repository, you agree to abide by our [Code of Conduct](./CODE_OF_CONDUCT.md).
- ClearCut Studio is distributed under the [GNU Affero General Public License v3.0](./LICENSE.md). By submitting a contribution, you agree that your contribution may be distributed under the project's license terms and copyright notices.

---

## 🧭 Architectural Principles

Before building a new feature or modifying an existing tool, keep ClearCut Studio's core engineering rules in mind:

1. **Local-First & Zero Uploads by Default:**
   - Standard image tools **must never upload user files** to external servers or APIs. All pixel decoding, manipulation, and encoding must run client-side via `WebAssembly`, `ONNX Runtime Web`, `HTML5 Canvas`, or `Web Workers`.
   - Any opt-in cloud capability (such as *Prompt Studio* BYOK) must be explicitly isolated, clearly labeled in the UI, and strictly require user-supplied credentials.
2. **Keep the Main Thread Responsive:**
   - Heavy codecs, neural inference, and batch operations belong in **Web Workers** so the React 19 UI stays smooth at 60 FPS.
3. **Cross-Origin Isolation Compatibility:**
   - Production responses serve strict `Cross-Origin-Opener-Policy: same-origin` and `Cross-Origin-Embedder-Policy: require-corp` headers (`next.config.mjs`). Any external asset you reference must respect CORP/CORS isolation so `SharedArrayBuffer` never breaks.
4. **Bilingual Parity (`EN` & `ES`):**
   - ClearCut Studio supports both **English** (`dictionaries/en.json`) and **Spanish** (`dictionaries/es.json`), plus localized metadata in `lib/tools-catalog.ts`. Every user-facing string must be added to **both** locales.
5. **Zero Invasive Telemetry:**
   - Never introduce third-party ad scripts, fingerprinting libraries, or user-file analytics.

---

## 💻 Local Development Setup

### Prerequisites

- **Node.js** `>= 22.x`
- **pnpm** `>= 10.x` (this repo pins `pnpm@12.21.0` via `packageManager`)

### Setup Steps

1. **Fork and clone the repository:**
   ```bash
   git clone https://github.com/<your-username>/clearcut-studio.git
   cd clearcut-studio
   ```

2. **Install dependencies:**
   ```bash
   pnpm install
   ```

3. **Environment variables *(optional)*:**
   Local tools require zero `.env` variables. If you are working on Google Drive OAuth integration for *Prompt Studio*, copy `.env.example`:
   ```bash
   cp .env.example .env.local
   ```

4. **Run the development server:**
   ```bash
   pnpm dev
   ```
   Visit `http://localhost:3000/en` (English) or `http://localhost:3000/es` (Spanish).

---

## 🧪 Verification & Testing Requirements

Our GitHub Actions CI pipeline (`.github/workflows/ci.yml`) enforces strict quality gates. Before opening a Pull Request, run the checks below locally:

| Check | Command | Purpose |
| :--- | :--- | :--- |
| **TypeScript Check** | `pnpm typecheck` | Ensures zero type or JSX errors across strict TypeScript |
| **Unit & Security Tests** | `pnpm test:unit` | Runs Vitest unit and security suites |
| **Dependency Audit** | `pnpm security:audit` | Verifies no high/critical CVEs were introduced |
| **Production Build** | `pnpm build` | Validates Next.js App Router + Serwist PWA compilation |
| **End-to-End Tests** | `pnpm test:e2e` | Runs Playwright Chromium E2E workflows |
| **Full Gate** | `pnpm test:all` | Runs Typecheck + Unit + Build + E2E sequentially |

> [!TIP]
> If this is your first time running Playwright locally, install the Chromium browser binary once via:
> ```bash
> pnpm exec playwright install --with-deps chromium
> ```

---

## 🔀 Pull Request Workflow

1. **Check or open an Issue first** for major UI changes or new tools so we can align on design and scope before you invest coding time.
2. **Create a descriptive branch** off `main`:
   ```bash
   git checkout -b feat/svg-optimizer-worker
   # or: fix/exif-png-chunk-parsing
   ```
3. **Follow Conventional Commit messages:**
   - `feat(optimizer): add lossless WebP preset toggle`
   - `fix(remover): release object URLs after canvas export`
   - `docs(readme): clarify COOP/COEP header requirements`
   - `test(e2e): cover dark-mode favicon preview`
4. **Complete the Pull Request template**, confirming:
   - Zero unsolicited network requests were added to local tools.
   - Both `en` and `es` translations were updated.
   - `pnpm typecheck`, `pnpm test:unit`, and `pnpm build` pass cleanly.

---

## 🆕 Adding a New Studio Tool

If you are implementing one of the planned tools on the [Roadmap](./README.md#-roadmap--studio-lab):

1. Register or update the tool metadata in `lib/tools-catalog.ts` (including `en` and `es` copy, `executionBadge`, and `formats`).
2. Build the tool's isolated workspace inside `components/<tool-slug>/`.
3. Offload heavy CPU/pixel loops to a Web Worker or non-blocking chunked pipeline, and always revoke temporary `Blob` / `ObjectURL` references on unmount to avoid memory leaks.
4. Add unit tests under `tests/` and verify both light and dark themes as well as mobile/desktop viewports.
