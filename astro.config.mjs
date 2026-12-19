import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://tradecontrol.github.io",
  output: "static",
  trailingSlash: "never",
  redirects: {
    "/deployment/web-deployment-overview": "/deployment/hosting-overview",
  },
  vite: {
    server: {
      watch: {
        ignored: ["**/.vs/**"],
      },
    },
  },
});
