import mercuryViewportPlugin from './client/mercury-viewport-plugin'
import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"
import tailwindcss from "@tailwindcss/vite"
import { VitePWA } from "vite-plugin-pwa"
import path from "path"

// Pre-bundle deps at startup so Vite doesn't re-run esbuild mid-session when
// the agent writes code that imports a new lib — the re-optimize bumps the
// deps hash and 404s chunks the iframe just loaded → white screen.
//
// `entries` tells Vite's scanner to also crawl @vibe/ui's source tree during
// startup, so every Radix/clsx/etc. import inside the workspace package gets
// discovered and pre-bundled before the iframe ever mounts.
//
// `include` only lists deps that live in apps/vite/node_modules (direct deps
// of apps/vite/package.json). Workspace sub-deps (clsx, radix-*, vaul, cmdk,
// react-hook-form, etc.) are reached via the @vibe/ui entries crawl above.
export default defineConfig({
  // Absolute so the router basename and asset URLs resolve on deep links.
  // Publish and HTML export pass their own base.
  base: "/",
  plugins: [
    react(),
    tailwindcss(),
    mercuryViewportPlugin(),
    // Offline support: precaches the whole built app (including the lazy AI chunk)
    // and caches fonts, product lookups, product photos and the AI model at runtime.
    VitePWA({
      registerType: "autoUpdate",
      injectRegister: "auto",
      includeAssets: ["icon.svg", "favicon.svg", "favicon.png", "favicon.ico", "mercury-stock/*.jpg"],
      manifest: {
        name: "CarbonSight",
        short_name: "CarbonSight",
        description: "CarbonSight — See. Scan. Get Healthy. Track your carbon footprint with every choice.",
        theme_color: "#123b32",
        background_color: "#f6f6f8",
        display: "standalone",
        orientation: "portrait",
        start_url: ".",
        scope: ".",
        icons: [
          { src: "favicon.png", sizes: "512x512", type: "image/png", purpose: "any maskable" },
          { src: "favicon.svg", sizes: "any", type: "image/svg+xml", purpose: "any" },
        ],
      },
      workbox: {
        globPatterns: ["**/*.{js,css,html,svg,png,jpg,jpeg,webp,woff2}"],
        maximumFileSizeToCacheInBytes: 8 * 1024 * 1024,
        navigateFallback: "index.html",
        cleanupOutdatedCaches: true,
        runtimeCaching: [
          {
            urlPattern: ({ url }) => url.origin === "https://fonts.googleapis.com" || url.origin === "https://fonts.gstatic.com",
            handler: "StaleWhileRevalidate",
            options: { cacheName: "cs-fonts", expiration: { maxEntries: 30, maxAgeSeconds: 60 * 60 * 24 * 365 } },
          },
          {
            urlPattern: ({ url }) => /(tfhub\.dev|kaggle\.com|storage\.googleapis\.com)$/.test(url.hostname),
            handler: "CacheFirst",
            options: { cacheName: "cs-ai-model", expiration: { maxEntries: 40, maxAgeSeconds: 60 * 60 * 24 * 365 }, cacheableResponse: { statuses: [0, 200] } },
          },
          {
            urlPattern: ({ url }) => /open(food|beauty|products|petfood)facts\.org$/.test(url.hostname) && url.pathname.includes("/api/"),
            handler: "NetworkFirst",
            options: { cacheName: "cs-product-lookups", networkTimeoutSeconds: 6, expiration: { maxEntries: 500, maxAgeSeconds: 60 * 60 * 24 * 60 } },
          },
          {
            urlPattern: ({ url, request }) => request.destination === "image" && /openfoodfacts|openbeautyfacts|openproductsfacts|openpetfoodfacts|upcitemdb/.test(url.hostname),
            handler: "CacheFirst",
            options: { cacheName: "cs-product-images", expiration: { maxEntries: 300, maxAgeSeconds: 60 * 60 * 24 * 60 }, cacheableResponse: { statuses: [0, 200] } },
          },
        ],
      },
      devOptions: { enabled: false },
    }),
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./client"),
    },
  },
  optimizeDeps: {
    entries: [
      "index.html",
      "client/**/*.{ts,tsx}",
      "../../packages/ui/src/**/*.{ts,tsx}",
    ],
    include: [
      "react",
      "react-dom",
      "react-dom/client",
      "react-router-dom",
      "@tanstack/react-query",
      "framer-motion",
      "lucide-react",
      "next-themes",
      "sonner",
      "zod",
    ],
  },
  server: {
    allowedHosts: true,
    port: 5173,
    hmr: {
      overlay: false,
    },
  },
})
