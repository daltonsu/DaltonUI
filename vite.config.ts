import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath } from "node:url";
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "dalton-ui": fileURLToPath(
        new URL("./src/lib/index.ts", import.meta.url),
      ),
    },
  },
  base: "./",
  build: { outDir: "dist-site" },
  server: { port: 5173, strictPort: true },
});
