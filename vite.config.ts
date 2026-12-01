import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { fileURLToPath } from "node:url";

// GitHub Pages serves the site from /<repo>/. Override with BASE_PATH for other hosts.
// Vercel serves from the domain root; GitHub Pages serves from /<repo>/.
const base = process.env.BASE_PATH ?? (process.env.VERCEL ? "/" : "/agentic_finances/");

export default defineConfig({
  base,
  plugins: [react(), tailwindcss()],
  resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },
  build: {
    target: "es2022",
    cssMinify: true,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes("node_modules/motion") || id.includes("node_modules/framer-motion") || id.includes("node_modules/motion-dom")) return "motion";
          if (id.includes("node_modules/react")) return "react";
          return undefined;
        },
      },
    },
  },
});
