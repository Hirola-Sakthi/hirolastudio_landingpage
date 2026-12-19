const { chromium, expect } = require("@playwright/test");
const fs = require("node:fs");
const path = require("node:path");

const output = path.resolve(__dirname, "../.checks/landing");
fs.mkdirSync(output, { recursive: true });

async function scrollToElement(page, selector, offset = 0) {
  await page.locator(selector).evaluate((element, offset) => {
    window.scrollTo({
      top: element.getBoundingClientRect().top + scrollY + offset,
      behavior: "instant",
    });
  }, offset);
  await page.waitForTimeout(1000);
}

(async () => {
  const browser = await chromium.launch({ channel: "chrome", headless: true });
  let failures = 0;
  try {
    for (const width of [1440, 1024, 768, 390]) {
      const page = await browser.newPage({ viewport: { width, height: 900 } });
      const errors = [];
      const missing = [];
      page.on("pageerror", (error) => errors.push(error.message));
      page.on("response", (response) => {
        if (
          response.url().startsWith("http://127.0.0.1:8000") &&
          response.status() >= 400
        )
          missing.push(response.url());
      });
      await page.route("**/*", (route) => {
        const url = route.request().url();
        return /^https?:/.test(url) && !url.startsWith("http://127.0.0.1:8000")
          ? route.abort()
          : route.continue();
      });
      try {
        await page.goto("http://127.0.0.1:8000/", { waitUntil: "networkidle" });
        await page.evaluate(() => document.fonts.ready);
        await page.waitForTimeout(1600);
        await expect(page).toHaveTitle(
          "Realtor You | Homes, architecture and living",
        );
        await expect(page.locator("iframe")).toHaveCount(0);
        await expect(page.locator(".estate-hero-home-b")).toHaveCount(1);
        await expect(page.locator(".arch-home-hero")).toHaveCount(1);
        await expect(page.locator(".villa-grid-scroll-feature")).toHaveCount(1);
        await expect(page.locator(".estate-slider-testimonials")).toHaveCount(
          1,
        );
        expect(
          await page.evaluate(
            () =>
              window.Webflow.require("ix2").store.getState().ixSession.active,
          ),
        ).toBe(true);
        expect(
          await page.evaluate(
            () => document.documentElement.scrollWidth <= innerWidth + 1,
          ),
        ).toBe(true);
        await page.screenshot({ path: path.join(output, `home-${width}.png`) });

        if (width < 992) {
          const menu = page.locator(".estate-menu-button");
          await menu.click();
          await expect(menu).toHaveAttribute("aria-expanded", "true");
          await menu.click();
          await expect(menu).toHaveAttribute("aria-expanded", "false");
        }

        await scrollToElement(page, "#architecture", 120);
        const architectureBefore = await page
          .locator(".site-architecture [style]")
          .evaluateAll((elements) =>
            elements.map((element) => element.style.transform).join("|"),
          );
        await scrollToElement(page, "#architecture", 1000);
        const architectureAfter = await page
          .locator(".site-architecture [style]")
          .evaluateAll((elements) =>
            elements.map((element) => element.style.transform).join("|"),
          );
        if (width >= 992)
          expect(architectureAfter).not.toBe(architectureBefore);
        await page.screenshot({
          path: path.join(output, `architecture-${width}.png`),
        });
        await expect(page.locator(".arch-lottie svg")).toHaveCount(1);

        await scrollToElement(page, "#living");
        await page.screenshot({
          path: path.join(output, `living-${width}.png`),
        });
        if (width >= 992) {
          await scrollToElement(page, ".villa-track", 100);
          const before = await page
            .locator(".villa-frame")
            .evaluate((element) => getComputedStyle(element).transform);
          await scrollToElement(page, ".villa-track", 1100);
          const after = await page
            .locator(".villa-frame")
            .evaluate((element) => getComputedStyle(element).transform);
          expect(after).not.toBe(before);
        }

        await scrollToElement(page, ".estate-slider-testimonials", -100);
        const slider = page.locator(".estate-slider-testimonials");
        const active = slider.locator(".ui-slider-dot.ui-active");
        await expect(active).toHaveCount(1);
        const previous = await active.getAttribute("aria-label");
        await slider.locator(".ui-slider-arrow-right").click();
        await expect(active).not.toHaveAttribute("aria-label", previous);

        await scrollToElement(page, "#contact");
        expect(
          await page.evaluate(
            () => document.documentElement.scrollWidth <= innerWidth + 1,
          ),
        ).toBe(true);
        const broken = await page
          .locator("img")
          .evaluateAll((images) =>
            images
              .filter((image) => image.complete && image.naturalWidth === 0)
              .map((image) => image.src),
          );
        expect(broken).toEqual([]);
        expect(errors).toEqual([]);
        expect(missing).toEqual([]);
        console.log(
          `${width}px: all sections present; menus, scroll animations, gallery, slider, images and runtime passed.`,
        );
      } catch (error) {
        failures++;
        console.error(`${width}px: ${error.message}`);
        console.error(JSON.stringify({ errors, missing }));
      } finally {
        await page.close();
      }
    }
  } finally {
    await browser.close();
  }
  if (failures) throw new Error(`${failures} viewport checks failed`);
})().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
