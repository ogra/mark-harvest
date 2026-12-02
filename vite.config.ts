import { defineConfig } from "vite";
import { resolve } from "path";

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        popup: resolve(import.meta.dirname, "popup.html"),
        content: resolve(import.meta.dirname, "src/content/index.ts"),
      },
      output: {
        entryFileNames: (chunkInfo) => {
          return chunkInfo.name === "content" ? "content.js" : "[name].js";
        },
      },
    },
    outDir: "dist",
  },
  server: {
    port: 3000,
  },
});
