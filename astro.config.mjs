import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://tradecontrol.github.io",
  output: "static",
  trailingSlash: "never",
  vite: {
    server: {
      watch: {
        ignored: ["**/.vs/**"],
      },
    },
  },
});
