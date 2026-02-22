import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import tailwindcss from "@tailwindcss/vite";
import { fileURLToPath } from "node:url";
import path from "node:path";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  integrations: [react()],
  vite: {
    plugins: [tailwindcss()],
    resolve: {
      alias: [
        // Use ESM plugins so they extend the same dayjs instance (UMD plugins cause $i undefined)
        {
          find: "dayjs/plugin/isBetween",
          replacement: path.resolve(__dirname, "node_modules/dayjs/esm/plugin/isBetween/index.js"),
        },
        {
          find: "dayjs/plugin/minMax",
          replacement: path.resolve(__dirname, "node_modules/dayjs/esm/plugin/minMax/index.js"),
        },
      ],
    },
    // Bundle pull-plan-calendar so Vite applies the alias (fixes Node ESM resolution)
    ssr: {
      noExternal: ["pull-plan-calendar"],
    },
  },
});
