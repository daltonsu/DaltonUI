import { chromium } from "@playwright/test";
import { existsSync } from "node:fs";
import { mkdir } from "node:fs/promises";
const localChrome = [
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
].find(existsSync);
const executablePath = process.env.PLAYWRIGHT_CHROME_PATH ?? localChrome;
const requested = new Set(process.argv.slice(2));
const darkOnly = requested.delete("--dark");
const browser = await chromium.launch({ executablePath, headless: true });
try {
  const page = await browser.newPage({
    viewport: { width: 1280, height: 850 },
    deviceScaleFactor: 1,
  });
  await mkdir("public/previews", { recursive: true });
  await page.goto("http://127.0.0.1:5173");
  await page.getByRole("button", { name: "打开全局设置" }).click();
  await page.locator('.theme-options input[type="radio"]').first().waitFor();
  const themes = await page
    .locator('.theme-options input[type="radio"]')
    .evaluateAll((inputs) => inputs.map((input) => input.value));
  for (const theme of themes) {
    if (darkOnly && !theme.endsWith("-dark")) continue;
    await page.goto("http://127.0.0.1:5173");
    await page.getByRole("button", { name: "打开全局设置" }).click();
    await page.locator(`.theme-options input[value="${theme}"]`).check();
    await page.getByRole("button", { name: "收起全局设置" }).click();
    for (const [name, route] of [
      ["components", "/components/button"],
      ["workspace", "/examples/overview"],
      ["zero-three", "/examples/03"],
    ]) {
      if (requested.size && !requested.has(name)) continue;
      await page.goto(`http://127.0.0.1:5173/#${route}`);
      await page
        .locator(
          name === "zero-three"
            ? ".sidebar-preview .workspace-sidebar"
            : ".header-current",
        )
        .waitFor();
      if (name === "components")
        await page
          .locator('[data-example="button-0"] .ant-btn')
          .first()
          .waitFor();
      else if (name === "workspace")
        await page.locator(".recharts-surface").first().waitFor();
      await page.evaluate(() => document.fonts.ready);
      await page.waitForTimeout(600);
      const suffix = theme === "clay" ? "" : `-${theme}`;
      await page.screenshot({ path: `public/previews/${name}${suffix}.png` });
    }
  }
} finally {
  await browser.close();
}
