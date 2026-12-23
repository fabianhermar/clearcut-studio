import { expect, test } from "@playwright/test";

// Service worker requests are invisible to page.route
test.use({ serviceWorkers: "block" });

test("saves a finished video that arrives as the response body", async ({ page }) => {
  const video = Buffer.from("fake-mp4-bytes");
  await page.route("**/api/ai/video", async (route) => {
    const { action } = route.request().postDataJSON() as { action: string };
    if (action === "start") {
      await route.fulfill({
        json: { status: "processing", pollUrl: "https://api.x.ai/v1/videos/abc" },
      });
      return;
    }
    await route.fulfill({ contentType: "video/mp4", body: video });
  });

  await page.goto("/es?tool=ai-image-streamer");
  await page.waitForSelector("html:not([data-tool-boot])");

  await page.getByRole("button", { name: /Bóveda API Keys/i }).first().click();
  await page.locator("#vault-master-password").fill("ClearCut#Vault2026");
  await page.locator("#vault-confirm-password").fill("ClearCut#Vault2026");
  await page.getByRole("button", { name: /Crear Bóveda Cifrada/i }).click();
  await page.locator("#key-xai").fill("xai-test-key-1234");
  await page.locator("#key-xai").press("Enter");
  if (await page.locator("#key-xai").isVisible()) {
    await page.locator("#key-xai").locator("xpath=ancestor::*[.//button][1]").getByRole("button", { name: /Cifrar/i }).click();
  }
  await expect(page.getByText(/••••1234/)).toBeVisible({ timeout: 10000 });

  await page.getByRole("button", { name: /Video IA/i }).first().click();
  await page.getByRole("button", { name: /Gemini Omni 1\.2 Flash/i }).click();
  await page.getByRole("option", { name: /Grok Imagine 1\.5/i }).click();
  await page.locator("textarea").first().fill("A paper boat crossing a puddle");
  await page.getByRole("button", { name: /Generar Video \(/i }).click();

  const dataUrl = `data:video/mp4;base64,${video.toString("base64")}`;
  await expect(page.locator(`video[src="${dataUrl}"]`).first()).toBeAttached({ timeout: 20000 });
});
