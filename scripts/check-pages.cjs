const { chromium, expect } = require("@playwright/test");
const fs = require("node:fs");
const path = require("node:path");

const mode = process.argv[2] || "before";
const out = path.join(__dirname, "..", ".checks");
fs.mkdirSync(out, { recursive: true });

(async () => {
  const browser = await chromium.launch({ channel: "chrome", headless: true });
  const results = {};
  let failures = 0;
  for (const width of [1440, 390]) {
    for (const name of ["arch", "cali", "realtor"]) {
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
        if (
          /^https?:/.test(route.request().url()) &&
          !route.request().url().startsWith("http://127.0.0.1:8000")
        )
          return route.abort();
        return route.continue();
      });
      await page.goto(`http://127.0.0.1:8000/${name}/`, {
        waitUntil: "networkidle",
      });
      await page.evaluate(() => document.fonts.ready);
      await page.waitForTimeout(1400);
      const frames = [];
      for (const scroll of [0, 700, 1600, 3000]) {
        await page.evaluate((y) => window.scrollTo(0, y), scroll);
        await page.waitForTimeout(700);
        frames.push(
          await page.evaluate(() => {
            const nodes = [...document.querySelectorAll("body *")].filter(
              (el) =>
                !["SCRIPT", "STYLE", "LINK", "VIDEO", "SOURCE"].includes(
                  el.tagName,
                ) &&
                !el.closest(".ui-platform-badge, .estate-text-legal-footer"),
            );
            return nodes.map((el) => {
              const style = getComputedStyle(el);
              const box = el.getBoundingClientRect();
              return {
                tag: el.tagName,
                image: el.getAttribute("src"),
                text: el.children.length ? "" : el.textContent.trim(),
                box: [box.x, box.y, box.width, box.height].map((v) =>
                  Math.round(v),
                ),
                opacity: style.opacity,
                transform: style.transform,
                display: style.display,
                position: style.position,
                color: style.color,
                font: style.fontFamily,
              };
            });
          }),
        );
      }
      const key = `${name}-${width}`;
      results[key] = { errors, missing, frames };
      await page.screenshot({ path: path.join(out, `${mode}-${key}.png`) });
      if (mode !== "before") {
        try {
          await page.evaluate(() => window.scrollTo(0, 0));
          if (name === "arch") {
            await page.locator(".arch-menu-button").click();
            await expect(page.locator(".arch-menu")).toBeVisible({
              timeout: 3000,
            });
            await page.locator(".arch-button-close-menu").click();
            await expect(page.locator(".arch-menu")).toBeHidden({
              timeout: 3000,
            });
          }
          if (name === "realtor" && width === 390) {
            const button = page.locator(".estate-menu-button");
            await button.click();
            await expect(button).toHaveAttribute("aria-expanded", "true", {
              timeout: 3000,
            });
            await button.click();
            await expect(button).toHaveAttribute("aria-expanded", "false", {
              timeout: 3000,
            });
          }
          if (name === "realtor" && width === 1440) {
            const slider = page.locator(".estate-slider-testimonials");
            const active = slider.locator(".ui-slider-dot.ui-active");
            await expect(active).toHaveCount(1, { timeout: 3000 });
            const previous = await active.getAttribute("aria-label");
            await slider.locator(".ui-slider-arrow-right").click();
            await expect(active).not.toHaveAttribute("aria-label", previous, {
              timeout: 3000,
            });
          }
        } catch (error) {
          failures++;
          console.error(`${key} interaction check: ${error.message}`);
        }
      }
      console.log(
        key,
        JSON.stringify({ errors, missing, elements: frames[0].length }),
      );
      // The original cart requests a hosted commerce service absent locally.
      const unexpectedMissing = missing.filter(
        (url) => !url.endsWith("/.wf_graphql/csrf"),
      );
      if (errors.length || unexpectedMissing.length) failures++;
      await page.close();
    }
  }
  await browser.close();
  fs.writeFileSync(
    path.join(out, `${mode}.json`),
    JSON.stringify(results, null, 2),
  );
  if (failures) throw new Error(`${failures} page checks failed`);
})().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
