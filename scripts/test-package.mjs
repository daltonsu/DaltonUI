import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { cp, mkdtemp, readFile, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL, fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";
import { chromium, expect } from "@playwright/test";

const root = fileURLToPath(new URL("../", import.meta.url));
const consumer = await mkdtemp(
  join(process.env.DALTUI_TEST_ROOT ?? tmpdir(), "dalton-ui-consumer-"),
);
const npmCli = process.env.npm_execpath;
assert.ok(npmCli, "Run this check with npm run test:package.");
function npm(args, cwd = consumer, capture = false) {
  const result = spawnSync(process.execPath, [npmCli, ...args], {
    cwd,
    encoding: "utf8",
    stdio: capture ? "pipe" : "inherit",
    windowsHide: true,
  });
  if (result.error) throw result.error;
  assert.equal(
    result.status,
    0,
    result.stderr ?? `npm ${args.join(" ")} failed`,
  );
  return result.stdout;
}

console.log(`Testing a real package install in ${consumer}`);
const [pack] = JSON.parse(
  npm(
    ["pack", "--ignore-scripts", "--json", "--pack-destination", consumer],
    root,
    true,
  ),
);
assert.equal(pack.name, "dalton-ui");
for (const file of pack.files) {
  assert.ok(
    /^(dist\/|package\.json$|README\.md$|docs\/迁移说明\.md$)/.test(file.path),
    `Unexpected packed file: ${file.path}`,
  );
}
for (const path of ["dist/index.js", "dist/index.d.ts", "dist/style.css"]) {
  assert.ok(
    pack.files.some((file) => file.path === path),
    `Missing package output: ${path}`,
  );
}
await cp(join(root, "tests/fixtures/package-consumer"), consumer, {
  recursive: true,
});
const versions = {};
for (const name of [
  "react",
  "react-dom",
  "@types/react",
  "@types/react-dom",
  "typescript",
  "vite",
]) {
  versions[name] = JSON.parse(
    await readFile(join(root, "node_modules", name, "package.json"), "utf8"),
  ).version;
}
await writeFile(
  join(consumer, "package.json"),
  JSON.stringify(
    {
      name: "dalton-ui-external-consumer",
      private: true,
      type: "module",
      scripts: { build: "tsc && vite build" },
      dependencies: {
        "dalton-ui": `file:./${pack.filename}`,
        react: versions.react,
        "react-dom": versions["react-dom"],
      },
      devDependencies: Object.fromEntries(
        Object.entries(versions).filter(
          ([name]) => !["react", "react-dom"].includes(name),
        ),
      ),
    },
    null,
    2,
  ),
);
npm([
  "install",
  "--ignore-scripts",
  "--prefer-offline",
  "--no-audit",
  "--no-fund",
]);
const installed = JSON.parse(
  await readFile(join(consumer, "node_modules/dalton-ui/package.json"), "utf8"),
);
assert.equal(installed.name, "dalton-ui");
assert.ok(
  !installed.dependencies.react,
  "React must be supplied by the consuming project.",
);
assert.ok(
  !installed.dependencies["react-router-dom"],
  "Documentation routing must not be a runtime dependency.",
);
npm(["run", "build"]);
const ssr = spawnSync(process.execPath, ["server.mjs"], {
  cwd: consumer,
  stdio: "inherit",
  windowsHide: true,
});
assert.equal(ssr.status, 0, "Installed-package SSR failed.");

const { preview } = await import(
  pathToFileURL(join(consumer, "node_modules/vite/dist/node/index.js")).href
);
const server = await preview({
  root: consumer,
  configFile: false,
  preview: { host: "127.0.0.1", port: 0 },
});
const address = server.httpServer.address();
assert.ok(address && typeof address === "object");
const executablePath =
  process.env.PLAYWRIGHT_CHROME_PATH ??
  [
    "C:/Program Files/Google/Chrome/Application/chrome.exe",
    "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  ].find(existsSync);
let browser;
try {
  browser = await chromium.launch({ executablePath, headless: true });
  const page = await browser.newPage();
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto(`http://127.0.0.1:${address.port}`);
  const toggle = page.getByRole("button", { name: "切换主题", exact: true });
  await expect(toggle).toHaveCSS("background-color", "rgb(44, 106, 75)");
  await expect(page.locator(".dtr-selection")).toHaveCSS(
    "border-top-width",
    "1px",
  );
  await expect(page.locator(".dtr-selection")).toHaveCSS(
    "border-top-color",
    "rgb(44, 106, 75)",
  );
  await expect(
    page.getByRole("textbox", { name: "开始日期", exact: true }),
  ).toHaveValue("2026/12/06");
  await expect(
    page.getByRole("columnheader").filter({ hasText: "周日" }),
  ).toBeVisible();
  const input = page.getByRole("textbox", { name: "宿主输入", exact: true });
  await input.fill("保留输入状态");
  await toggle.click();
  await page.mouse.move(0, 0);
  await expect(toggle).toHaveCSS("background-color", "rgb(131, 152, 180)");
  await expect(input).toHaveValue("保留输入状态");
  await expect(page.locator(".dtr-selection")).toHaveCSS(
    "background-color",
    "rgb(42, 51, 61)",
  );
  await expect(page.locator(".daltui").first()).toHaveCSS(
    "background-color",
    "rgb(33, 40, 48)",
  );
  await expect(
    page.getByRole("button", { name: "独立主题", exact: true }),
  ).toHaveCSS("background-color", "rgb(117, 84, 163)");
  await page.getByRole("button", { name: "消息", exact: true }).click();
  await expect(page.getByText("包内消息正常", { exact: true })).toBeVisible();
  await page.getByRole("button", { name: "弹窗", exact: true }).click();
  await expect(page.getByRole("dialog")).toContainText("包内弹窗");
  await page
    .getByRole("dialog")
    .getByRole("button", { name: "OK", exact: true })
    .click();
  await page
    .getByRole("textbox", { name: "开始时间", exact: true })
    .fill("08:30");
  await page
    .getByRole("group", { name: "日期时间范围", exact: true })
    .getByRole("button", { name: "确定", exact: true })
    .click();
  await expect(page.locator("#range")).toContainText("2026-12-06T08:30");
  await expect(page.locator("body")).toHaveCSS("margin-top", "17px");
  assert.equal(await page.locator("html").getAttribute("data-theme"), null);
  assert.equal(await page.evaluate(() => localStorage.length), 0);
  assert.deepEqual(errors, []);
  await page.screenshot({
    path: join(consumer, "consumer.png"),
    fullPage: true,
  });
  console.log(
    "Package files, strict TypeScript, production build, Node SSR, styles, nested themes, popup APIs and date input passed.",
  );
} finally {
  await browser?.close();
  await server.close();
}
