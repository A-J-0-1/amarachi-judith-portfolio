import path from "node:path";
import { fileURLToPath } from "node:url";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

const projectRoot = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  plugins: [react()],
  resolve: { aliases: { "@": path.resolve(projectRoot, "client/src") } },
  root: path.resolve(projectRoot, "client"),
  publicDir: path.resolve(projectRoot, "client/public"),
  build: { outDir: path.resolve(projectRoot, "dist"), emptyOutDir: true },
});
