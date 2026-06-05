import babel from "@rolldown/plugin-babel";
import tailwindcss from "@tailwindcss/vite";
import react, { reactCompilerPreset } from "@vitejs/plugin-react";
import { defineConfig } from "waku/config";
import { cloudflare } from "@cloudflare/vite-plugin";
import { fate } from "react-fate/vite";

export default defineConfig({
  vite: {
    server: {
      watch: {
        // Don't watch runtime state / generated output. miniflare's local D1
        // SQLite files (.wrangler) constantly create and checkpoint their
        // WAL/SHM files even when idle, and every event makes @tailwindcss/vite
        // trigger a full reload — causing an endless dev-server reload loop.
        ignored: ["**/.wrangler/**", "**/dist/**", "**/.fate/**", "**/src/pages.gen.ts"],
      },
    },
    environments: {
      rsc: {
        optimizeDeps: {
          // Pre-bundle the server-side deps so the RSC environment does not
          // discover + re-optimize them on first request (which also triggers
          // reloads).
          include: [
            "hono/tiny",
            "@nkzw/fate/server",
            "@nkzw/fate/server/drizzle",
            "drizzle-orm",
            "drizzle-orm/d1",
            "drizzle-orm/sqlite-core",
          ],
        },
        build: {
          rolldownOptions: {
            platform: "neutral",
          },
        },
      },
      ssr: {
        optimizeDeps: {
          include: ["waku > rsc-html-stream/server"],
        },
        build: {
          rolldownOptions: {
            platform: "neutral",
          },
        },
      },
    },
    plugins: [
      cloudflare({
        viteEnvironment: { name: "rsc", childEnvironments: ["ssr"] },
        inspectorPort: false,
      }),
      fate({
        module: "./src/server/fate.ts",
        transport: "native",
      }),
      // TODO: @tailwindcss/vite does not support Vite 7+
      tailwindcss() as any,
      react(),
      babel({ presets: [reactCompilerPreset()] }),
    ],
  },
});
