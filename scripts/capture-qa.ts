import { mkdir } from "node:fs/promises";
import { chromium } from "playwright";

const baseUrl = process.env.BASE_URL ?? "http://127.0.0.1:5174";

await mkdir("docs/qa", { recursive: true });

const browser = await chromium.launch({ headless: true });
for (const [name, width, height, deck] of [
  ["desktop", 1440, 900, true],
  ["tablet", 820, 1180, true],
  ["phone", 390, 844, true],
  ["plain-phone", 390, 844, false],
] as const) {
  const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1 });
  await page.goto(deck ? `${baseUrl}/` : `${baseUrl}/?view=plain`, { waitUntil: "networkidle" });
  await page.screenshot({
    path: `docs/qa/${name}.png`,
    fullPage: deck ? false : true,
  });
  await page.close();
}
await browser.close();
console.log("Captured docs/qa desktop, tablet, phone, and plain-phone screenshots.");
