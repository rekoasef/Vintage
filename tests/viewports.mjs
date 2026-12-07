// Usage: node tests/viewports.mjs <outDir> <path> — viewport-only shots at the target breakpoints.
import { chromium } from "playwright";
const [outDir, path = "/"] = process.argv.slice(2);
const base = process.env.BASE_URL ?? "http://localhost:3100";
const browser = await chromium.launch();
for (const w of [1920, 1440, 1024, 768, 375]) {
  const page = await browser.newPage({ viewport: { width: w, height: w > 800 ? 1000 : 812 }, isMobile: w < 800, hasTouch: w < 800 });
  await page.goto(base + path, { waitUntil: "networkidle" });
  await page.waitForTimeout(2200);
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  await page.screenshot({ path: `${outDir}/vp-${w}.png` });
  console.log(w, "overflowX:", overflow);
  await page.close();
}
await browser.close();
