import assert from "node:assert/strict";
import { readdir } from "node:fs/promises";
import { preview } from "astro";
import { chromium } from "playwright";

const routes = (await readdir("dist", { recursive: true }))
  .filter(file => /(^|[\\/])index\.html$/.test(file))
  .map(file => "/" + file.replaceAll("\\", "/").replace(/index\.html$/, "")).sort();
assert(routes.includes("/"), "Run pnpm build before checking performance");
const browser = await chromium.launch({ channel: process.env.PERF_BROWSER || "chrome" });
const failures = [];
let server;
try {
  server = await preview({ server: { host: "127.0.0.1", port: 4795 }, logLevel: "error" });
  const baseURL = "http://127.0.0.1:" + server.port;
  for (const mobile of [true, false]) {
    const viewport = mobile ? { width: 390, height: 844 } : { width: 1440, height: 900 };
    for (const route of routes) {
      const page = await browser.newPage({
        baseURL, viewport, isMobile: mobile, hasTouch: mobile, deviceScaleFactor: mobile ? 2 : 1,
      });
      const label = (mobile ? "mobile " : "desktop ") + route;
      page.on("pageerror", error => failures.push(label + " " + error.message));
      page.on("response", response => {
        if (response.status() >= 400 && !response.url().includes("/_vercel/")) {
          failures.push(label + " HTTP " + response.status() + " " + response.url());
        }
      });
      await page.goto(route, { waitUntil: "networkidle" });
      const result = await page.evaluate(() => {
        const entries = [...performance.getEntriesByType("navigation"), ...performance.getEntriesByType("resource")];
        const bytes = pattern => entries.reduce((sum, e) => sum + (pattern.test(e.name) ? e.encodedBodySize : 0), 0);
        return {
          total: bytes(/./), js: bytes(/\.js($|\?)/), css: bytes(/\.css($|\?)/),
          map: bytes(/maplibre-gl/), slides: document.querySelectorAll("[data-hero-slide] img").length,
        };
      });
      console.log(label, Math.round(result.total / 1000), "KB");
      const limits = {
        total: mobile ? (route.startsWith("/disenos/") ? 600000 : 800000) : 1200000,
        js: 100000, css: 50000, map: 0,
      };
      for (const [key, limit] of Object.entries(limits)) {
        if (result[key] > limit) failures.push(label + " " + key + " " + result[key] + " > " + limit);
      }
      if (route === "/") {
        assert.equal(result.slides, 1, "Only the first slide should be loaded on entry");
        assert.equal(await page.locator('#services a[href="/disenos/"]').count(), 1);
        if (mobile) {
          await page.click("[data-menu-button]");
          assert.equal(await page.getAttribute("[data-menu-button]", "aria-expanded"), "true");
          await page.click("[data-menu-button]");
          await page.click("[data-hero-next]");
        } else {
          await page.locator("[data-hero-tab]").nth(1).click();
        }
        await page.waitForSelector('[data-hero-tab][data-stage-key="drywall"][aria-current]', { state: "attached" });
        await page.locator("#services").scrollIntoViewIfNeeded();
        await page.waitForSelector(".process-stage[data-pinned]");
        await page.emulateMedia({ reducedMotion: "reduce" });
        await page.locator("#service-area").scrollIntoViewIfNeeded();
        await page.locator(".area-static").evaluate(img => img.decode());
        assert.equal(await page.locator(".area-tiles canvas").count(), 0);
      }
      if (route === "/disenos/") {
        const designs = page.locator('main a[href^="/disenos/"]');
        assert.equal(await designs.count(), 5);
        const slider = page.locator("[data-compare-range]");
        await slider.press("ArrowRight");
        assert.equal(await slider.getAttribute("aria-valuetext"), "51% original ceiling");
        await page.emulateMedia({ reducedMotion: "reduce" });
        await designs.filter({ hasText: "Río" }).click();
        await page.waitForURL("**/disenos/rio/");
        const zoom = page.getByRole("checkbox", { name: /Magnify/ });
        await zoom.press("Space");
        assert(await zoom.isChecked());
        await page.getByRole("link", { name: "Ask about availability" }).click();
        await page.waitForURL("**/contacto?design=rio");
        await page.waitForFunction(() => document.querySelector("#contact-message")?.value.includes("Río"));
      }
      if (route === "/services/flooring/") {
        const activate = locator => mobile ? locator.tap() : locator.click();
        const opener = page.locator(".gallery-photo").first();
        const dialog = page.locator("dryza-gallery dialog");
        const checkClosed = async () => {
          await dialog.waitFor({ state: "hidden" });
          await page.waitForSelector(".gallery-photo:first-child:focus");
        };
        await activate(opener);
        await dialog.locator("img").evaluate(img => img.decode());
        await activate(dialog.locator('[data-step="1"]'));
        await dialog.locator("[data-current]:text('02')").waitFor();
        await dialog.locator("img").evaluate(img => img.decode());
        await activate(dialog.locator("img"));
        await checkClosed();
        await activate(opener);
        if (mobile) await page.touchscreen.tap(10, 10);
        else await page.mouse.click(10, 10);
        await checkClosed();
        await opener.press("Enter");
        await page.keyboard.press("ArrowRight");
        await dialog.locator("[data-current]:text('02')").waitFor();
        await page.keyboard.press("Escape");
        await checkClosed();
      }
      await page.close();
    }
  }
  assert.equal(failures.length, 0, failures.join("\n"));
} finally {
  await browser.close();
  await server?.stop();
}
