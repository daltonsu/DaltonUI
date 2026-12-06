import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  publicDir: false,
  build: {
    outDir: "dist",
    lib: {
      entry: "src/lib/index.ts",
      formats: ["es"],
      fileName: "index",
      cssFileName: "style",
    },
    sourcemap: true,
    rolldownOptions: {
      external: (id) =>
        /^(react|react-dom|antd|@ant-design\/icons)(\/|$)/.test(id),
      output: { banner: '"use client";' },
    },
  },
});
