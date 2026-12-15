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
        if (mobile) {
          const title = page.locator("[data-title-line]").first();
          assert.notEqual(await title.evaluate(el => getComputedStyle(el).animationName), "none");
          await page.locator("[data-who-visual]").evaluate(el => el.scrollIntoView({ block: "center", behavior: "instant" }));
          await page.waitForFunction(() => {
            const stack = document.querySelector("[data-who-visual]");
            return getComputedStyle(stack).opacity === "1" && !stack.getAnimations({ subtree: true }).length;
          });
          const photo = page.locator("[data-who-card]").last();
          await photo.tap();
          assert.equal(await photo.getAttribute("data-open"), "");
          await page.keyboard.press("Escape");
          assert.equal(await photo.getAttribute("data-open"), null);
        }
        await page.locator("#services").scrollIntoViewIfNeeded();
        await page.waitForSelector(".process-stage[data-pinned]");
        if (mobile) {
          const cards = page.locator("#services .service-card");
          assert.equal(await cards.locator(".previews img").count(), 0, "Touch previews should load on demand");
          await cards.first().tap();
          const previews = cards.first().locator(".previews img");
          assert.equal(await previews.count(), 2);
          await previews.evaluateAll(images => Promise.all(images.map(image => image.decode())));
          await page.waitForFunction(() => {
            const card = document.querySelector(".service-card[data-open]");
            if (!card) return false;
            const cover = card.querySelector(".cover").getBoundingClientRect();
            return cover.bottom <= card.getBoundingClientRect().top + 1
              && [...card.querySelectorAll(".panel img, .copy h3, .copy p")]
                .every(element => getComputedStyle(element).opacity === "1");
          });
          assert(await previews.evaluateAll(images => {
            const card = images[0].closest(".service-card").getBoundingClientRect();
            const [left, right] = images.map(image => image.getBoundingClientRect());
            return left.right <= right.left && images.every(image => {
              const box = image.getBoundingClientRect();
              const style = getComputedStyle(image);
              return box.width > 0 && box.height > 0 && box.top >= card.top - 1 && box.bottom <= card.bottom + 1
                && style.visibility === "visible" && style.opacity === "1";
            });
          }), "First tap should reveal two photos side by side inside the card");
          await cards.nth(1).tap();
          assert.equal(await page.locator("[data-service-preview][data-open]").count(), 1);
          assert.equal(await cards.nth(1).getAttribute("data-open"), "");
          const scrollStage = (el, fraction) => {
            const top = el.getBoundingClientRect().top + scrollY + (el.offsetHeight - innerHeight) * fraction;
            scrollTo({ top, behavior: "instant" });
          };
          await page.locator("#how-it-works").evaluate(scrollStage, .5);
          await page.waitForFunction(() => document.querySelector(".scene:nth-child(2)[data-active]"));
          assert(await page.locator(".process-stage").evaluate(el => {
            const rect = el.getBoundingClientRect();
            return Math.abs(rect.top) <= 1 && rect.bottom >= innerHeight - 1;
          }));
          // Hold the map library until the one-hour mark to exercise the loading state offline.
          const { promise, resolve } = Promise.withResolvers();
          await page.route("**/maplibre-gl*.js", async route => {
            await promise;
            await route.fulfill({ contentType: "text/javascript", body: "" });
          });
          await page.locator("#service-area").evaluate(scrollStage, .417);
          await page.waitForFunction(() => document.querySelector(".area-readout span").textContent === "1:00");
          assert(await page.locator(".area-static").isHidden());
          assert(await page.locator(".area-time li span").evaluateAll(bars =>
            bars.length === 4 && bars.every((bar, i) => getComputedStyle(bar).backgroundColor !== "rgba(0, 0, 0, 0)"
              && (i > 1 || bar.getBoundingClientRect().width >= bar.parentElement.clientWidth - 1))));
          await page.emulateMedia({ reducedMotion: "reduce" });
          resolve();
        } else {
          await page.emulateMedia({ reducedMotion: "reduce" });
        }
        await page.locator("#service-area").scrollIntoViewIfNeeded();
        await page.locator(".area-static").evaluate(img => img.decode());
        assert.equal(await page.locator(".area-tiles canvas").count(), 0);
        if (mobile) {
          const card = page.locator("#services .service-card").first();
          await card.tap();
          await card.tap();
          await page.waitForURL("**/services/metal-framing/");
        }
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
