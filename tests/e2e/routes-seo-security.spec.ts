import { test, expect } from "@playwright/test";

test.describe("Routes, Blog, SEO & Security Headers", () => {
  test("renders corporate and legal pages cleanly with a single <main> landmark", async ({
    page,
  }) => {
    const pageErrors: string[] = [];
    page.on("pageerror", (err) => pageErrors.push(err.message));

    const routes = [
      "/es/pricing",
      "/es/about",
      "/es/brand",
      "/es/privacy",
      "/es/terms",
      "/en/pricing",
      "/en/about",
      "/en/brand",
    ];

    for (const route of routes) {
      const response = await page.goto(route);
      expect(response?.status(), `Expected 200 on ${route}`).toBe(200);
      await expect(page.locator("main")).toHaveCount(1);
    }

    await page.goto("/es/pricing");
    await expect(page.locator("#pricing")).toContainText("PLAN 01 // ESTUDIO LOCAL");
    await expect(page.locator("#pricing")).toContainText(
      "Transparencia Técnica y Procesamiento Futuro"
    );
    await expect(page.locator("#pricing")).not.toContainText("☕");

    expect(pageErrors).toEqual([]);
  });

  test("renders Blog index and articles in ES and EN cleanly", async ({ page }) => {
    const blogRoutes = [
      "/es/blog",
      "/es/blog/como-eliminar-fondos",
      "/es/blog/optimizacion-avanzada",
      "/en/blog",
      "/en/blog/how-to-remove-backgrounds",
    ];

    for (const route of blogRoutes) {
      const response = await page.goto(route);
      expect(response?.status(), `Expected 200 on ${route}`).toBe(200);
      await expect(page.locator("main")).toHaveCount(1);
    }
  });

  test("enforces hardened HTTP security headers and hides X-Powered-By", async ({
    request,
  }) => {
    const res = await request.get("/es");
    expect(res.status()).toBe(200);

    const headers = res.headers();
    expect(headers["cross-origin-opener-policy"]).toBe("same-origin");
    expect(headers["cross-origin-embedder-policy"]).toBe("require-corp");
    expect(headers["x-content-type-options"]).toBe("nosniff");
    expect(headers["x-frame-options"]).toBe("DENY");
    expect(headers["referrer-policy"]).toBe("strict-origin-when-cross-origin");
    expect(headers["permissions-policy"]).toContain("geolocation=()");
    expect(headers["strict-transport-security"]).toContain("max-age=");
    expect(headers["x-powered-by"]).toBeUndefined();
  });

  test("blocks path traversal probes on dynamic blog routes", async ({ request }) => {
    const probes = [
      "/es/blog/..%2F..%2FREADME",
      "/es/blog/..%2F..%2FLICENSE",
      "/es/blog/non-existent-article-404",
    ];

    for (const probe of probes) {
      const res = await request.get(probe);
      expect(res.status(), `Expected 404 for ${probe}`).toBe(404);
    }
  });

  test("serves pages from the prerender cache and unknown paths as a branded static 404", async ({
    request,
    page,
  }) => {
    for (const route of ["/es", "/es?tool=exif-stripper", "/en/blog?q=avif", "/es/account"]) {
      const res = await request.get(route);
      expect(res.status(), route).toBe(200);
      // Next.js and OpenNext on Cloudflare name the cache header differently
      const cacheState = res.headers()["x-nextjs-cache"] ?? res.headers()["x-opennext-cache"];
      expect(cacheState, route).toBe("HIT");
    }

    for (const route of ["/wp-login.php", "/es/nope", "/es/a/b/c"]) {
      expect((await request.get(route)).status(), route).toBe(404);
    }
    const pageErrors: string[] = [];
    page.on("pageerror", (err) => pageErrors.push(err.message));
    await page.goto("/en/nope");
    await expect(page.locator("body")).toContainText("404");
    expect(pageErrors).toEqual([]);
  });

  test("keeps the security headers on the locale redirect", async ({ request }) => {
    const res = await request.get("/", { maxRedirects: 0 });
    expect(res.status()).toBe(307);
    expect(res.headers()["strict-transport-security"]).toContain("max-age=");
    expect(res.headers()["x-content-type-options"]).toBe("nosniff");
  });

  test("caches public assets for a day and never the service worker", async ({ request }) => {
    for (const asset of ["/demos/cat.jpg", "/wasm/avif_enc.wasm", "/favicon.ico"]) {
      const res = await request.get(asset);
      expect(res.headers()["cache-control"], asset).toContain("max-age=86400");
    }
    const sw = await request.get("/sw.js");
    expect(sw.status()).toBe(200);
    expect(sw.headers()["cache-control"]).toContain("max-age=0");
  });

  test("filters the blog in the browser without requesting the page again", async ({ page }) => {
    await page.goto("/es/blog?q=zzzz-no-match");
    await expect(page.getByText("No se encontraron artículos")).toBeVisible();

    await page.goto("/es/blog?q=exif");
    await expect(page.locator('main a[href^="/es/blog/"]').first()).toBeVisible();
    await page.goto("/es/blog");
    const search = page.getByRole("textbox");
    await expect(search).toBeVisible();
    const pageRequests: string[] = [];
    page.on("request", (req) => {
      // Links to the blog are prefetched whenever they become visible, regardless of the filters
      const isPrefetch = Boolean(req.headers()["next-router-prefetch"]);
      if (new URL(req.url()).pathname === "/es/blog" && !isPrefetch) pageRequests.push(req.url());
    });
    await search.fill("zzzz-no-match");
    await expect(page.getByText("No se encontraron artículos")).toBeVisible();
    await expect(page).toHaveURL(/q=zzzz-no-match/);
    expect(pageRequests).toEqual([]);
  });

  test("precaches a working offline page", async ({ page, context }) => {
    await page.goto("/es/about");
    await page.evaluate(() => navigator.serviceWorker.ready);
    await context.setOffline(true);
    await page.goto("/es/terms");
    await expect(page.getByRole("button", { name: /Reintentar|Retry/i })).toBeVisible();
    await context.setOffline(false);
  });

  test("serves valid robots.txt and sitemap.xml", async ({ request }) => {
    const robotsRes = await request.get("/robots.txt");
    expect(robotsRes.status()).toBe(200);
    expect(await robotsRes.text()).toContain("Sitemap: https://ccut.app/sitemap.xml");

    const sitemapRes = await request.get("/sitemap.xml");
    expect(sitemapRes.status()).toBe(200);
    expect(await sitemapRes.text()).toContain("https://ccut.app/es");
  });

  test("paginates Studio Lab to 10 items with expand/collapse toggle and renders 6 footer disciplines", async ({
    page,
  }) => {
    await page.goto("/es");

    const toolsSection = page.locator("#tools");
    const expandBtn = toolsSection.getByRole("button", {
      name: /Mostrar las 40 herramientas restantes/i,
    });
    await expect(expandBtn).toBeVisible();

    // Expand all 50 modules and collapse back to 10
    await expandBtn.click();
    await expect(
      toolsSection.getByRole("button", { name: /Mostrar menos \(primeras 10\)/i })
    ).toBeVisible();
    await toolsSection.getByRole("button", { name: /Mostrar menos \(primeras 10\)/i }).click();
    await expect(expandBtn).toBeVisible();

    // Verify all 6 editorial discipline headings exist in the Footer
    const footer = page.locator("footer").first();
    for (const heading of [
      "01 // Uso Diario & Privacidad",
      "02 // Academia & Documentos",
      "03 // Comercio & Redes",
      "04 // Cuarto Oscuro & Medios",
      "05 // Taller de Diseño",
      "06 // Ingeniería & Web",
    ]) {
      await expect(footer).toContainText(heading);
    }
  });

  test("rejects unauthenticated and SSRF API probes cleanly without leaking stack traces", async ({
    request,
  }) => {
    const streamRes = await request.post("/api/ai/stream", {
      data: { provider: "gemini", model: "gemini", prompt: "hello" },
    });
    expect(streamRes.status()).toBe(401);

    const ssrfRes = await request.post("/api/ai/validate", {
      headers: { "x-api-key": "test-dummy-key-123456" },
      data: { provider: "custom", customBaseUrl: "http://169.254.169.254/latest/meta-data" },
    });
    expect(ssrfRes.status()).toBeGreaterThanOrEqual(400);
    const bodyText = await ssrfRes.text();
    expect(bodyText).not.toMatch(/at\s+\w+\s+\(/); // No raw stack trace leakage
  });

  test("meets runtime performance, zero-error, and asset integrity budgets on landing page", async ({
    page,
  }) => {
    const pageErrors: string[] = [];
    const failedResponses: string[] = [];

    page.on("pageerror", (err) => pageErrors.push(err.message));
    page.on("response", (res) => {
      if (res.status() >= 400 && !res.url().includes("umbral.boxode.org")) {
        failedResponses.push(`${res.status()} ${res.url()}`);
      }
    });

    const startedAt = Date.now();
    await page.goto("/es", { waitUntil: "domcontentloaded" });
    const domLoadMs = Date.now() - startedAt;

    expect(domLoadMs, `DOMContentLoaded took too long: ${domLoadMs}ms`).toBeLessThan(8000);
    expect(pageErrors).toEqual([]);
    expect(failedResponses).toEqual([]);

    // Verify all non-lazy visible images load cleanly
    const brokenImages = await page.evaluate(() => {
      const imgs = Array.from(document.querySelectorAll("img"));
      return imgs
        .filter((img) => img.complete && img.naturalWidth === 0)
        .map((img) => img.getAttribute("src"));
    });
    expect(brokenImages).toEqual([]);
  });
});
