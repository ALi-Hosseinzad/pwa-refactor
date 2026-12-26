import pkg from "./package.json";
import { fileURLToPath } from "url";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";
import { defineConfig, loadEnv } from "vite";
import basicSsl from "@vitejs/plugin-basic-ssl";
import { sentryVitePlugin } from "@sentry/vite-plugin";

const BUILD_DATE = new Date().toISOString();

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  const isProduction = mode === "production";

  return {
    base: "/",
    define: {
      "import.meta.env.VITE_APP_VERSION": JSON.stringify(pkg.version),
      __BUILD_DATE__: JSON.stringify(BUILD_DATE),
    },
    plugins: [
      react({ jsxRuntime: "automatic" }),
      basicSsl(),
      sentryVitePlugin({
        org: "sentry",
        project: "omidbank-web",
        authToken: process.env.SENTRY_AUTH_TOKEN,
        release: { name: `omidbank-web@${pkg.version}` },
      }),
      VitePWA({
        manifestFilename: "manifest.json",
        registerType: "prompt",
        strategies: "injectManifest",
        srcDir: "src",
        filename: "sw.js",
        manifest: {
          name: "امیدبانک",
          short_name: "امیدبانک",
          description: "امیدبانک",
          theme_color: "#ffffff",
          background_color: "#ffffff",
          display: "standalone",
          start_url: "/",
          scope: "/",
          icons: [
            {
              src: "/newIcon/16_16.png",
              sizes: "16x16",
              type: "image/png",
            },
            {
              src: "/newIcon/32_32.png",
              sizes: "32x32",
              type: "image/png",
            },
            {
              src: "/newIcon/48_48.png",
              sizes: "48x48",
              type: "image/png",
            },
            {
              src: "/newIcon/57_57.png",
              sizes: "57x57",
              type: "image/png",
            },
            {
              src: "/newIcon/60_60.png",
              sizes: "60x60",
              type: "image/png",
            },
            {
              src: "/newIcon/72_72.png",
              sizes: "72x72",
              type: "image/png",
            },
            {
              src: "/newIcon/96_96.png",
              sizes: "96x96",
              type: "image/png",
            },
            {
              src: "/newIcon/114_114.png",
              sizes: "114x114",
              type: "image/png",
            },
            {
              src: "/newIcon/120_120.png",
              sizes: "120x120",
              type: "image/png",
            },
            {
              src: "/newIcon/144_144.png",
              sizes: "144x144",
              type: "image/png",
            },
            {
              src: "/newIcon/152_152.png",
              sizes: "152x152",
              type: "image/png",
            },
            {
              src: "/newIcon/180_180.png",
              sizes: "180x180",
              type: "image/png",
            },
            {
              src: "/newIcon/192_192.png",
              sizes: "192x192",
              type: "image/png",
            },
            {
              src: "/newIcon/512_512.png",
              sizes: "512x512",
              type: "image/png",
            },
            {
              src: "/newIcon/192_192.png",
              sizes: "192x192",
              type: "image/png",
              purpose: "maskable",
            },
            {
              src: "/newIcon/512_512.png",
              sizes: "512x512",
              type: "image/png",
              purpose: "maskable",
            },
          ],
        },
        injectRegister: "auto",
        injectManifest: {
          globPatterns: [
            "**/*.{js,css,html,png,jpg,svg,woff2,ttf,woff,eot,json}",
          ],
          globIgnores: ["**/node_modules/**/*", "manifest.webmanifest"],
          maximumFileSizeToCacheInBytes: 5 * 1024 * 1024,
        },

        devOptions: { enabled: false },
      }),
    ],
    server: {
      open: true,
      cors: true,
      fs: { strict: false },
      historyApiFallback: true,
      port: Number(env.PORT) || 3001,
      https: env.HTTPS === "true" || false,
    },
    esbuild: {
      loader: "jsx",
      include: /src\/.*\.jsx?$/,
    },
    resolve: {
      extensions: [".js", ".jsx", ".json", ".ts", ".tsx"],
      alias: {
        api: fileURLToPath(new URL("./src/api", import.meta.url)),
        css: fileURLToPath(new URL("./src/css", import.meta.url)),
        libs: fileURLToPath(new URL("./src/libs", import.meta.url)),
        utils: fileURLToPath(new URL("./src/utils", import.meta.url)),
        pages: fileURLToPath(new URL("./src/pages", import.meta.url)),
        Theme: fileURLToPath(new URL("./src/Theme", import.meta.url)),
        stores: fileURLToPath(new URL("./src/stores", import.meta.url)),
        guards: fileURLToPath(new URL("./src/guards", import.meta.url)),
        assets: fileURLToPath(new URL("./src/assets", import.meta.url)),
        models: fileURLToPath(new URL("./src/models", import.meta.url)),
        Router: fileURLToPath(new URL("./src/Router", import.meta.url)),
        Context: fileURLToPath(new URL("./src/Context", import.meta.url)),
        locales: fileURLToPath(new URL("./src/locales", import.meta.url)),
        V2Model: fileURLToPath(new URL("./src/V2Model", import.meta.url)),
        features: fileURLToPath(new URL("./src/features", import.meta.url)),
        newAssets: fileURLToPath(new URL("./src/newAssets", import.meta.url)),
        constants: fileURLToPath(new URL("./src/constants", import.meta.url)),
        components: fileURLToPath(new URL("./src/components", import.meta.url)),
        customHooks: fileURLToPath(
          new URL("./src/customHooks", import.meta.url),
        ),
        reportWebVitals: fileURLToPath(
          new URL("./src/reportWebVitals", import.meta.url),
        ),
        "@": fileURLToPath(new URL("./src", import.meta.url)),
      },
    },
    build: {
      sourcemap: !isProduction,
      chunkSizeWarningLimit: 1000,
      minify: isProduction ? "terser" : false,

      terserOptions: isProduction
        ? {
            compress: {
              drop_console: false,
              drop_debugger: true,
            },
            format: { comments: false },
          }
        : undefined,
    },
  };
});