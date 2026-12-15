// Run with node scripts/contact.mjs after pnpm build.
import assert from "node:assert/strict";
import { preview } from "astro";
import { chromium } from "playwright";

const browser = await chromium.launch({ channel: process.env.PERF_BROWSER || "chrome" });
let server;
try {
  server = await preview({ server: { host: "127.0.0.1", port: 4796 }, logLevel: "error" });
  const baseURL = "http://127.0.0.1:" + server.port;
  for (const [width, height] of [[375, 812], [768, 1024], [1366, 768]]) {
    const page = await browser.newPage({ baseURL, viewport: { width, height }, reducedMotion: "reduce" });
    await page.goto("/services/metal-framing/");
    assert.equal(await page.locator('a[href$="#estimate"]').count(), 0);
    const colors = new Set();
    const link = page.locator("[data-contact-send]");
    for (const id of ["whatsapp", "imessage", "gmail", "instagram"]) {
      await page.locator(`label:has([name=closing-channel][value=${id}])`).click();
      colors.add(await link.evaluate(el => getComputedStyle(el).backgroundColor));
      assert.equal(await link.evaluate(el => getComputedStyle(el).transitionProperty), "none");
    }
    assert.equal(colors.size, 4);
    await page.getByRole("link", { name: "Get a free estimate" }).first().click();
    const message = page.locator("#contact-message");
    const button = page.locator("#contact-form button");
    const status = page.locator("#contact-form [role=status]");
    assert.match(await message.inputValue(), /metal framing/);
    assert(await page.locator(".app-choice").evaluateAll(choices =>
      choices.length === 4 && choices.every(el => el.offsetWidth >= 44 && el.offsetHeight >= 44)));

    await message.fill(" ");
    await button.click();
    assert.equal(await message.getAttribute("aria-invalid"), "true");
    assert(await message.evaluate(el => document.activeElement === el));
    const text = "Estimate & timeline?\nRoom 1 + 2";
    await message.fill(text);
    assert.equal(await message.inputValue(), await page.textContent("#draft"));
    assert.equal(await message.getAttribute("aria-invalid"), null);

    // Intercept the external handoff without contacting a provider or writing to the clipboard.
    await page.evaluate(() => {
      window.open = () => ({ location: { replace: url => { window.destination = url; } } });
      Object.defineProperty(navigator, "clipboard", { value: {
        writeText: async text => { window.copied = text; },
      } });
    });
    await page.locator("[name=channel]:checked").focus();
    for (const host of ["mail.google.com", "wa.me", "ig.me"]) {
      await page.keyboard.press("ArrowRight");
      if (host === "mail.google.com") await page.selectOption("#subject", { index: 2 });
      assert.equal(await page.textContent("#draft"), text);
      await button.click();
      const url = new URL(await page.evaluate(() => window.destination));
      assert.equal(url.host, host);
      if (host === "mail.google.com") {
        assert.equal(url.searchParams.get("su"), await page.textContent("#email-subject"));
        assert.equal(url.searchParams.get("body"), text);
      } else if (host === "wa.me") {
        assert.equal(url.searchParams.get("text"), text);
      } else {
        assert.equal(await page.evaluate(() => window.copied), text);
        assert.match(await status.innerText(), /copied/);
      }
      await page.locator("[name=channel]:checked").focus();
    }
    await page.evaluate(() => { navigator.clipboard.writeText = async () => { throw Error("Denied"); }; });
    await button.click();
    assert.match(await status.innerText(), /Copy the message/);
    await page.evaluate(() => { window.open = () => null; });
    await button.click();
    assert.match(await status.innerText(), /blocked/);
    await page.close();
    console.log(`Contact checks passed at ${width} × ${height}`);
  }
} finally {
  await browser.close();
  await server?.stop();
}
