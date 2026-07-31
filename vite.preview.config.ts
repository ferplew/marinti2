import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import { viteSingleFile } from "vite-plugin-singlefile";
import path from "path";

/**
 * Build auto-contido (um único index.html com JS, CSS, fontes e imagens
 * inline) para previews fora do domínio real.
 * Uso: vite build --config vite.preview.config.ts
 */
export default defineConfig({
  plugins: [react(), viteSingleFile()],
  define: {
    "import.meta.env.VITE_HASH_ROUTER": JSON.stringify("1"),
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    outDir: "dist-preview",
    sourcemap: false,
    minify: "esbuild",
  },
});
