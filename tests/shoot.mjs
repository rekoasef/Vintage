// Usage: node tests/shoot.mjs <outDir> <path> [path...]  — captures desktop (1440) + mobile (390) full-page screenshots.
import { chromium } from "playwright";
const [outDir, ...paths] = process.argv.slice(2);
const base = process.env.BASE_URL ?? "http://localhost:3100";
const browser = await chromium.launch();
for (const [name, viewport, mobile] of [["desktop", { width: 1440, height: 900 }, false], ["mobile", { width: 390, height: 844 }, true]]) {
  const page = await browser.newPage({ viewport, deviceScaleFactor: 1, isMobile: mobile, hasTouch: mobile });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  for (const p of paths) {
    await page.goto(base + p, { waitUntil: "networkidle" });
    const h = await page.evaluate(() => document.body.scrollHeight);
    for (let y = 0; y < h; y += 500) { await page.evaluate((y) => window.scrollTo(0, y), y); await page.waitForTimeout(120); }
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(1600);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    const slug = p.replace(/[^a-z0-9]+/gi, "_") || "home";
    await page.screenshot({ path: `${outDir}/${name}${slug}.png`, fullPage: true });
    console.log(name, p, "overflowX:", overflow, errors.length ? "ERRORS: " + errors.join(" | ") : "");
    errors.length = 0;
  }
  await page.close();
}
await browser.close();
