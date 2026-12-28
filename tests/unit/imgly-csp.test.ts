import { readFileSync, realpathSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

describe("@imgly/background-removal under the production CSP", () => {
  // Without 'unsafe-eval' the browser rejects it. patches/ removes it from the bundled ndarray:
  // after upgrading the library, redo that patch
  it("does not build code from strings", () => {
    const dir = realpathSync("node_modules/@imgly/background-removal");
    const source = readFileSync(path.join(dir, "dist/index.mjs"), "utf8");
    expect(source).not.toMatch(/new Function\s*\(/);
  });
});
