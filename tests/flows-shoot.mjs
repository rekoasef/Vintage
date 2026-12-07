// Usage: node tests/flows-shoot.mjs <outDir> — screenshots of shop, PDP, open bag and checkout.
import { chromium } from "playwright";
const out = process.argv[2];
const base = process.env.BASE_URL ?? "http://localhost:3100";
const browser = await chromium.launch();
for (const [name, viewport, mobile] of [["d", { width: 1440, height: 900 }, false], ["m", { width: 390, height: 844 }, true]]) {
  const page = await browser.newPage({ viewport, isMobile: mobile, hasTouch: mobile });
  await page.goto(base + "/product/oversized-tailored-blazer", { waitUntil: "networkidle" });
  await page.waitForTimeout(1200);
  await page.screenshot({ path: `${out}/${name}-pdp.png`, fullPage: !mobile });
  await page.getByRole("button", { name: "Beige", exact: true }).click();
  await page.getByRole("button", { name: "M", exact: true }).click();
  await page.getByRole("button", { name: /Add to bag/ }).click();
  await page.waitForTimeout(600);
  await page.screenshot({ path: `${out}/${name}-toast.png` });
  await page.goto(base + "/product/classic-white-shirt");
  await page.getByRole("button", { name: "S", exact: true }).click();
  await page.getByRole("button", { name: /Add to bag/ }).click();
  await page.getByRole("button", { name: /^Shopping bag/ }).click();
  await page.waitForTimeout(900);
  await page.screenshot({ path: `${out}/${name}-bag.png` });
  await page.goto(base + "/shop", { waitUntil: "networkidle" });
  await page.waitForTimeout(1200);
  await page.screenshot({ path: `${out}/${name}-shop.png` });
  await page.goto(base + "/checkout", { waitUntil: "networkidle" });
  await page.waitForTimeout(800);
  await page.screenshot({ path: `${out}/${name}-checkout.png`, fullPage: true });
  if (!mobile) {
    await page.goto(base + "/");
    await page.getByRole("button", { name: "Collections" }).hover();
    await page.waitForTimeout(600);
    await page.screenshot({ path: `${out}/${name}-menu.png`, clip: { x: 0, y: 0, width: 1440, height: 450 } });
  } else {
    await page.goto(base + "/");
    await page.getByRole("button", { name: "Open menu" }).click();
    await page.waitForTimeout(800);
    await page.screenshot({ path: `${out}/${name}-menu.png` });
  }
  await page.close();
}
await browser.close();
