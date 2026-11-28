# Security Policy & Advisories

Security and verifiable user privacy are foundational to **ClearCut Studio**. We take every vulnerability report seriously and appreciate the security research community's efforts in keeping ClearCut users safe.

---

## 📌 Supported Versions

Only the latest release branch deployed to production receives active security patches:

| Version | Supported | Status |
| :--- | :---: | :--- |
| `1.1.x` (`main`) | ✅ Yes | Active development & weekly automated security audits |
| `< 1.1.0` | ❌ No | Please upgrade to the latest `main` release |

---

## 🚨 Reporting a Vulnerability (Security Advisories)

> [!IMPORTANT]
> **Please do NOT report security vulnerabilities through public GitHub Issues, Discussions, or Pull Requests.**

If you discover a security vulnerability, privacy leak, XSS vector, SSRF vector, OAuth flaw, or cross-origin isolation bypass, please report it privately using one of the following channels:

1. **GitHub Private Vulnerability Reporting *(Preferred)*:**
   Submit a confidential security advisory directly on GitHub:
   👉 **[Open a Private Security Advisory](https://github.com/fabianhermar/clearcut-studio/security/advisories/new)**

2. **Direct Security Email:**
   Email **[soporte@clearcut.studio](mailto:soporte@clearcut.studio)** with the subject line `[SECURITY] ClearCut Studio — <brief summary>`.

### What to Include in Your Report

To help us triage and reproduce the issue rapidly, please include:
- Affected component, route, API endpoint, or dependency.
- Step-by-step Proof of Concept (PoC) or minimal reproduction instructions.
- Browser/OS environment (if client-side) or HTTP request details (if API-related).
- Potential impact (e.g., unintended network leakage of local image data, XSS via crafted SVG/EXIF metadata, BYOK credential exposure, or SSRF).

### Response & Disclosure Timeline

- **Initial Acknowledgment:** Within **48 hours** of receiving your report.
- **Triage & Severity Assessment:** Within **5 business days**.
- **Remediation & Coordinated Disclosure:** Critical and high-severity issues are prioritized for immediate patching. Once a fix is released, we will publish a GitHub Security Advisory crediting the reporter (unless anonymity is requested).

---

## 🛡️ Security Architecture Overview

ClearCut Studio implements defense-in-depth across both its client-side WebAssembly workspaces and its opt-in server routes:

1. **Zero-Upload Local Sandbox:**
   - Core image tools (`background-remover`, `image-optimizer`, `exif-stripper`, `aspect-ratio-fitter`, `gradient-extractor`, `favicon-generator`) process untrusted image bytes exclusively inside the client's browser sandbox (`WebAssembly`, `ONNX Runtime Web`, and `Canvas 2D`).
2. **Hardened HTTP Security Headers (`next.config.mjs`):**
   - `Cross-Origin-Embedder-Policy: require-corp` & `Cross-Origin-Opener-Policy: same-origin` (strict process isolation)
   - `Strict-Transport-Security: max-age=63072000; includeSubDomains; preload`
   - `X-Content-Type-Options: nosniff`
   - `X-Frame-Options: DENY` (clickjacking protection)
   - `Referrer-Policy: strict-origin-when-cross-origin`
   - `Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=()`
3. **BYOK Credential Handling (`Prompt Studio`):**
   - User-provided AI API keys are never persisted in ClearCut server databases or server logs.
4. **Automated CI Security Gate:**
   - Every push, PR, and weekly scheduled Monday cron job (`.github/workflows/ci.yml`) runs `pnpm audit --audit-level=high` alongside unit and E2E security regression suites.

---

## 🎯 Scope Guidelines

### In Scope
- Unintended network transmission of user files from local-only tools.
- Cross-Site Scripting (XSS) via crafted image filenames, EXIF tags, SVG payloads, or Markdown rendering.
- Server-Side Request Forgery (SSRF), open redirects, or OAuth state/CSRF flaws in `/api/ai/*` or `/api/auth/google-drive/*`.
- Exposure or logging of BYOK API keys or OAuth tokens.
- High/Critical vulnerabilities in production dependencies that are exploitable in ClearCut Studio's runtime.

### Out of Scope
- Denial of Service (DoS) caused solely by dropping multi-gigabyte decompression bombs into a user's *own* local browser tab (self-DoS).
- Rate-limiting or quota errors returned directly by third-party BYOK AI providers using the user's own API key.
- Social engineering, phishing, or physical attacks.
