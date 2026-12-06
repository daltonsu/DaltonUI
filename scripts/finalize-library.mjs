import { readFile, writeFile } from "node:fs/promises";

// Styles are loaded through the explicit package subpath, not through declarations.
for (const file of ["dist/index.d.ts", "dist/DateTimeRangePicker.d.ts"]) {
  const source = await readFile(file, "utf8");
  await writeFile(
    file,
    source.replace(/^import ["'][^"']+\.css["'];\r?\n/gm, ""),
  );
}
await writeFile("dist/style.css.d.ts", "export {};\n");

const entry = await readFile("dist/index.js", "utf8");
if (!entry.includes('"use client"') && !entry.includes("'use client'")) {
  throw new Error("The library must retain its client component boundary.");
}
