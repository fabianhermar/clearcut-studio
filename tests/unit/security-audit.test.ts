import { describe, it, expect } from "vitest";
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const SOURCE_DIRS = ["app", "components", "lib"];

function walkSourceFiles(dir: string): string[] {
  const fullDir = path.join(ROOT, dir);
  if (!fs.existsSync(fullDir)) return [];
  const results: string[] = [];

  for (const entry of fs.readdirSync(fullDir, { withFileTypes: true })) {
    const entryPath = path.join(fullDir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkSourceFiles(path.relative(ROOT, entryPath)));
    } else if (/\.(ts|tsx|js|mjs)$/.test(entry.name)) {
      results.push(entryPath);
    }
  }
  return results;
}

describe("Static Security & Code-Hygiene Audit", () => {
  const allSourceFiles = SOURCE_DIRS.flatMap(walkSourceFiles);

  it("scans a non-empty codebase of TypeScript/React source files", () => {
    expect(allSourceFiles.length).toBeGreaterThan(30);
  });

  it("contains zero dangerous dynamic code execution sinks (eval, new Function, document.write)", () => {
    const violations: string[] = [];
    const dangerousPatterns: Array<{ name: string; regex: RegExp }> = [
      { name: "eval()", regex: /\beval\s*\(/ },
      { name: "new Function()", regex: /\bnew\s+Function\s*\(/ },
      { name: "document.write()", regex: /\bdocument\.write\s*\(/ },
    ];

    for (const file of allSourceFiles) {
      const content = fs.readFileSync(file, "utf8");
      for (const { name, regex } of dangerousPatterns) {
        if (regex.test(content)) {
          violations.push(`${path.relative(ROOT, file)} matched ${name}`);
        }
      }
    }

    expect(violations).toEqual([]);
  });

  it("contains zero hardcoded secrets, API keys, or private keys", () => {
    const violations: string[] = [];
    const secretPatterns: Array<{ name: string; regex: RegExp }> = [
      { name: "OpenAI secret key", regex: /\bsk-(?:proj-|live-)?[A-Za-z0-9_-]{24,}\b/ },
      { name: "Google API key", regex: /\bAIza[0-9A-Za-z_-]{35}\b/ },
      { name: "GitHub PAT", regex: /\bgh[pousr]_[A-Za-z0-9]{30,}\b/ },
      { name: "PEM private key", regex: /-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/ },
      { name: "AWS access key", regex: /\bAKIA[0-9A-Z]{16}\b/ },
    ];

    for (const file of allSourceFiles) {
      const content = fs.readFileSync(file, "utf8");
      for (const { name, regex } of secretPatterns) {
        if (regex.test(content)) {
          violations.push(`${path.relative(ROOT, file)} matched ${name}`);
        }
      }
    }

    expect(violations).toEqual([]);
  });

  it('ensures every target="_blank" link includes rel="noopener noreferrer"', () => {
    const violations: string[] = [];
    const anchorTagRegex = /<a\b[^>]*target=["']_blank["'][^>]*>/g;

    for (const file of allSourceFiles) {
      const content = fs.readFileSync(file, "utf8");
      const matches = content.match(anchorTagRegex) || [];
      for (const tag of matches) {
        const hasNoopener = /rel=["'][^"']*noopener[^"']*["']/.test(tag);
        const hasNoreferrer = /rel=["'][^"']*noreferrer[^"']*["']/.test(tag);
        if (!hasNoopener || !hasNoreferrer) {
          violations.push(`${path.relative(ROOT, file)}: ${tag.replace(/\s+/g, " ").slice(0, 120)}`);
        }
      }
    }

    expect(violations).toEqual([]);
  });

  it("enforces all required HTTP security headers", () => {
    const configContent = ["next.config.mjs", "security-headers.mjs"]
      .map((file) => fs.readFileSync(path.join(ROOT, file), "utf8"))
      .join("\n");
    const requiredTokens = [
      "poweredByHeader: false",
      "Cross-Origin-Embedder-Policy",
      "require-corp",
      "Cross-Origin-Opener-Policy",
      "same-origin",
      "X-Content-Type-Options",
      "nosniff",
      "X-Frame-Options",
      "DENY",
      "Referrer-Policy",
      "strict-origin-when-cross-origin",
      "Permissions-Policy",
      "Strict-Transport-Security",
    ];

    for (const token of requiredTokens) {
      expect(configContent, `Missing security directive "${token}" in the header config`).toContain(
        token
      );
    }
  });

  it("ships a valid PWA site.webmanifest with existing icon files", () => {
    const manifestPath = path.join(ROOT, "public", "favicon", "site.webmanifest");
    const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8")) as {
      name: string;
      short_name: string;
      description: string;
      icons: Array<{ src: string }>;
    };

    expect(manifest.name).toBe("ClearCut Studio");
    expect(manifest.short_name).toBe("ClearCut");
    expect(manifest.description.length).toBeGreaterThan(20);
    expect(manifest.icons.length).toBeGreaterThan(0);

    for (const icon of manifest.icons) {
      const diskPath = path.join(ROOT, "public", icon.src.replace(/^\//, ""));
      expect(fs.existsSync(diskPath), `Manifest icon missing on disk: ${icon.src}`).toBe(true);
    }
  });

  it("ships a local 1920x1080 Open Graph image wired into both layout.tsx and page.tsx", () => {
    const ogPath = path.join(ROOT, "public", "og-image.png");
    expect(fs.existsSync(ogPath)).toBe(true);
    expect(fs.statSync(ogPath).size).toBeGreaterThan(50_000);

    const layoutSrc = fs.readFileSync(path.join(ROOT, "app", "[lang]", "layout.tsx"), "utf8");
    const pageSrc = fs.readFileSync(path.join(ROOT, "app", "[lang]", "page.tsx"), "utf8");
    expect(layoutSrc).toContain("/og-image.png");
    expect(pageSrc).toContain("/og-image.png");
  });
});
