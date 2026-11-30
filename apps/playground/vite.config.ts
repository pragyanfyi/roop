import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

const ui = (path: string) => new URL(`../../packages/ui/src/${path}`, import.meta.url).pathname;

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: [
      { find: "@roop/ui/styles.css", replacement: ui("styles.css") },
      { find: "@roop/ui", replacement: ui("index.ts") },
    ],
  },
});
